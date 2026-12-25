'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, Banknote, CheckCircle2, ShoppingCart, Lock } from 'lucide-react';
import { money } from '@/lib/data';
import { useStore } from './store';
import { shippingFor } from './CartClient';

const initial = { name: '', email: '', phone: '', address: '', city: '', postcode: '', country: '', payment: 'card', notes: '' };

export default function CheckoutClient() {
  const { cart, subtotal, clearCart } = useStore();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(null);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  const set = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: undefined }); };

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!/^[+()\d\s-]{7,20}$/.test(form.phone)) e.phone = 'Please enter a valid phone number.';
    if (form.address.trim().length < 6) e.address = 'Please enter your street address.';
    if (form.city.trim().length < 2) e.city = 'Please enter your city.';
    if (form.postcode.trim().length < 3) e.postcode = 'Please enter your postcode / ZIP.';
    if (form.country.trim().length < 2) e.country = 'Please enter your country.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function placeOrder(ev) {
    ev.preventDefault();
    if (!validate()) return;
    const orderNo = 'DT-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    setPlaced({ orderNo, total, email: form.email, items: cart.reduce((n, i) => n + i.qty, 0) });
    clearCart();
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl rounded-[2rem] bg-mist px-6 py-16 text-center" role="status">
        <CheckCircle2 className="mx-auto size-16 text-emerald-600" aria-hidden="true" />
        <h2 className="mt-5 text-3xl font-bold text-navy-dark">Order placed — thank you!</h2>
        <p className="mx-auto mt-3 max-w-md leading-8">
          Demo order <strong className="text-navy-dark">{placed.orderNo}</strong> for {placed.items} item(s), total{' '}
          <strong className="text-navy-dark">{money(placed.total)}</strong>. A confirmation would be sent to {placed.email} in a live store.
        </p>
        <p className="mx-auto mt-3 max-w-md rounded-2xl bg-white px-5 py-3 text-sm">
          This is a demo checkout — no real payment was taken and no parcel will be shipped.
        </p>
        <Link href="/shop/" className="mt-8 inline-block rounded-full bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-dark">Continue shopping</Link>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="rounded-[2rem] bg-mist px-6 py-20 text-center">
        <ShoppingCart className="mx-auto size-14 text-navy" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-bold text-navy-dark">There&apos;s nothing to check out yet</h2>
        <p className="mx-auto mt-2 max-w-md leading-7">Add some products to your cart first, then come back here.</p>
        <Link href="/shop/" className="mt-7 inline-block rounded-full bg-navy px-7 py-3.5 font-semibold text-white hover:bg-navy-dark">Browse products</Link>
      </div>
    );
  }

  const inputCls = (err) => `w-full rounded-2xl border bg-white px-4 py-3.5 outline-none transition focus:ring-4 ${err ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : 'border-slate-200 focus:border-navy focus:ring-navy/10'}`;
  const field = (key, label, props = {}) => (
    <div>
      <label htmlFor={`co-${key}`} className="mb-2 block font-semibold text-navy-dark">{label}</label>
      <input id={`co-${key}`} value={form[key]} onChange={set(key)} className={inputCls(errors[key])} aria-invalid={!!errors[key]} {...props} />
      {errors[key] && <p className="mt-1.5 text-sm text-red-600">{errors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={placeOrder} noValidate className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div className="space-y-8">
        <fieldset className="rounded-3xl border border-slate-200/80 p-7">
          <legend className="px-2 text-lg font-bold text-navy-dark">Customer Details</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            {field('name', 'Full name *', { autoComplete: 'name', placeholder: 'Your full name' })}
            {field('email', 'Email *', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
            {field('phone', 'Phone *', { type: 'tel', autoComplete: 'tel', placeholder: '+00 000 0000000' })}
          </div>
        </fieldset>

        <fieldset className="rounded-3xl border border-slate-200/80 p-7">
          <legend className="px-2 text-lg font-bold text-navy-dark">Shipping Address</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">{field('address', 'Street address *', { autoComplete: 'street-address', placeholder: 'House / street / area' })}</div>
            {field('city', 'City *', { autoComplete: 'address-level2', placeholder: 'City' })}
            {field('postcode', 'Postcode / ZIP *', { autoComplete: 'postal-code', placeholder: 'Postcode' })}
            {field('country', 'Country *', { autoComplete: 'country-name', placeholder: 'Country' })}
            <div>
              <label htmlFor="co-notes" className="mb-2 block font-semibold text-navy-dark">Order notes (optional)</label>
              <input id="co-notes" value={form.notes} onChange={set('notes')} placeholder="Delivery instructions…" className={inputCls()} />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-3xl border border-slate-200/80 p-7">
          <legend className="px-2 text-lg font-bold text-navy-dark">Payment Method</legend>
          <p className="mb-5 flex items-start gap-2.5 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Demo checkout: no real payment is processed and no card details are collected. Connect Stripe, PayPal or a local gateway before taking live orders.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { value: 'card', Icon: CreditCard, title: 'Card (demo)', text: 'Simulated card payment' },
              { value: 'cod', Icon: Banknote, title: 'Cash on Delivery', text: 'Pay when your order arrives' },
            ].map(({ value, Icon, title, text }) => (
              <label key={value} className={`flex cursor-pointer items-start gap-3 rounded-2xl p-5 ring-1 transition ${form.payment === value ? 'bg-mist ring-navy' : 'ring-slate-200 hover:ring-navy/40'}`}>
                <input type="radio" name="payment" value={value} checked={form.payment === value} onChange={set('payment')} className="mt-1 size-4 accent-[#103f5c]" />
                <span>
                  <span className="flex items-center gap-2 font-bold text-navy-dark"><Icon className="size-5 text-navy" aria-hidden="true" /> {title}</span>
                  <span className="mt-1 block text-sm">{text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="rounded-3xl bg-mist p-7 lg:sticky lg:top-44">
        <h2 className="text-xl font-bold text-navy-dark">Order Summary</h2>
        <ul className="mt-5 space-y-4">
          {cart.map((item) => (
            <li key={item.key} className="flex items-center gap-3">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                <span className="absolute -right-0 -top-0 grid min-w-5 place-items-center rounded-full bg-navy px-1 text-[11px] font-bold leading-5 text-white">{item.qty}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-sm font-semibold leading-snug text-navy-dark">{item.name}</span>
                {item.variant && <span className="block text-xs text-slate-500">{item.variant}</span>}
              </span>
              <span className="font-semibold text-navy-dark">{money(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-semibold text-navy-dark">{money(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="font-semibold text-navy-dark">{shipping === 0 ? <span className="text-emerald-600">FREE</span> : money(shipping)}</dd></div>
          <div className="flex justify-between border-t border-slate-200 pt-4 text-lg">
            <dt className="font-bold text-navy-dark">Total</dt><dd className="font-bold text-navy">{money(total)}</dd>
          </div>
        </dl>
        <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-4 font-semibold text-white transition hover:bg-navy-dark">
          <Lock className="size-5" aria-hidden="true" /> Place Demo Order — {money(total)}
        </button>
        <Link href="/cart/" className="mt-4 block text-center font-semibold text-navy underline underline-offset-4">Back to cart</Link>
      </div>
    </form>
  );
}
