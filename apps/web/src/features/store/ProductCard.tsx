import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { money } from '../../shared/i18n';
import { Product, productName } from '../../shared/mock/products';
import { useCart } from './cart-store';

export function ProductCard({ p }: { p: Product }) {
  const { t, i18n } = useTranslation();
  const add = useCart(s => s.add);
  return (
    <article className="card flex flex-col p-4 transition-colors hover:border-brand/50">
      <Link
        to={`/product/${p.id}`}
        className="mb-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white"
      >
        <img
          src={p.imageUrl}
          alt={p.nameEn}
          className="h-full w-full object-contain p-2"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </Link>
      <p className="text-xs text-muted">{p.brand}</p>
      <h3 className="mt-0.5 font-semibold leading-snug">
        <Link to={`/product/${p.id}`} className="hover:text-brand">
          {productName(p, i18n.language)}
        </Link>
      </h3>
      <p className={`mt-1 text-xs font-medium ${p.stock > 0 ? 'text-ok' : 'text-danger'}`}>
        {p.stock > 0 ? t('home.inStock') : t('home.outOfStock')}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        <span className="text-lg font-bold text-amber">{money(p.price, i18n.language)}</span>
        <button className="btn-primary px-3.5 py-2 text-xs sm:text-sm" disabled={p.stock === 0} onClick={() => add(p.id)}>
          {t('product.addToCart')}
        </button>
      </div>
    </article>
  );
}
