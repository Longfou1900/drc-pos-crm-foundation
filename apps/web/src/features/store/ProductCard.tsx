import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { money } from '../../shared/i18n';
import { Product, productName } from '../../shared/mock/products';
import { useCart } from './cart-store';

export function ProductCard({ p }: { p: Product }) {
  const { t, i18n } = useTranslation();
  const add = useCart(s => s.add);
  return (
    <article className="card flex flex-col p-4">
      <Link to={`/product/${p.id}`} className="mb-3 flex aspect-[4/3] items-center justify-center rounded-md bg-bg text-3xl font-extrabold text-line">
        {p.brand}
      </Link>
      <p className="text-xs text-muted">{p.brand}</p>
      <h3 className="font-semibold leading-snug"><Link to={`/product/${p.id}`} className="hover:text-brand">{productName(p, i18n.language)}</Link></h3>
      <p className={`mt-1 text-xs font-medium ${p.stock > 0 ? 'text-ok' : 'text-danger'}`}>{p.stock > 0 ? t('home.inStock') : t('home.outOfStock')}</p>
      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="text-lg font-bold text-amber">{money(p.price, i18n.language)}</span>
        <button className="btn-primary" disabled={p.stock === 0} onClick={() => add(p.id)}>{t('product.addToCart')}</button>
      </div>
    </article>
  );
}
