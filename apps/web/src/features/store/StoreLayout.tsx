import { GitCompareArrows, LayoutDashboard, LogOut, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { isStaff, useAuth } from '../auth/auth-store';
import { LanguageSwitch, ThemeSwitch } from '../../shared/ui/controls';
import { useCart } from './cart-store';

export function StoreLayout() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const location = useLocation();
  const [q, setQ] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const count = useCart(s => Object.values(s.lines).reduce((a, b) => a + b, 0));
  const compare = useCart(s => s.compare.length);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    nav(`/shop?q=${encodeURIComponent(q)}`);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'bg-brand/10 text-brand font-semibold' : 'text-ink hover:bg-bg'
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="container-page py-3">
          <div className="flex items-center gap-3 lg:gap-5">
            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:bg-bg lg:hidden"
              onClick={() => setMenuOpen(v => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t('common.close') : t('common.menu')}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <Link to="/" className="shrink-0 text-lg font-extrabold tracking-tight sm:text-xl">
              DRC<span className="text-brand"> Technology</span>
            </Link>

            <form
              onSubmit={submit}
              className="relative hidden flex-1 md:block md:max-w-md lg:max-w-lg"
              role="search"
            >
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                className="input pl-10"
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder={t('home.searchPlaceholder')}
                aria-label={t('home.searchPlaceholder')}
              />
            </form>

            <nav className="ml-auto flex items-center gap-1 sm:gap-2">
              <div className="hidden items-center gap-1 lg:flex">
                <NavLink to="/shop" className={navLinkClass}>{t('nav.shop')}</NavLink>
                <NavLink to="/track" className={navLinkClass}>{t('nav.track')}</NavLink>
              </div>

              <Link
                to="/compare"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-bg"
                aria-label={t('product.compare')}
                title={t('product.compare')}
              >
                <GitCompareArrows size={20} />
                {compare > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-amber px-1 text-[10px] font-bold text-white">
                    {compare}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-bg"
                aria-label={t('nav.cart')}
                title={t('nav.cart')}
              >
                <ShoppingCart size={20} />
                {count > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-ink">
                    {count}
                  </span>
                )}
              </Link>
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <LanguageSwitch />
              <ThemeSwitch />
              {user ? (
                <>
                  {isStaff(user) && (
                    <Link to="/admin" className="btn-ghost" title={t('nav.backOffice')}>
                      <LayoutDashboard size={16} />
                      <span>{t('nav.backOffice')}</span>
                    </Link>
                  )}
                  <button className="btn-ghost" onClick={logout} aria-label={t('nav.signOut')} title={t('nav.signOut')}>
                    <LogOut size={16} />
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn-primary whitespace-nowrap">{t('nav.signIn')}</Link>
              )}
            </div>

            {/* Compact sign-in / back-office action on tablet/mobile when menu is closed */}
            <div className="flex items-center gap-2 lg:hidden">
              {user ? (
                isStaff(user) && (
                  <Link
                    to="/admin"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface hover:bg-bg"
                    title={t('nav.backOffice')}
                    aria-label={t('nav.backOffice')}
                  >
                    <LayoutDashboard size={18} />
                  </Link>
                )
              ) : (
                <Link to="/login" className="btn-primary px-3 text-xs sm:px-4 sm:text-sm">
                  {t('nav.signIn')}
                </Link>
              )}
            </div>
          </div>

          {/* Mobile search bar */}
          <form onSubmit={submit} className="relative mt-2.5 md:hidden" role="search">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              className="input pl-10"
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
              aria-label={t('home.searchPlaceholder')}
            />
          </form>
        </div>

        {/* Mobile / Tablet collapsible navigation panel */}
        {menuOpen && (
          <div className="border-t border-line bg-surface lg:hidden">
            <div className="container-page space-y-4 py-4">
              <nav className="grid gap-1">
                <NavLink to="/shop" className={navLinkClass}>{t('nav.shop')}</NavLink>
                <NavLink to="/track" className={navLinkClass}>{t('nav.track')}</NavLink>
                <NavLink to="/compare" className={navLinkClass}>{t('product.compare')} {compare > 0 ? `(${compare})` : ''}</NavLink>
                <NavLink to="/cart" className={navLinkClass}>{t('nav.cart')} {count > 0 ? `(${count})` : ''}</NavLink>
                {user && isStaff(user) && (
                  <NavLink to="/admin" className={navLinkClass}>
                    <span className="inline-flex items-center gap-2"><LayoutDashboard size={16} />{t('nav.backOffice')}</span>
                  </NavLink>
                )}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex items-center gap-2">
                  <LanguageSwitch />
                  <ThemeSwitch />
                </div>
                {user ? (
                  <button className="btn-ghost" onClick={logout}>
                    <LogOut size={16} />
                    <span>{t('nav.signOut')}</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link to="/register" className="btn-ghost">{t('nav.register')}</Link>
                    <Link to="/login" className="btn-primary">{t('nav.signIn')}</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="container-page flex-1 py-6 sm:py-8 lg:py-10">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface py-6">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} D Technology</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/shop" className="hover:text-ink">{t('nav.shop')}</Link>
            <Link to="/compare" className="hover:text-ink">{t('product.compare')}</Link>
            <Link to="/track" className="hover:text-ink">{t('nav.track')}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
