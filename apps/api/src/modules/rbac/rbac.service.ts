import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { PERMISSIONS } from '../../common/permissions';
import { AuditService } from '../audit/audit.service';

type Meta = { ip?: string; requestId?: string };
const SUPER = 'SUPER_ADMIN';

@Injectable()
export class RbacService {
  constructor(private prisma: PrismaService, private audit: AuditService) {}

  /** Highest rank among the user's non-expired roles. */
  async rankOf(userId: string): Promise<number> {
    const rows = await this.prisma.userRole.findMany({
      where: { userId, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] }, include: { role: true },
    });
    return Math.max(0, ...rows.map(r => r.role.rank));
  }
  private async permissionCodesOf(userId: string) {
    const rows = await this.prisma.rolePermission.findMany({
      where: { role: { users: { some: { userId, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] } } } },
      select: { permission: { select: { code: true } } },
    });
    return new Set(rows.map(r => r.permission.code));
  }

  listRoles() {
    return this.prisma.role.findMany({ orderBy: { rank: 'desc' }, include: { permissions: { include: { permission: true } } } });
  }

  async createRole(actorId: string, name: string, rank: number, meta: Meta) {
    if (rank >= (await this.rankOf(actorId))) throw new ForbiddenException('Cannot create a role at or above your own rank');
    try {
      const role = await this.prisma.$transaction(async tx => {
        const r = await tx.role.create({ data: { name: name.toUpperCase().replace(/\s+/g, '_'), rank } });
        await this.audit.log({ actorId, action: 'role.create', module: 'rbac', recordId: r.id, newValue: r, ...meta }, tx);
        return r;
      });
      return role;
    } catch { throw new ConflictException('Role name already exists'); }
  }

  async setRolePermissions(actorId: string, roleId: string, codes: string[], meta: Meta) {
    const role = await this.prisma.role.findUnique({ where: { id: roleId }, include: { permissions: { include: { permission: true } } } });
    if (!role) throw new NotFoundException();
    if (role.name === SUPER) throw new ForbiddenException('SUPER_ADMIN permissions are fixed');
    if (role.rank >= (await this.rankOf(actorId))) throw new ForbiddenException('Role is at or above your rank');
    if (codes.some(c => !(PERMISSIONS as readonly string[]).includes(c))) throw new BadRequestException('Unknown permission code');
    const held = await this.permissionCodesOf(actorId);
    const before = role.permissions.map(p => p.permission.code);
    const added = codes.filter(c => !before.includes(c));
    if (added.some(c => !held.has(c))) throw new ForbiddenException('Cannot grant permissions you do not hold');
    const perms = await this.prisma.permission.findMany({ where: { code: { in: codes } } });
    await this.prisma.$transaction(async tx => {
      await tx.rolePermission.deleteMany({ where: { roleId } });
      await tx.rolePermission.createMany({ data: perms.map(p => ({ roleId, permissionId: p.id })) });
      await this.audit.log({ actorId, action: 'role.permissions_changed', module: 'rbac', recordId: roleId, oldValue: before, newValue: codes, ...meta }, tx);
    });
    return { roleId, codes };
  }

  /** Shared rule check used by direct assignment and by request approval. */
  private async assertCanGrant(actorId: string, targetUserId: string, roleId: string) {
    const role = await this.prisma.role.findUnique({ where: { id: roleId } });
    if (!role) throw new NotFoundException('Role not found');
    if (actorId === targetUserId) throw new ForbiddenException('You cannot grant roles to yourself');
    const actorRank = await this.rankOf(actorId);
    if (role.name === SUPER ? actorRank < 100 : role.rank >= actorRank)
      throw new ForbiddenException('Role is at or above your rank');
    return role;
  }

  async assignRole(actorId: string, userId: string, roleId: string, expiresAt: string | undefined, meta: Meta) {
    const role = await this.assertCanGrant(actorId, userId, roleId);
    await this.prisma.$transaction(async tx => {
      await tx.userRole.upsert({
        where: { userId_roleId: { userId, roleId } },
        create: { userId, roleId, grantedBy: actorId, expiresAt: expiresAt ? new Date(expiresAt) : null },
        update: { expiresAt: expiresAt ? new Date(expiresAt) : null, grantedBy: actorId },
      });
      await this.audit.log({ actorId, action: 'user.role_assigned', module: 'rbac', recordId: userId, newValue: { role: role.name, expiresAt }, ...meta }, tx);
    });
    return { userId, role: role.name };
  }

  async revokeRole(actorId: string, userId: string, roleId: string, meta: Meta) {
    const role = await this.prisma.role.findUniqueOrThrow({ where: { id: roleId } });
    if (role.rank >= (await this.rankOf(actorId)) && role.name !== SUPER) throw new ForbiddenException('Role is at or above your rank');
    if (role.name === SUPER) {
      if ((await this.rankOf(actorId)) < 100) throw new ForbiddenException();
      const remaining = await this.prisma.userRole.count({ where: { roleId, userId: { not: userId } } });
      if (remaining === 0) throw new ConflictException('The last Super Admin cannot be removed');
    }
    await this.prisma.$transaction(async tx => {
      await tx.userRole.delete({ where: { userId_roleId: { userId, roleId } } });
      await this.audit.log({ actorId, action: 'user.role_revoked', module: 'rbac', recordId: userId, oldValue: { role: role.name }, ...meta }, tx);
    });
  }

  // ----- approval workflow -----
  async createRequest(requesterId: string, roleId: string, justification: string | undefined, meta: Meta) {
    const role = await this.prisma.role.findUnique({ where: { id: roleId } });
    if (!role) throw new NotFoundException();
    const dup = await this.prisma.accessRequest.findFirst({ where: { requesterId, roleId, status: 'PENDING' } });
    if (dup) throw new ConflictException('A request for this role is already pending');
    const req = await this.prisma.accessRequest.create({ data: { requesterId, roleId, justification } });
    await this.audit.log({ actorId: requesterId, action: 'access_request.create', module: 'rbac', recordId: req.id, newValue: { role: role.name }, ...meta });
    return req;
  }

  listRequests(status = 'PENDING') {
    return this.prisma.accessRequest.findMany({ where: { status: status as any }, orderBy: { createdAt: 'asc' } });
  }

  async decide(actorId: string, id: string, decision: 'APPROVED' | 'REJECTED', note: string | undefined, expiresAt: string | undefined, meta: Meta) {
    const req = await this.prisma.accessRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException();
    if (req.status !== 'PENDING') throw new ConflictException('Already decided');
    if (req.requesterId === actorId) throw new ForbiddenException('You cannot decide your own request');
    if (decision === 'APPROVED') {
      const role = await this.assertCanGrant(actorId, req.requesterId, req.roleId);
      if ((await this.rankOf(actorId)) <= (await this.rankOf(req.requesterId))) throw new ForbiddenException('Approver must outrank requester');
      await this.prisma.$transaction(async tx => {
        await tx.userRole.upsert({
          where: { userId_roleId: { userId: req.requesterId, roleId: req.roleId } },
          create: { userId: req.requesterId, roleId: req.roleId, grantedBy: actorId, expiresAt: expiresAt ? new Date(expiresAt) : null },
          update: { expiresAt: expiresAt ? new Date(expiresAt) : null },
        });
        await tx.accessRequest.update({ where: { id }, data: { status: 'APPROVED', decidedBy: actorId, decidedAt: new Date(), decisionNote: note } });
        await this.audit.log({ actorId, action: 'access_request.approve', module: 'rbac', recordId: id, newValue: { role: role.name, expiresAt }, ...meta }, tx);
      });
    } else {
      await this.prisma.$transaction(async tx => {
        await tx.accessRequest.update({ where: { id }, data: { status: 'REJECTED', decidedBy: actorId, decidedAt: new Date(), decisionNote: note } });
        await this.audit.log({ actorId, action: 'access_request.reject', module: 'rbac', recordId: id, newValue: { note }, ...meta }, tx);
      });
    }
    return { id, status: decision };
  }

  // ----- account status (suspend / ban / deactivate) -----
  async setUserStatus(actorId: string, userId: string, status: string, suspendedUntil: string | undefined, reason: string, meta: Meta) {
    if (actorId === userId) throw new ForbiddenException('You cannot change your own status');
    const target = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
    const actorRank = await this.rankOf(actorId);
    if ((await this.rankOf(userId)) >= actorRank) throw new ForbiddenException('Target outranks or equals you');
    if (status === 'BANNED' || (target.status === 'BANNED' && status === 'ACTIVE')) {
      if (actorRank < 100) throw new ForbiddenException('Only Super Admin can ban or lift a ban');
    }
    if (status === 'SUSPENDED' && (!suspendedUntil || new Date(suspendedUntil) <= new Date()))
      throw new BadRequestException('Suspension needs a future end date');
    await this.prisma.$transaction(async tx => {
      await tx.user.update({ where: { id: userId }, data: { status: status as any, suspendedUntil: status === 'SUSPENDED' ? new Date(suspendedUntil!) : null } });
      if (status !== 'ACTIVE') await tx.session.updateMany({ where: { userId, revokedAt: null }, data: { revokedAt: new Date() } });
      await this.audit.log({ actorId, action: `user.status_${status.toLowerCase()}`, module: 'users', recordId: userId, oldValue: { status: target.status }, newValue: { status, suspendedUntil, reason }, ...meta }, tx);
    });
    return { userId, status };
  }
}
