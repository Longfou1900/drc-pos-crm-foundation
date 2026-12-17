import { Check } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { dateTime } from '../../shared/i18n';

// Demo timeline. Replace with GET /shipments/:trackingCode when the Delivery module exists.
const STEPS = ['preparing', 'packed', 'dispatched', 'inTransit', 'out', 'delivered'] as const;
const DEMO = { code: 'DRC-000123', reached: 4, base: Date.now() - 36 * 3600e3 };

export function TrackPage() {
  const { t, i18n } = useTranslation();
  const [code, setCode] = useState('');
  const [result, setResult] = useState<'none' | 'found' | 'missing'>('none');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setResult(code.trim().toUpperCase() === DEMO.code ? 'found' : 'missing');
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-5 text-2xl font-extrabold sm:text-3xl">{t('track.title')}</h1>
      <div className="card p-5 sm:p-6">
        <form onSubmit={submit} className="flex flex-col gap-2.5 sm:flex-row">
          <input
            className="input flex-1"
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder={t('track.placeholder')}
            aria-label={t('track.placeholder')}
          />
          <button className="btn-primary w-full shrink-0 sm:w-auto">{t('track.find')}</button>
        </form>
        <p className="mt-2 text-xs text-muted">Demo: {DEMO.code}</p>

        {result === 'missing' && (
          <p role="alert" className="mt-4 text-sm text-danger">{t('track.notFound')}</p>
        )}

        {result === 'found' && (
          <ol className="mt-6 space-y-5 border-l-2 border-line pl-6">
            {STEPS.map((s, i) => {
              const on = i < DEMO.reached;
              return (
                <li key={s} className="relative">
                  <span
                    className={`absolute -left-[2.15rem] flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                      on ? 'bg-ok text-white' : 'border border-line bg-surface text-muted'
                    }`}
                  >
                    {on ? <Check size={13} /> : ''}
                  </span>
                  <div className={on ? 'font-semibold' : 'text-muted'}>{t(`track.${s}`)}</div>
                  {on && (
                    <div className="text-xs text-muted">
                      {dateTime(new Date(DEMO.base + i * 9 * 3600e3).toISOString(), i18n.language)}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
