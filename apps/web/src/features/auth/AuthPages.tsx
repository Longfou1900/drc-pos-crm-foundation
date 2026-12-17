import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { api, ApiError } from '../../shared/api/client';
import { isStaff, useAuth } from './auth-store';

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });
const registerSchema = z.object({ email: z.string().email(), fullName: z.string().min(2), password: z.string().min(10) });

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-14rem)] items-center justify-center py-4">
      <div className="card w-full max-w-md p-6 sm:p-8">
        <h1 className="mb-5 text-2xl font-extrabold">{title}</h1>
        {children}
      </div>
    </div>
  );
}

export function LoginPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from;
  const login = useAuth(s => s.login);
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = handleSubmit(async v => {
    setError('');
    try {
      await login(v.email, v.password);
      nav(from ?? (isStaff(useAuth.getState().user) ? '/admin' : '/'), { replace: true });
    } catch (e) {
      setError(e instanceof ApiError && e.status !== 401 ? e.message : t('auth.invalid'));
    }
  });

  return (
    <Shell title={t('auth.login')}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <label className="block text-sm font-medium">
          {t('auth.email')}
          <input type="email" autoComplete="email" className="input mt-1.5" {...register('email')} aria-invalid={!!errors.email} />
          {errors.email && <span className="mt-1 block text-xs text-danger">{t('auth.emailInvalid')}</span>}
        </label>
        <label className="block text-sm font-medium">
          {t('auth.password')}
          <input type="password" autoComplete="current-password" className="input mt-1.5" {...register('password')} />
        </label>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <button className="btn-primary w-full" disabled={isSubmitting}>{t('auth.login')}</button>
      </form>
      <p className="mt-5 text-sm text-muted">
        {t('auth.noAccount')} <Link className="font-semibold text-brand" to="/register">{t('nav.register')}</Link>
      </p>
    </Shell>
  );
}

export function RegisterPage() {
  const { t } = useTranslation();
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = handleSubmit(async v => {
    setError('');
    try {
      await api('/auth/register', { method: 'POST', json: v });
      setDone(true);
    } catch (e) {
      setError((e as Error).message);
    }
  });

  if (done) {
    return (
      <Shell title={t('auth.registerBtn')}>
        <p className="text-sm">{t('auth.registered')}</p>
        <Link to="/login" className="btn-primary mt-5 w-full">{t('auth.login')}</Link>
      </Shell>
    );
  }

  return (
    <Shell title={t('nav.register')}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <label className="block text-sm font-medium">
          {t('auth.fullName')}
          <input className="input mt-1.5" autoComplete="name" {...register('fullName')} />
          {errors.fullName && <span className="mt-1 block text-xs text-danger">{t('auth.nameMin')}</span>}
        </label>
        <label className="block text-sm font-medium">
          {t('auth.email')}
          <input type="email" className="input mt-1.5" autoComplete="email" {...register('email')} />
          {errors.email && <span className="mt-1 block text-xs text-danger">{t('auth.emailInvalid')}</span>}
        </label>
        <label className="block text-sm font-medium">
          {t('auth.password')}
          <input type="password" className="input mt-1.5" autoComplete="new-password" {...register('password')} />
          {errors.password && <span className="mt-1 block text-xs text-danger">{t('auth.passwordMin')}</span>}
        </label>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <button className="btn-primary w-full" disabled={isSubmitting}>{t('auth.registerBtn')}</button>
      </form>
      <p className="mt-5 text-sm text-muted">
        {t('auth.haveAccount')} <Link className="font-semibold text-brand" to="/login">{t('auth.login')}</Link>
      </p>
    </Shell>
  );
}
