import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { setLanguage } from '../i18n';
import { ThemeMode, useTheme } from '../theme/theme';

export function LanguageSwitch() {
  const { i18n, t } = useTranslation();
  return (
    <div role="group" aria-label={t('common.language')} className="flex overflow-hidden rounded-md border border-line text-xs font-semibold">
      {(['en', 'km'] as const).map(l => (
        <button key={l} onClick={() => setLanguage(l)} aria-pressed={i18n.language === l}
          className={`px-2.5 py-1.5 ${i18n.language === l ? 'bg-brand text-brand-ink' : 'bg-surface text-muted hover:text-ink'}`}>
          {l === 'en' ? 'EN' : 'ខ្មែរ'}
        </button>
      ))}
    </div>
  );
}

const ICONS: Record<ThemeMode, typeof Sun> = { light: Sun, dark: Moon, system: Monitor };
export function ThemeSwitch() {
  const { mode, setMode } = useTheme();
  const { t } = useTranslation();
  return (
    <div role="group" className="flex overflow-hidden rounded-md border border-line">
      {(['light', 'system', 'dark'] as ThemeMode[]).map(m => {
        const Icon = ICONS[m];
        return (
          <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m} aria-label={t(`theme.${m}`)} title={t(`theme.${m}`)}
            className={`p-1.5 ${mode === m ? 'bg-brand text-brand-ink' : 'bg-surface text-muted hover:text-ink'}`}>
            <Icon size={15} />
          </button>
        );
      })}
    </div>
  );
}

export function Spinner() {
  const { t } = useTranslation();
  return <div role="status" className="p-8 text-center text-sm text-muted">{t('common.loading')}</div>;
}
export function EmptyState({ text }: { text: string }) {
  return <div className="p-10 text-center text-sm text-muted">{text}</div>;
}
export function ErrorState({ text, onRetry }: { text: string; onRetry?: () => void }) {
  const { t } = useTranslation();
  return (
    <div role="alert" className="p-8 text-center text-sm text-danger">
      {text}
      {onRetry && <div className="mt-3"><button className="btn-ghost" onClick={onRetry}>{t('common.retry')}</button></div>}
    </div>
  );
}
