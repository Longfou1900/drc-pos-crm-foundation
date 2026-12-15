import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';
import { DEFAULT_ROLES, PERMISSIONS } from '../src/common/permissions';

const prisma = new PrismaClient();

async function main() {
  for (const code of PERMISSIONS) await prisma.permission.upsert({ where: { code }, update: {}, create: { code } });
  const all = await prisma.permission.findMany();
  for (const r of DEFAULT_ROLES) {
    const role = await prisma.role.upsert({ where: { name: r.name }, update: { rank: r.rank }, create: { name: r.name, rank: r.rank, isSystem: true } });
    const codes = r.perms === '*' ? all.map(p => p.code) : [...r.perms];
    const ids = all.filter(p => codes.includes(p.code)).map(p => p.id);
    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    await prisma.rolePermission.createMany({ data: ids.map(permissionId => ({ roleId: role.id, permissionId })) });
  }
  const email = (process.env.SEED_SUPERADMIN_EMAIL ?? 'superadmin@drc.local').toLowerCase();
  const password = process.env.SEED_SUPERADMIN_PASSWORD;
  if (!password) throw new Error('Set SEED_SUPERADMIN_PASSWORD');
  const sa = await prisma.role.findUniqueOrThrow({ where: { name: 'SUPER_ADMIN' } });
  const user = await prisma.user.upsert({
    where: { email }, update: {},
    create: { email, fullName: 'Super Admin', status: 'ACTIVE', passwordHash: await argon2.hash(password, { type: argon2.argon2id }) },
  });
  await prisma.userRole.upsert({ where: { userId_roleId: { userId: user.id, roleId: sa.id } }, update: {}, create: { userId: user.id, roleId: sa.id } });
  await prisma.warehouse.upsert({ where: { code: 'MAIN' }, update: {}, create: { code: 'MAIN', name: 'Main Warehouse' } });
  console.log('Seeded roles, permissions, Super Admin and MAIN warehouse.');
}
main().finally(() => prisma.$disconnect());
