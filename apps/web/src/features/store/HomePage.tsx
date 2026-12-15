import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../../shared/mock/products';
import { ProductCard } from './ProductCard';

export function HomePage() {
  const { t, i18n } = useTranslation();
  const km = i18n.language === 'km';
  const hero = PRODUCTS[0];
  return (
    <div className="space-y-10">
      <section className="grid items-center gap-6 rounded-xl bg-[rgb(var(--ink))] p-6 text-[rgb(var(--bg))] md:grid-cols-2 md:p-10">
        <div>
          <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{t('home.heroTitle')}</h1>
          <p className="mt-3 max-w-md opacity-80">{t('home.heroSub')}</p>
          <Link to="/shop" className="btn mt-6 bg-amber text-white hover:opacity-90">{t('nav.shop')}</Link>
        </div>
        {/* Spec-sheet hero: the product's data is the visual, in the spirit of spec-comparison sites */}
        <dl className="divide-y divide-white/15 rounded-lg border border-white/15 text-sm">
          <div className="px-4 py-2.5 font-semibold">{km ? hero.nameKm : hero.nameEn}</div>
          {Object.values(hero.specs).map(s => (
            <div key={s.en} className="grid grid-cols-[8rem_1fr] gap-3 px-4 py-2.5">
              <dt className="opacity-60">{km ? s.km : s.en}</dt><dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">{t('home.categories')}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {CATEGORIES.map(c => (
            <Link key={c.id} to={`/shop?cat=${c.id}`} className="card p-5 font-semibold hover:border-brand">{km ? c.km : c.en}</Link>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">{t('home.featured')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{PRODUCTS.slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </div>
  );
}
