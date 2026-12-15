import { Global, Injectable, Module, Controller, Get, Query } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../common/prisma.service';
import { RequirePermissions } from '../../common/decorators';

export interface AuditEntry {
  actorId?: string | null; action: string; module: string; recordId?: string;
  oldValue?: unknown; newValue?: unknown; ip?: string; requestId?: string;
}
const SENSITIVE = /password|token|secret|hash/i;
const mask = (v: unknown): any =>
  v && typeof v === 'object'
    ? Object.fromEntries(Object.entries(v as object).map(([k, x]) => [k, SENSITIVE.test(k) ? '***' : mask(x)]))
    : v;

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}
  /** Pass `tx` to write the audit row in the same transaction as the change. */
  async log(e: AuditEntry, tx?: Prisma.TransactionClient) {
    const db = tx ?? this.prisma;
    await db.auditLog.create({
      data: {
        actorId: e.actorId ?? null, action: e.action, module: e.module, recordId: e.recordId,
        oldValue: e.oldValue === undefined ? undefined : mask(e.oldValue),
        newValue: e.newValue === undefined ? undefined : mask(e.newValue),
        ip: e.ip, requestId: e.requestId,
      },
    });
  }
}

@Controller('audit-logs')
export class AuditController {
  constructor(private prisma: PrismaService) {}
  @Get()
  @RequirePermissions('audit.read')
  list(@Query('module') module?: string, @Query('actorId') actorId?: string, @Query('take') take = '50') {
    return this.prisma.auditLog.findMany({
      where: { module, actorId }, orderBy: { createdAt: 'desc' }, take: Math.min(Number(take) || 50, 200),
    });
  }
}

@Global()
@Module({ providers: [AuditService], controllers: [AuditController], exports: [AuditService] })
export class AuditModule {}
