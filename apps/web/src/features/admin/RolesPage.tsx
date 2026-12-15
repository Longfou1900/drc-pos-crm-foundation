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
    <div>
      <h1 className="mb-4 text-2xl font-extrabold">{t('admin.roles')}</h1>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[32rem] text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="p-3">{t('admin.role')}</th><th className="p-3">{t('admin.rank')}</th><th className="p-3">{t('admin.permissions')}</th></tr></thead>
          <tbody className="divide-y divide-line">
            {data.map(r => (
              <tr key={r.id} className="align-top">
                <td className="p-3 font-semibold">{r.name}</td><td className="p-3">{r.rank}</td>
                <td className="p-3"><div className="flex flex-wrap gap-1">{r.permissions.map(p => <span key={p.permission.code} className="rounded bg-bg px-1.5 py-0.5 text-xs">{p.permission.code}</span>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
