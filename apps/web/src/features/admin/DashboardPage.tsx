import { useTranslation } from 'react-i18next';
import { money } from '../../shared/i18n';

export function DashboardPage() {
  const { t, i18n } = useTranslation();
  const stats = [
    { k: 'todaySales', v: money(1842.5, i18n.language) },
    { k: 'orders', v: '27' },
    { k: 'lowStock', v: '5' },
    { k: 'openShifts', v: '2' },
  ];
  const week = [38, 52, 44, 61, 70, 58, 82];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">{t('admin.dashboard')}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(s => (
          <div key={s.k} className="card p-4"><p className="text-sm text-muted">{t(`admin.${s.k}`)}</p><p className="mt-1 text-2xl font-bold">{s.v}</p></div>
        ))}
      </div>
      <div className="card p-4">
        <div className="flex h-40 items-end gap-3" role="img" aria-label="Sales last 7 days">
          {week.map((h, i) => <div key={i} className="flex-1 rounded-t bg-brand" style={{ height: `${h}%` }} />)}
        </div>
      </div>
      <p className="text-xs text-muted">{t('admin.demoData')}</p>
    </div>
  );
}
