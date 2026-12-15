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
    <div>
      <h1 className="mb-4 text-2xl font-extrabold">{t('admin.audit')}</h1>
      {data.length === 0 ? <EmptyState text={t('admin.noLogs')} /> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <thead><tr className="border-b border-line text-left text-muted"><th className="p-3">{t('admin.time')}</th><th className="p-3">{t('admin.action')}</th><th className="p-3">{t('admin.module')}</th><th className="p-3">{t('admin.record')}</th><th className="p-3">IP</th></tr></thead>
            <tbody className="divide-y divide-line">
              {data.map(l => <tr key={l.id}><td className="whitespace-nowrap p-3">{dateTime(l.createdAt, i18n.language)}</td><td className="p-3 font-medium">{l.action}</td><td className="p-3">{l.module}</td><td className="p-3 font-mono text-xs">{l.recordId?.slice(0, 8) ?? '—'}</td><td className="p-3">{l.ip ?? '—'}</td></tr>)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
