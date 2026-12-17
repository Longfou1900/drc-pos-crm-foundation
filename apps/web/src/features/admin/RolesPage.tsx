import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { api } from '../../shared/api/client';
import { ErrorState, Spinner } from '../../shared/ui/controls';

interface Role { id: string; name: string; rank: number; permissions: { permission: { code: string } }[] }

export function RolesPage() {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ['roles'], queryFn: () => api<Role[]>('/roles') });
  if (isLoading) return <Spinner />;
  if (isError || !data) return <ErrorState text={t('admin.loadError')} onRetry={refetch} />;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{t('admin.roles')}</h1>

      {/* Mobile card layout */}
      <div className="grid gap-3 md:hidden">
        {data.map(r => (
          <div key={r.id} className="card space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{r.name}</span>
              <span className="rounded-full bg-bg px-2.5 py-0.5 text-xs font-semibold text-muted">
                {t('admin.rank')}: {r.rank}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {r.permissions.map(p => (
                <span key={p.permission.code} className="rounded bg-bg px-2 py-0.5 text-xs">
                  {p.permission.code}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tablet & Desktop table layout */}
      <div className="card hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="p-4">{t('admin.role')}</th>
              <th className="p-4">{t('admin.rank')}</th>
              <th className="p-4">{t('admin.permissions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data.map(r => (
              <tr key={r.id} className="align-top">
                <td className="whitespace-nowrap p-4 font-semibold">{r.name}</td>
                <td className="whitespace-nowrap p-4">{r.rank}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {r.permissions.map(p => (
                      <span key={p.permission.code} className="rounded bg-bg px-2 py-0.5 text-xs">
                        {p.permission.code}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
