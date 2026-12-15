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
      <h1 className="mb-4 text-2xl font-extrabold">{t('compare.title')}</h1>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[34rem] text-sm">
          <thead><tr className="border-b border-line text-left">
            <th className="p-3" />
            {items.map(p => (
              <th key={p.id} className="p-3 align-top">
                <div className="font-semibold">{productName(p, i18n.language)}</div>
                <div className="text-amber">{money(p.price, i18n.language)}</div>
                <button className="mt-1 text-xs font-normal text-muted underline" onClick={() => toggleCompare(p.id)}>{t('compare.remove')}</button>
              </th>
            ))}
          </tr></thead>
          <tbody className="divide-y divide-line">
            {keys.map(k => {
              const label = items.map(p => p.specs[k]).find(Boolean)!;
              return <tr key={k}><th className="p-3 text-left font-medium text-muted">{km ? label.km : label.en}</th>{items.map(p => <td key={p.id} className="p-3">{p.specs[k]?.value ?? '—'}</td>)}</tr>;
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
