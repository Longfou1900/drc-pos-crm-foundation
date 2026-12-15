import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { money } from '../../shared/i18n';
import { PRODUCTS, productName } from '../../shared/mock/products';
import { EmptyState } from '../../shared/ui/controls';
import { useCart } from './cart-store';

export function ProductPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const { add, toggleCompare, compare } = useCart();
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return <EmptyState text="Product not found." />;
  const km = i18n.language === 'km';
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex aspect-square items-center justify-center rounded-xl bg-surface card text-5xl font-extrabold text-line">{p.brand}</div>
      <div>
        <p className="text-sm text-muted">{p.brand} · {p.sku}</p>
        <h1 className="mt-1 text-2xl font-extrabold">{productName(p, i18n.language)}</h1>
        <p className="mt-3 text-3xl font-bold text-amber">{money(p.price, i18n.language)}</p>
        <p className={`mt-1 text-sm font-medium ${p.stock > 0 ? 'text-ok' : 'text-danger'}`}>{p.stock > 0 ? t('home.inStock') : t('home.outOfStock')}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className="btn-primary" disabled={p.stock === 0} onClick={() => add(p.id)}>{t('product.addToCart')}</button>
          <button className="btn-ghost" aria-pressed={compare.includes(p.id)} onClick={() => toggleCompare(p.id)}>{t('product.compare')}{compare.includes(p.id) ? ' ✓' : ''}</button>
          <Link to="/cart" className="btn-ghost">{t('nav.cart')}</Link>
        </div>
        <h2 className="mb-2 mt-8 font-bold">{t('product.specs')}</h2>
        <dl className="card divide-y divide-line text-sm">
          {Object.values(p.specs).map(s => (
            <div key={s.en} className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-2.5"><dt className="text-muted">{km ? s.km : s.en}</dt><dd>{s.value}</dd></div>
          ))}
          <div className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-2.5"><dt className="text-muted">{t('product.warranty')}</dt><dd>{t('product.months', { n: p.warrantyMonths })}</dd></div>
        </dl>
      </div>
    </div>
  );
}
