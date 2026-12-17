import { useTranslation } from 'react-i18next';
import { money } from '../../shared/i18n';
import { PRODUCTS, productName } from '../../shared/mock/products';
import { EmptyState } from '../../shared/ui/controls';
import { useCart } from './cart-store';

export function ComparePage() {
  const { t, i18n } = useTranslation();
  const { compare, toggleCompare } = useCart();
  const items = compare.map(id => PRODUCTS.find(p => p.id === id)!).filter(Boolean);
  const km = i18n.language === 'km';
  if (!items.length) return <EmptyState text={t('compare.empty')} />;
  const keys = [...new Set(items.flatMap(p => Object.keys(p.specs)))];

  return (
    <div>
      <h1 className="mb-5 text-2xl font-extrabold sm:text-3xl">{t('compare.title')}</h1>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[34rem] text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="sticky left-0 z-10 bg-surface p-3 sm:p-4" />
              {items.map(p => (
                <th key={p.id} className="min-w-[11rem] p-3 align-top sm:p-4">
                  <div className="font-semibold">{productName(p, i18n.language)}</div>
                  <div className="mt-0.5 text-amber">{money(p.price, i18n.language)}</div>
                  <button
                    className="mt-1.5 text-xs font-normal text-muted underline hover:text-ink"
                    onClick={() => toggleCompare(p.id)}
                  >
                    {t('compare.remove')}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {keys.map(k => {
              const label = items.map(p => p.specs[k]).find(Boolean)!;
              return (
                <tr key={k}>
                  <th className="sticky left-0 z-10 bg-surface p-3 text-left font-medium text-muted sm:p-4">
                    {km ? label.km : label.en}
                  </th>
                  {items.map(p => (
                    <td key={p.id} className="p-3 sm:p-4">{p.specs[k]?.value ?? '—'}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
