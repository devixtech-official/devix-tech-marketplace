'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, Truck } from 'lucide-react';
import { money } from '@/lib/data';
import { useStore } from './store';

export const shippingFor = (subtotal) => (subtotal === 0 || subtotal >= 75 ? 0 : 6.95);

export function OrderSummary({ showCheckoutButton = true }) {
  const { subtotal, cartCount } = useStore();
  const shipping = shippingFor(subtotal);
  return (
    <div className="rounded-3xl bg-mist p-7">
      <h2 className="text-xl font-bold text-navy-dark">Order Summary</h2>
      <dl className="mt-5 space-y-3">
        <div className="flex justify-between"><dt>Subtotal ({cartCount} items)</dt><dd className="font-semibold text-navy-dark">{money(subtotal)}</dd></div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd className="font-semibold text-navy-dark">{shipping === 0 ? <span className="text-emerald-600">FREE</span> : money(shipping)}</dd>
        </div>
        {shipping > 0 && (
          <p className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm">
            <Truck className="size-4 shrink-0 text-navy" aria-hidden="true" />
            Add {money(75 - subtotal)} more for free shipping
          </p>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-4 text-lg">
          <dt className="font-bold text-navy-dark">Total</dt>
          <dd className="font-bold text-navy">{money(subtotal + shipping)}</dd>
        </div>
      </dl>
      {showCheckoutButton && (
        <Link href="/checkout/" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition hover:bg-navy-dark">
          Proceed to Checkout <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      )}
      <p className="mt-4 text-center text-sm text-slate-500">Demo checkout — no real payment is processed.</p>
    </div>
  );
}

export default function CartClient() {
  const { cart, updateQty, removeFromCart } = useStore();

  if (!cart.length) {
    return (
      <div className="rounded-[2rem] bg-mist px-6 py-20 text-center">
        <ShoppingCart className="mx-auto size-14 text-navy" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-bold text-navy-dark">Your cart is empty</h2>
        <p className="mx-auto mt-2 max-w-md leading-7">Browse trending products and today&apos;s hot deals — free shipping kicks in at $75.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/shop/" className="rounded-full bg-navy px-7 py-3.5 font-semibold text-white hover:bg-navy-dark">Start shopping</Link>
          <Link href="/deals/" className="rounded-full bg-white px-7 py-3.5 font-semibold text-navy ring-1 ring-slate-200">View deals</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-slate-100 rounded-3xl border border-slate-200/80">
        {cart.map((item) => (
          <li key={item.key} className="flex gap-4 p-5 sm:gap-5 sm:p-6">
            <Link href={`/product/${item.slug}/`} className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl bg-mist sm:w-28">
              <Image src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <Link href={`/product/${item.slug}/`} className="font-bold leading-snug text-navy-dark hover:text-navy">{item.name}</Link>
              {item.variant && <p className="mt-1 text-sm text-slate-500">{item.variant}</p>}
              <p className="mt-1 text-sm">{money(item.price)} each</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                <div className="flex items-center rounded-full ring-1 ring-slate-200">
                  <button type="button" onClick={() => updateQty(item.key, item.qty - 1)} aria-label={`Decrease quantity of ${item.name}`}
                    className="grid size-10 place-items-center rounded-full text-navy hover:bg-mist"><Minus className="size-4" /></button>
                  <span className="w-7 text-center font-bold tabular-nums text-navy-dark">{item.qty}</span>
                  <button type="button" onClick={() => updateQty(item.key, item.qty + 1)} aria-label={`Increase quantity of ${item.name}`}
                    className="grid size-10 place-items-center rounded-full text-navy hover:bg-mist"><Plus className="size-4" /></button>
                </div>
                <button type="button" onClick={() => removeFromCart(item.key)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline">
                  <Trash2 className="size-4" aria-hidden="true" /> Remove
                </button>
                <span className="ml-auto text-lg font-bold text-navy">{money(item.price * item.qty)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="lg:sticky lg:top-44">
        <OrderSummary />
        <Link href="/shop/" className="mt-4 block text-center font-semibold text-navy underline underline-offset-4">Continue shopping</Link>
      </div>
    </div>
  );
}
