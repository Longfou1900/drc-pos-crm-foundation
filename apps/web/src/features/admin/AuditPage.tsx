import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { api } from '../../shared/api/client';
import { dateTime } from '../../shared/i18n';
import { EmptyState, ErrorState, Spinner } from '../../shared/ui/controls';

interface Log { id: string; actorId: string | null; action: string; module: string; recordId: string | null; ip: string | null; createdAt: string }

export function AuditPage() {
  const { t, i18n } = useTranslation();
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ['audit'], queryFn: () => api<Log[]>('/audit-logs?take=100') });
  if (isLoading) return <Spinner />;
  if (isError || !data) return <ErrorState text={t('admin.loadError')} onRetry={refetch} />;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{t('admin.audit')}</h1>
      {data.length === 0 ? (
        <EmptyState text={t('admin.noLogs')} />
      ) : (
        <>
          {/* Mobile card layout */}
          <div className="grid gap-3 md:hidden">
            {data.map(l => (
              <div key={l.id} className="card space-y-2 p-4 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-semibold">{l.action}</span>
                  <span className="rounded bg-bg px-2 py-0.5 text-xs font-medium text-muted">{l.module}</span>
                </div>
                <div className="text-xs text-muted">{dateTime(l.createdAt, i18n.language)}</div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                  <span>{t('admin.record')}: <code className="font-mono text-ink">{l.recordId?.slice(0, 8) ?? '—'}</code></span>
                  <span>IP: {l.ip ?? '—'}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop table layout */}
          <div className="card hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="p-4">{t('admin.time')}</th>
                  <th className="p-4">{t('admin.action')}</th>
                  <th className="p-4">{t('admin.module')}</th>
                  <th className="p-4">{t('admin.record')}</th>
                  <th className="p-4">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map(l => (
                  <tr key={l.id}>
                    <td className="whitespace-nowrap p-4">{dateTime(l.createdAt, i18n.language)}</td>
                    <td className="p-4 font-medium">{l.action}</td>
                    <td className="p-4">{l.module}</td>
                    <td className="p-4 font-mono text-xs">{l.recordId?.slice(0, 8) ?? '—'}</td>
                    <td className="p-4">{l.ip ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
