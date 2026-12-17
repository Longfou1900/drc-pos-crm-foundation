import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../../shared/ui/controls';
import { bySku, CATEGORIES, PRODUCTS } from '../../shared/mock/products';
import { ProductCard } from './ProductCard';

export function ShopPage() {
  const { i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') ?? '';
  const q = params.get('q') ?? '';
  const list = (q ? bySku(q) : PRODUCTS).filter(p => !cat || p.category === cat);
  const set = (c: string) => {
    const n = new URLSearchParams(params);
    c ? n.set('cat', c) : n.delete('cat');
    setParams(n);
  };
  const km = i18n.language === 'km';

  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-8">
      <aside
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-24 lg:h-fit lg:flex-col lg:overflow-visible lg:pb-0"
        aria-label="Categories"
      >
        {[{ id: '', en: 'All', km: 'ទាំងអស់' }, ...CATEGORIES].map(c => (
          <button
            key={c.id}
            onClick={() => set(c.id)}
            aria-pressed={cat === c.id}
            className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
              cat === c.id ? 'bg-brand text-brand-ink shadow-sm' : 'card bg-surface hover:bg-bg'
            }`}
          >
            {km ? c.km : c.en}
          </button>
        ))}
      </aside>

      {list.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {list.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      ) : (
        <EmptyState text="—" />
      )}
    </div>
  );
}
