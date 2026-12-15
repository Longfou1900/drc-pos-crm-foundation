import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { IS_PUBLIC, PERMISSIONS_KEY } from './decorators';
import { PrismaService } from './prisma.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwt: JwtService, private reflector: Reflector, private prisma: PrismaService) {}

  async canActivate(ctx: ExecutionContext) {
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [ctx.getHandler(), ctx.getClass()])) return true;
    const req = ctx.switchToHttp().getRequest();
    const header: string | undefined = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) throw new UnauthorizedException();
    let payload: { sub: string; email: string };
    try { payload = await this.jwt.verifyAsync(header.slice(7)); }
    catch { throw new UnauthorizedException(); }
    // Re-check status on every request so suspension/ban takes effect immediately.
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, status: true, suspendedUntil: true } });
    if (!user || user.status !== 'ACTIVE') throw new UnauthorizedException();
    req.user = { id: user.id, email: user.email };
    return true;
  }
}

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector, private prisma: PrismaService) {}

  async canActivate(ctx: ExecutionContext) {
    const required = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [ctx.getHandler(), ctx.getClass()]);
    if (!required?.length) return true;
    const user = ctx.switchToHttp().getRequest().user;
    if (!user) throw new UnauthorizedException();
    const rows = await this.prisma.rolePermission.findMany({
      where: {
        permission: { code: { in: required } },
        role: { users: { some: { userId: user.id, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] } } },
      },
      select: { permission: { select: { code: true } } },
    });
    const held = new Set(rows.map(r => r.permission.code));
    if (!required.every(c => held.has(c))) throw new ForbiddenException('Missing permission');
    return true;
  }
}
