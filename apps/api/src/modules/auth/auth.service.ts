import { BadRequestException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { createHash, randomBytes, randomUUID } from 'crypto';
import { PrismaService } from '../../common/prisma.service';
import { AuditService } from '../audit/audit.service';

const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');
const MAX_FAILED = 5;
const LOCK_MINUTES = 15;
const DUMMY_HASH_PROMISE = argon2.hash('dummy-password-for-timing', { type: argon2.argon2id });

type Meta = { ip?: string; requestId?: string; userAgent?: string };

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService, private audit: AuditService) {}

  private refreshDays = Number(process.env.REFRESH_TTL_DAYS ?? 14);

  async register(dto: { email: string; password: string; fullName: string }, meta: Meta) {
    const email = dto.email.toLowerCase();
    if (await this.prisma.user.findUnique({ where: { email } }))
      return { message: 'If the email is new, a verification link was sent.' }; // do not reveal existence
    const passwordHash = await argon2.hash(dto.password, { type: argon2.argon2id });
    const customerRole = await this.prisma.role.findUnique({ where: { name: 'CUSTOMER' } });
    const raw = randomBytes(32).toString('hex');
    await this.prisma.$transaction(async tx => {
      const user = await tx.user.create({
        data: {
          email, passwordHash, fullName: dto.fullName,
          roles: customerRole ? { create: { roleId: customerRole.id } } : undefined,
          tokens: { create: { purpose: 'EMAIL_VERIFY', tokenHash: sha256(raw), expiresAt: new Date(Date.now() + 24 * 3600e3) } },
        },
      });
      await this.audit.log({ actorId: user.id, action: 'user.register', module: 'auth', recordId: user.id, ...meta }, tx);
    });
    // TODO Sprint 1: send via NotificationService (Brevo). Dev stub:
    console.log(`[DEV] verify link token for ${email}: ${raw}`);
    return { message: 'If the email is new, a verification link was sent.' };
  }

  async verifyEmail(token: string) {
    const t = await this.prisma.authToken.findUnique({ where: { tokenHash: sha256(token) } });
    if (!t || t.purpose !== 'EMAIL_VERIFY' || t.usedAt || t.expiresAt < new Date()) throw new BadRequestException('Invalid or expired token');
    await this.prisma.$transaction([
      this.prisma.authToken.update({ where: { id: t.id }, data: { usedAt: new Date() } }),
      this.prisma.user.update({ where: { id: t.userId }, data: { status: 'ACTIVE' } }),
    ]);
    return { message: 'Email verified' };
  }

  async login(email: string, password: string, meta: Meta) {
    email = email.toLowerCase();
    const user = await this.prisma.user.findUnique({ where: { email } });
    const fail = async (reason: string) => {
      await this.prisma.loginAttempt.create({ data: { email, ip: meta.ip, success: false } });
      await this.audit.log({ actorId: user?.id, action: 'auth.login_failed', module: 'auth', newValue: { reason }, ip: meta.ip, requestId: meta.requestId });
      throw new UnauthorizedException('Invalid credentials');
    };
    if (!user) { await argon2.verify(await DUMMY_HASH_PROMISE, password).catch(() => false); return fail('unknown_user'); }
    if (user.lockedUntil && user.lockedUntil > new Date()) throw new ForbiddenException('Account temporarily locked. Try later.');
    const ok = await argon2.verify(user.passwordHash, password).catch(() => false);
    if (!ok) {
      const failed = user.failedLogins + 1;
      await this.prisma.user.update({ where: { id: user.id }, data: failed >= MAX_FAILED
        ? { failedLogins: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60e3) } : { failedLogins: failed } });
      return fail('bad_password');
    }
    if (user.status === 'BANNED') throw new ForbiddenException('Account banned');
    if (user.status === 'SUSPENDED') {
      if (user.suspendedUntil && user.suspendedUntil > new Date()) throw new ForbiddenException(`Account suspended until ${user.suspendedUntil.toISOString()}`);
      await this.prisma.user.update({ where: { id: user.id }, data: { status: 'ACTIVE', suspendedUntil: null } }); // suspension ended
    } else if (user.status === 'DEACTIVATED') throw new ForbiddenException('Account deactivated');
    else if (user.status === 'PENDING_VERIFICATION') throw new ForbiddenException('Verify your email first');

    await this.prisma.user.update({ where: { id: user.id }, data: { failedLogins: 0, lockedUntil: null } });
    await this.prisma.loginAttempt.create({ data: { email, ip: meta.ip, success: true } });
    await this.audit.log({ actorId: user.id, action: 'auth.login', module: 'auth', recordId: user.id, ip: meta.ip, requestId: meta.requestId });
    return this.issue(user.id, user.email, randomUUID(), meta);
  }

  private async issue(userId: string, email: string, familyId: string, meta: Meta) {
    const refresh = randomBytes(48).toString('base64url');
    await this.prisma.session.create({ data: {
      userId, familyId, refreshHash: sha256(refresh), ip: meta.ip, userAgent: meta.userAgent?.slice(0, 255),
      expiresAt: new Date(Date.now() + this.refreshDays * 86400e3),
    } });
    const accessToken = await this.jwt.signAsync({ sub: userId, email });
    return { accessToken, refresh };
  }

  async refresh(refreshToken: string | undefined, meta: Meta) {
    if (!refreshToken) throw new UnauthorizedException();
    const s = await this.prisma.session.findUnique({ where: { refreshHash: sha256(refreshToken) }, include: { user: true } });
    if (!s) throw new UnauthorizedException();
    if (s.revokedAt) { // reuse of a rotated token => theft suspected: kill the whole family
      await this.prisma.session.updateMany({ where: { familyId: s.familyId, revokedAt: null }, data: { revokedAt: new Date() } });
      await this.audit.log({ actorId: s.userId, action: 'auth.refresh_reuse_detected', module: 'auth', ip: meta.ip, requestId: meta.requestId });
      throw new UnauthorizedException();
    }
    if (s.expiresAt < new Date() || s.user.status !== 'ACTIVE') throw new UnauthorizedException();
    await this.prisma.session.update({ where: { id: s.id }, data: { revokedAt: new Date() } });
    return this.issue(s.userId, s.user.email, s.familyId, meta);
  }

  async logout(refreshToken: string | undefined, userId?: string, meta?: Meta) {
    if (refreshToken) {
      const s = await this.prisma.session.findUnique({ where: { refreshHash: sha256(refreshToken) } });
      if (s) await this.prisma.session.updateMany({ where: { familyId: s.familyId, revokedAt: null }, data: { revokedAt: new Date() } });
    }
    if (userId) await this.audit.log({ actorId: userId, action: 'auth.logout', module: 'auth', ip: meta?.ip, requestId: meta?.requestId });
  }

  async requestPasswordReset(emailRaw: string) {
    const user = await this.prisma.user.findUnique({ where: { email: emailRaw.toLowerCase() } });
    if (user && user.status !== 'BANNED') {
      const raw = randomBytes(32).toString('hex');
      await this.prisma.authToken.create({ data: { userId: user.id, purpose: 'PASSWORD_RESET', tokenHash: sha256(raw), expiresAt: new Date(Date.now() + 3600e3) } });
      console.log(`[DEV] reset token for ${user.email}: ${raw}`); // TODO: NotificationService
    }
    return { message: 'If the account exists, a reset link was sent.' };
  }

  async resetPassword(token: string, password: string) {
    const t = await this.prisma.authToken.findUnique({ where: { tokenHash: sha256(token) } });
    if (!t || t.purpose !== 'PASSWORD_RESET' || t.usedAt || t.expiresAt < new Date()) throw new BadRequestException('Invalid or expired token');
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    await this.prisma.$transaction([
      this.prisma.authToken.update({ where: { id: t.id }, data: { usedAt: new Date() } }),
      this.prisma.user.update({ where: { id: t.userId }, data: { passwordHash, failedLogins: 0, lockedUntil: null } }),
      this.prisma.session.updateMany({ where: { userId: t.userId, revokedAt: null }, data: { revokedAt: new Date() } }),
    ]);
    await this.audit.log({ actorId: t.userId, action: 'auth.password_reset', module: 'auth', recordId: t.userId });
    return { message: 'Password updated. Please sign in.' };
  }

  async me(userId: string) {
    const u = await this.prisma.user.findUniqueOrThrow({ where: { id: userId }, include: { roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } } });
    const now = new Date();
    const active = u.roles.filter(r => !r.expiresAt || r.expiresAt > now);
    return {
      id: u.id, email: u.email, fullName: u.fullName, language: u.language, theme: u.theme,
      roles: active.map(r => r.role.name),
      permissions: [...new Set(active.flatMap(r => r.role.permissions.map(p => p.permission.code)))],
    };
  }
}
