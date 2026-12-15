import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { money } from '../../shared/i18n';
import { bySku, PRODUCTS, productName } from '../../shared/mock/products';
import { EmptyState } from '../../shared/ui/controls';

export function PosPage() {
  const { t, i18n } = useTranslation();
  const [q, setQ] = useState('');
  const [sale, setSale] = useState<Record<string, number>>({});
  const list = q ? bySku(q) : PRODUCTS;
  const add = (id: string) => setSale(s => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
  const lines = useMemo(() => Object.entries(sale).map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === id)!, qty })), [sale]);
  const total = lines.reduce((s, l) => s + l.p.price * l.qty, 0) * 1.1;
  const fmt = (v: number) => money(v, i18n.language);

  // Scanner-friendly: Enter on an exact SKU/barcode adds the item
  const onEnter = () => { const hit = PRODUCTS.find(p => p.sku.toLowerCase() === q.trim().toLowerCase()); if (hit) { add(hit.id); setQ(''); } };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
      <div>
        <input autoFocus className="input mb-3" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && onEnter()} placeholder={t('admin.scan')} aria-label={t('admin.scan')} />
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {list.map(p => (
            <button key={p.id} disabled={p.stock === 0} onClick={() => add(p.id)} className="card p-3 text-left hover:border-brand disabled:opacity-50">
              <div className="text-sm font-semibold">{productName(p, i18n.language)}</div>
              <div className="text-xs text-muted">{p.sku}</div>
              <div className="mt-1 font-bold text-amber">{fmt(p.price)}</div>
            </button>
          ))}
        </div>
      </div>
      <aside className="card flex h-fit flex-col">
        <h2 className="border-b border-line p-3 font-bold">{t('admin.currentSale')}</h2>
        {lines.length === 0 ? <EmptyState text={t('admin.emptySale')} /> : (
          <ul className="divide-y divide-line">
            {lines.map(({ p, qty }) => <li key={p.id} className="flex justify-between gap-2 p-3 text-sm"><span>{qty} × {productName(p, i18n.language)}</span><span>{fmt(p.price * qty)}</span></li>)}
          </ul>
        )}
        <div className="space-y-2 border-t border-line p-3">
          <div className="flex justify-between font-bold"><span>{t('cart.total')}</span><span>{fmt(total)}</span></div>
          <button className="btn-primary w-full" disabled={!lines.length}>{t('admin.charge')}</button>
          <button className="btn-ghost w-full" onClick={() => setSale({})} disabled={!lines.length}>{t('admin.clear')}</button>
          <p className="text-xs text-muted">{t('admin.demoData')}</p>
        </div>
      </aside>
    </div>
  );
}
