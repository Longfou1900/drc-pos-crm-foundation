import { ClipboardList, LayoutDashboard, LogOut, Menu, ShieldCheck, ShoppingBag, Store, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const navItems = (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
      {MENU.filter(m => can(m.perm)).map(m => (
        <NavLink
          key={m.to}
          to={m.to}
          end={'end' in m}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive ? 'bg-brand text-brand-ink shadow-sm' : 'text-muted hover:bg-bg hover:text-ink'
            }`
          }
        >
          <m.icon size={18} />
          <span>{t(`admin.${m.key}`)}</span>
        </NavLink>
      ))}
    </nav>
  );

  const sidebarFooter = (
    <div className="border-t border-line p-3">
      <Link
        to="/"
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-bg hover:text-ink"
      >
        <Store size={18} />
        <span>{t('nav.shop')}</span>
      </Link>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg">
      {/* Desktop sticky full-height sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-line lg:bg-surface">
        <div className="border-b border-line px-5 py-4">
          <Link to="/admin" className="text-lg font-extrabold tracking-tight">
            DRC<span className="text-brand"> POS</span>
          </Link>
          <div className="mt-2 truncate text-xs font-medium text-ink">{user?.fullName}</div>
          <div className="truncate text-[11px] text-muted">{user?.roles.join(', ')}</div>
        </div>
        {navItems}
        {sidebarFooter}
      </aside>

      {/* Mobile & Tablet slide-over sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-line bg-surface shadow-xl">
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div className="min-w-0">
                <Link to="/admin" className="text-lg font-extrabold tracking-tight">
                  DRC<span className="text-brand"> POS</span>
                </Link>
                <div className="mt-1 truncate text-xs font-medium text-ink">{user?.fullName}</div>
                <div className="truncate text-[11px] text-muted">{user?.roles.join(', ')}</div>
              </div>
              <button
                type="button"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line hover:bg-bg"
                onClick={() => setSidebarOpen(false)}
                aria-label={t('common.close')}
              >
                <X size={18} />
              </button>
            </div>
            {navItems}
            {sidebarFooter}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur sm:h-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:bg-bg lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label={t('common.menu')}
            >
              <Menu size={20} />
            </button>
            <Link to="/admin" className="text-base font-extrabold tracking-tight lg:hidden">
              DRC<span className="text-brand"> POS</span>
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitch />
            <ThemeSwitch />
            <button className="btn-ghost px-3" onClick={logout} aria-label={t('nav.signOut')} title={t('nav.signOut')}>
              <LogOut size={16} />
              <span className="hidden sm:inline">{t('nav.signOut')}</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
