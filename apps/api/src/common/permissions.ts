// Single source of truth for permission codes (module.action). Roles are DB rows; codes live in software.
export const PERMISSIONS = [
  'user.read', 'user.suspend', 'user.ban',
  'role.manage', 'role.assign', 'access_request.approve',
  'audit.read', 'dashboard.read',
  'product.read', 'product.create', 'product.update', 'product.price',
  'stock.read', 'stock.adjust', 'stock.approve',
  'pos.sell', 'pos.discount', 'order.read', 'order.cancel',
  'payment.confirm', 'refund.create', 'refund.approve',
  'shift.open', 'shift.close', 'shift.review',
  'customer.read', 'customer.update', 'customer.export',
  'report.read', 'report.export', 'setting.update',
] as const;
export type PermissionCode = (typeof PERMISSIONS)[number];

export const DEFAULT_ROLES: { name: string; rank: number; perms: readonly string[] | '*' }[] = [
  { name: 'SUPER_ADMIN', rank: 100, perms: '*' },
  { name: 'ADMIN', rank: 80, perms: PERMISSIONS.filter(p => p !== 'setting.update' || true) },
  { name: 'MANAGER', rank: 60, perms: ['dashboard.read','product.read','product.update','product.price','stock.read','stock.approve','pos.sell','pos.discount','order.read','order.cancel','refund.approve','shift.review','customer.read','customer.update','customer.export','report.read','report.export'] },
  { name: 'INVENTORY_MANAGER', rank: 50, perms: ['product.read','stock.read','stock.adjust','report.read'] },
  { name: 'ACCOUNTANT', rank: 50, perms: ['order.read','payment.confirm','shift.review','report.read','report.export','customer.read'] },
  { name: 'SALES_STAFF', rank: 40, perms: ['product.read','order.read','customer.read','customer.update','pos.sell'] },
  { name: 'CASHIER', rank: 30, perms: ['product.read','pos.sell','shift.open','shift.close','customer.read','refund.create'] },
  { name: 'WAREHOUSE_STAFF', rank: 30, perms: ['product.read','stock.read','stock.adjust'] },
  { name: 'DELIVERY_STAFF', rank: 20, perms: ['order.read'] },
  { name: 'CUSTOMER', rank: 1, perms: [] },
];
