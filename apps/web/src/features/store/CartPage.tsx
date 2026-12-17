import { zodResolver } from '@hookform/resolvers/zod';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { money } from '../../shared/i18n';
import { PRODUCTS, productName } from '../../shared/mock/products';
import { EmptyState } from '../../shared/ui/controls';
import { useCart } from './cart-store';

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[0-9+\s-]{8,15}$/),
  address: z.string().min(6),
  payment: z.enum(['khqr', 'transfer', 'cod']),
});
type Form = z.infer<typeof schema>;

export function CartPage() {
  const { t, i18n } = useTranslation();
  const { lines, setQty, clear } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { payment: 'khqr' },
  });
  const items = Object.entries(lines)
    .map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === id)!, qty }))
    .filter(i => i.p);
  const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0);
  const tax = subtotal * 0.1;
  const fmt = (v: number) => money(v, i18n.language);

  if (done) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center sm:p-10">
        <p className="text-xl font-bold">✓ {t('cart.placeOrder')}</p>
        <p className="mt-2 text-sm text-muted">{t('cart.backendNote')}</p>
        <Link to="/track" className="btn-primary mt-5">{t('nav.track')}</Link>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <EmptyState text={t('cart.empty')} />
        <Link to="/shop" className="btn-primary mt-2">{t('nav.shop')}</Link>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem] xl:grid-cols-[1fr_25rem] xl:gap-8">
      <div>
        <ol className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1 text-sm font-medium">
          {[t('cart.step1'), t('cart.step2'), t('cart.step3')].map((s, i) => (
            <li
              key={s}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 ${
                step === i + 1 ? 'bg-brand text-brand-ink' : 'card bg-surface text-muted'
              }`}
            >
              {i + 1}. {s}
            </li>
          ))}
        </ol>

        {step === 1 && (
          <div className="card divide-y divide-line">
            {items.map(({ p, qty }) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:flex-nowrap">
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{productName(p, i18n.language)}</div>
                  <div className="text-sm font-semibold text-amber">{fmt(p.price)}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    className="btn-ghost h-9 min-h-0 w-9 p-0"
                    aria-label="−"
                    onClick={() => setQty(p.id, qty - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-7 text-center text-sm font-semibold">{qty}</span>
                  <button
                    className="btn-ghost h-9 min-h-0 w-9 p-0"
                    aria-label="+"
                    onClick={() => setQty(p.id, qty + 1)}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg text-danger hover:bg-bg"
                    aria-label="Remove"
                    onClick={() => setQty(p.id, 0)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {step > 1 && (
          <form
            id="checkout"
            onSubmit={handleSubmit(() => {
              clear();
              setDone(true);
            })}
            className="card space-y-4 p-5 sm:p-6"
          >
            {step === 2 && (
              <>
                {(['name', 'phone', 'address'] as const).map(f => (
                  <label key={f} className="block text-sm font-medium">
                    {t(`cart.${f}`)}
                    <input className="input mt-1.5" {...register(f)} aria-invalid={!!errors[f]} />
                    {errors[f] && <span className="mt-1 block text-xs text-danger">{t(`cart.${f}`)} ✕</span>}
                  </label>
                ))}
              </>
            )}

            {step === 3 && (
              <fieldset className="space-y-3 text-sm">
                {([['khqr', 'payKhqr'], ['transfer', 'payTransfer'], ['cod', 'payCod']] as const).map(([v, k]) => (
                  <label key={v} className="flex cursor-pointer items-center gap-3 rounded-lg border border-line p-3 hover:bg-bg">
                    <input type="radio" value={v} {...register('payment')} />
                    <span>{t(`cart.${k}`)}</span>
                  </label>
                ))}
                <p className="pt-2 text-xs text-muted">{t('cart.backendNote')}</p>
              </fieldset>
            )}
          </form>
        )}
      </div>

      <aside className="card space-y-3 p-5 text-sm lg:sticky lg:top-24">
        <div className="flex justify-between">
          <span className="text-muted">{t('cart.subtotal')}</span>
          <span>{fmt(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">{t('cart.tax')}</span>
          <span>{fmt(tax)}</span>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
          <span>{t('cart.total')}</span>
          <span>{fmt(subtotal + tax)}</span>
        </div>
        {step === 1 && (
          <button className="btn-primary w-full" onClick={() => setStep(2)}>
            {t('cart.checkout')}
          </button>
        )}
        {step === 2 && (
          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <button
              className="btn-primary w-full"
              onClick={async () => {
                const ok = await new Promise<boolean>(r => handleSubmit(() => r(true), () => r(false))());
                if (ok) setStep(3);
              }}
            >
              {t('cart.step3')}
            </button>
            <button type="button" className="btn-ghost w-full" onClick={() => setStep(1)}>
              {t('cart.step1')}
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <button className="btn-primary w-full" type="submit" form="checkout">
              {t('cart.placeOrder')}
            </button>
            <button type="button" className="btn-ghost w-full" onClick={() => setStep(2)}>
              {t('cart.step2')}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
