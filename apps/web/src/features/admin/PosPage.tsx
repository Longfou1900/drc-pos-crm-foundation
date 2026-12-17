import { Minus, Plus, Trash2 } from 'lucide-react';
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
  const setQty = (id: string, qty: number) =>
    setSale(s => {
      const next = { ...s };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const lines = useMemo(
    () => Object.entries(sale).map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === id)!, qty })).filter(l => l.p),
    [sale],
  );
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const fmt = (v: number) => money(v, i18n.language);

  // Scanner-friendly: Enter on an exact SKU/barcode adds the item
  const onEnter = () => {
    const hit = PRODUCTS.find(p => p.sku.toLowerCase() === q.trim().toLowerCase());
    if (hit && hit.stock > 0) {
      add(hit.id);
      setQ('');
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_23rem] xl:grid-cols-[1fr_26rem]">
      <div className="min-w-0">
        <div className="mb-4">
          <input
            autoFocus
            className="input"
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onEnter()}
            placeholder={t('admin.scan')}
            aria-label={t('admin.scan')}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {list.map(p => (
            <button
              key={p.id}
              disabled={p.stock === 0}
              onClick={() => add(p.id)}
              className="card flex flex-col justify-between p-4 text-left transition-colors hover:border-brand disabled:opacity-50"
            >
              <div>
                <div className="text-sm font-semibold leading-snug">{productName(p, i18n.language)}</div>
                <div className="mt-1 text-xs text-muted">{p.sku}</div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="font-bold text-amber">{fmt(p.price)}</span>
                <span className={`text-[11px] font-medium ${p.stock > 0 ? 'text-ok' : 'text-danger'}`}>
                  {p.stock > 0 ? t('home.inStock') : t('home.outOfStock')}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <aside className="card flex flex-col lg:sticky lg:top-24">
        <h2 className="border-b border-line p-4 font-bold">{t('admin.currentSale')}</h2>

        {lines.length === 0 ? (
          <EmptyState text={t('admin.emptySale')} />
        ) : (
          <ul className="max-h-[45vh] divide-y divide-line overflow-y-auto">
            {lines.map(({ p, qty }) => (
              <li key={p.id} className="flex items-center justify-between gap-3 p-3.5 text-sm">
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{productName(p, i18n.language)}</div>
                  <div className="text-xs text-muted">{fmt(p.price * qty)}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="btn-ghost h-8 min-h-0 w-8 p-0"
                    aria-label="−"
                    onClick={() => setQty(p.id, qty - 1)}
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-6 text-center text-xs font-semibold">{qty}</span>
                  <button
                    type="button"
                    className="btn-ghost h-8 min-h-0 w-8 p-0"
                    aria-label="+"
                    onClick={() => setQty(p.id, qty + 1)}
                  >
                    <Plus size={13} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-danger hover:bg-bg"
                    aria-label="Remove"
                    onClick={() => setQty(p.id, 0)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2.5 border-t border-line p-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted">{t('cart.subtotal')}</span>
            <span>{fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">{t('cart.tax')}</span>
            <span>{fmt(tax)}</span>
          </div>
          <div className="flex justify-between border-t border-line pt-2.5 text-base font-bold">
            <span>{t('cart.total')}</span>
            <span>{fmt(total)}</span>
          </div>
          <button className="btn-primary w-full" disabled={!lines.length}>{t('admin.charge')}</button>
          <button className="btn-ghost w-full" onClick={() => setSale({})} disabled={!lines.length}>
            {t('admin.clear')}
          </button>
          <p className="text-xs text-muted">{t('admin.demoData')}</p>
        </div>
      </aside>
    </div>
  );
}
