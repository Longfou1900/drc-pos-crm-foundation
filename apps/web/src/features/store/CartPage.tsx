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
  name: z.string().min(2), phone: z.string().regex(/^[0-9+\s-]{8,15}$/), address: z.string().min(6),
  payment: z.enum(['khqr', 'transfer', 'cod']),
});
type Form = z.infer<typeof schema>;

export function CartPage() {
  const { t, i18n } = useTranslation();
  const { lines, setQty, clear } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { payment: 'khqr' } });
  const items = Object.entries(lines).map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === id)!, qty })).filter(i => i.p);
  const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0);
  const tax = subtotal * 0.1;
  const fmt = (v: number) => money(v, i18n.language);

  if (done) return <div className="card p-10 text-center"><p className="text-lg font-bold">✓ {t('cart.placeOrder')}</p><p className="mt-2 text-sm text-muted">{t('cart.backendNote')}</p><Link to="/track" className="btn-primary mt-4">{t('nav.track')}</Link></div>;
  if (!items.length) return <div><EmptyState text={t('cart.empty')} /><div className="text-center"><Link to="/shop" className="btn-primary">{t('nav.shop')}</Link></div></div>;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div>
        <ol className="mb-4 flex gap-2 text-sm font-medium">
          {[t('cart.step1'), t('cart.step2'), t('cart.step3')].map((s, i) => (
            <li key={s} className={`rounded-full px-3 py-1 ${step === i + 1 ? 'bg-brand text-brand-ink' : 'bg-surface card text-muted'}`}>{i + 1}. {s}</li>
          ))}
        </ol>
        {step === 1 && (
          <div className="card divide-y divide-line">
            {items.map(({ p, qty }) => (
              <div key={p.id} className="flex items-center gap-3 p-4">
                <div className="flex-1"><div className="font-medium">{productName(p, i18n.language)}</div><div className="text-sm text-amber">{fmt(p.price)}</div></div>
                <button className="btn-ghost p-1.5" aria-label="−" onClick={() => setQty(p.id, qty - 1)}><Minus size={14} /></button>
                <span className="w-6 text-center text-sm">{qty}</span>
                <button className="btn-ghost p-1.5" aria-label="+" onClick={() => setQty(p.id, qty + 1)}><Plus size={14} /></button>
                <button className="p-1.5 text-danger" aria-label="Remove" onClick={() => setQty(p.id, 0)}><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        )}
        {step > 1 && (
          <form id="checkout" onSubmit={handleSubmit(() => { clear(); setDone(true); })} className="card space-y-3 p-4">
            {step === 2 && (<>
              {(['name', 'phone', 'address'] as const).map(f => (
                <label key={f} className="block text-sm font-medium">{t(`cart.${f}`)}
                  <input className="input mt-1" {...register(f)} aria-invalid={!!errors[f]} />
                  {errors[f] && <span className="text-xs text-danger">{t(`cart.${f}`)} ✕</span>}
                </label>
              ))}
            </>)}
            {step === 3 && (
              <fieldset className="space-y-2 text-sm">
                {([['khqr', 'payKhqr'], ['transfer', 'payTransfer'], ['cod', 'payCod']] as const).map(([v, k]) => (
                  <label key={v} className="flex items-center gap-2"><input type="radio" value={v} {...register('payment')} />{t(`cart.${k}`)}</label>
                ))}
                <p className="pt-2 text-xs text-muted">{t('cart.backendNote')}</p>
              </fieldset>
            )}
          </form>
        )}
      </div>
      <aside className="card h-fit space-y-2 p-4 text-sm">
        <div className="flex justify-between"><span className="text-muted">{t('cart.subtotal')}</span>{fmt(subtotal)}</div>
        <div className="flex justify-between"><span className="text-muted">{t('cart.tax')}</span>{fmt(tax)}</div>
        <div className="flex justify-between border-t border-line pt-2 text-base font-bold"><span>{t('cart.total')}</span>{fmt(subtotal + tax)}</div>
        {step === 1 && <button className="btn-primary w-full" onClick={() => setStep(2)}>{t('cart.checkout')}</button>}
        {step === 2 && <button className="btn-primary w-full" onClick={async () => { const ok = await new Promise<boolean>(r => handleSubmit(() => r(true), () => r(false))()); if (ok) setStep(3); }}>{t('cart.step3')}</button>}
        {step === 3 && <button className="btn-primary w-full" type="submit" form="checkout">{t('cart.placeOrder')}</button>}
      </aside>
    </div>
  );
}
