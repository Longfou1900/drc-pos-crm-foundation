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
  const set = (c: string) => { const n = new URLSearchParams(params); c ? n.set('cat', c) : n.delete('cat'); setParams(n); };
  const km = i18n.language === 'km';
  return (
    <div className="grid gap-6 md:grid-cols-[12rem_1fr]">
      <aside className="flex gap-2 overflow-x-auto md:flex-col" aria-label="Categories">
        {[{ id: '', en: 'All', km: 'ទាំងអស់' }, ...CATEGORIES].map(c => (
          <button key={c.id} onClick={() => set(c.id)} aria-pressed={cat === c.id}
            className={`whitespace-nowrap rounded-md px-3 py-2 text-left text-sm font-medium ${cat === c.id ? 'bg-brand text-brand-ink' : 'bg-surface hover:bg-bg card'}`}>
            {km ? c.km : c.en}
          </button>
        ))}
      </aside>
      {list.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <ProductCard key={p.id} p={p} />)}</div> : <EmptyState text="—" />}
    </div>
  );
}
