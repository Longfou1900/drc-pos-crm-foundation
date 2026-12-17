import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../../shared/mock/products';
import { ProductCard } from './ProductCard';

export function HomePage() {
  const { t, i18n } = useTranslation();
  const km = i18n.language === 'km';
  const hero = PRODUCTS[0];

  return (
    <div className="space-y-10 lg:space-y-14">
      <section className="grid items-center gap-6 rounded-2xl bg-[rgb(var(--ink))] p-6 text-[rgb(var(--bg))] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-12">
        <div className="lg:col-span-7">
          <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-5xl lg:leading-[1.12]">
            {t('home.heroTitle')}
          </h1>
          <p className="mt-4 max-w-xl text-sm opacity-80 sm:text-base lg:text-lg">
            {t('home.heroSub')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/shop" className="btn bg-amber px-6 py-3 text-white hover:opacity-90">
              {t('nav.shop')}
            </Link>
            <Link to="/compare" className="btn border border-white/25 bg-white/5 px-6 py-3 text-white hover:bg-white/10">
              {t('product.compare')}
            </Link>
          </div>
        </div>

        {/* Spec-sheet hero: the product's data is the visual */}
        <dl className="divide-y divide-white/15 rounded-xl border border-white/15 bg-white/5 text-sm lg:col-span-5">
          <div className="px-4 py-3 font-semibold sm:px-5">{km ? hero.nameKm : hero.nameEn}</div>
          {Object.values(hero.specs).map(s => (
            <div key={s.en} className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[8.5rem_1fr] sm:gap-3 sm:px-5">
              <dt className="opacity-65">{km ? s.km : s.en}</dt>
              <dd className="font-medium">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold sm:text-2xl">{t('home.categories')}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {CATEGORIES.map(c => (
            <Link
              key={c.id}
              to={`/shop?cat=${c.id}`}
              className="card flex items-center justify-between p-5 font-semibold transition-colors hover:border-brand sm:p-6"
            >
              <span>{km ? c.km : c.en}</span>
              <span className="text-brand">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold sm:text-2xl">{t('home.featured')}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PRODUCTS.slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  );
}
