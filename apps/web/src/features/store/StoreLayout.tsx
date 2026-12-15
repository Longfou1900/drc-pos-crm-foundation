import { GitCompareArrows, LayoutDashboard, LogOut, Search, ShoppingCart } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { isStaff, useAuth } from '../auth/auth-store';
import { LanguageSwitch, ThemeSwitch } from '../../shared/ui/controls';
import { useCart } from './cart-store';

export function StoreLayout() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const { user, logout } = useAuth();
  const count = useCart(s => Object.values(s.lines).reduce((a, b) => a + b, 0));
  const compare = useCart(s => s.compare.length);
  const submit = (e: FormEvent) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q)}`); };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/" className="text-lg font-extrabold tracking-tight">
            DRC<span className="text-brand"> Technology</span>
          </Link>
          <form onSubmit={submit} className="relative order-3 w-full md:order-none md:w-auto md:flex-1 md:max-w-md" role="search">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input className="input pl-9" value={q} onChange={e => setQ(e.target.value)} placeholder={t('home.searchPlaceholder')} aria-label={t('home.searchPlaceholder')} />
          </form>
          <nav className="ml-auto flex items-center gap-1 text-sm font-medium">
            <NavLink to="/shop" className="rounded-md px-3 py-2 hover:bg-bg">{t('nav.shop')}</NavLink>
            <NavLink to="/track" className="hidden rounded-md px-3 py-2 hover:bg-bg sm:block">{t('nav.track')}</NavLink>
            <Link to="/compare" className="relative rounded-md p-2 hover:bg-bg" aria-label={t('product.compare')}>
              <GitCompareArrows size={19} />
              {compare > 0 && <span className="absolute -right-0.5 -top-0.5 rounded-full bg-amber px-1.5 text-[10px] font-bold text-white">{compare}</span>}
            </Link>
            <Link to="/cart" className="relative rounded-md p-2 hover:bg-bg" aria-label={t('nav.cart')}>
              <ShoppingCart size={19} />
              {count > 0 && <span className="absolute -right-0.5 -top-0.5 rounded-full bg-brand px-1.5 text-[10px] font-bold text-brand-ink">{count}</span>}
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitch /><ThemeSwitch />
            {user ? (
              <>
                {isStaff(user) && <Link to="/admin" className="btn-ghost" title={t('nav.backOffice')}><LayoutDashboard size={15} /><span className="hidden lg:inline">{t('nav.backOffice')}</span></Link>}
                <button className="btn-ghost" onClick={logout} aria-label={t('nav.signOut')}><LogOut size={15} /></button>
              </>
            ) : <Link to="/login" className="btn-primary">{t('nav.signIn')}</Link>}
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6"><Outlet /></main>
      <footer className="border-t border-line py-6 text-center text-xs text-muted">© {new Date().getFullYear()} DRC Technology</footer>
    </div>
  );
}
