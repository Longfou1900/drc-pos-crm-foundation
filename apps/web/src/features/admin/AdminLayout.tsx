import { ClipboardList, LayoutDashboard, LogOut, ShieldCheck, ShoppingBag, Store } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { LanguageSwitch, ThemeSwitch } from '../../shared/ui/controls';
import { useAuth } from '../auth/auth-store';

// Menu items are hidden when the permission is missing. This is convenience only:
// the API enforces permissions on every request.
const MENU = [
  { to: '/admin', end: true, key: 'dashboard', icon: LayoutDashboard, perm: 'dashboard.read' },
  { to: '/admin/pos', key: 'pos', icon: ShoppingBag, perm: 'pos.sell' },
  { to: '/admin/roles', key: 'roles', icon: ShieldCheck, perm: 'role.manage' },
  { to: '/admin/audit', key: 'audit', icon: ClipboardList, perm: 'audit.read' },
] as const;

export function AdminLayout() {
  const { t } = useTranslation();
  const { user, can, logout } = useAuth();
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-line bg-surface md:w-60 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between p-4 md:block">
          <Link to="/admin" className="text-lg font-extrabold">DRC<span className="text-brand"> POS</span></Link>
          <p className="hidden text-xs text-muted md:mt-1 md:block">{user?.fullName} · {user?.roles.join(', ')}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-2 md:flex-col md:px-3">
          {MENU.filter(m => can(m.perm)).map(m => (
            <NavLink key={m.to} to={m.to} end={'end' in m} className={({ isActive }) => `flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand text-brand-ink' : 'text-muted hover:bg-bg hover:text-ink'}`}>
              <m.icon size={16} />{t(`admin.${m.key}`)}
            </NavLink>
          ))}
          <Link to="/" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-bg"><Store size={16} />{t('nav.shop')}</Link>
        </nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-end gap-2 border-b border-line bg-surface px-4 py-2.5">
          <LanguageSwitch /><ThemeSwitch />
          <button className="btn-ghost" onClick={logout} aria-label={t('nav.signOut')}><LogOut size={15} /></button>
        </header>
        <main className="p-4 md:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
