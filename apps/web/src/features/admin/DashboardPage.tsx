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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold sm:text-3xl">{t('admin.dashboard')}</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(s => (
          <div key={s.k} className="card p-5">
            <p className="text-sm text-muted">{t(`admin.${s.k}`)}</p>
            <p className="mt-2 text-2xl font-bold sm:text-3xl">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex h-48 items-end gap-2 sm:h-56 sm:gap-4 lg:h-64" role="img" aria-label="Sales last 7 days">
          {week.map((h, i) => (
            <div key={i} className="flex h-full flex-1 flex-col justify-end">
              <div className="w-full rounded-t-md bg-brand transition-all" style={{ height: `${h}%` }} />
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted">{t('admin.demoData')}</p>
    </div>
  );
}
