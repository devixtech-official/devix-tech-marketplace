'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Minus, Plus, Truck, RotateCcw, ShieldCheck, Check } from 'lucide-react';
import { money, discountPct, categoryName } from '@/lib/data';
import { useStore, Stars } from './store';

export default function ProductDetailClient({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [imageIdx, setImageIdx] = useState(0);
  const [color, setColor] = useState(product.colors?.[0] || '');
  const [size, setSize] = useState(product.sizes?.[Math.min(1, product.sizes.length - 1)] || '');
  const [qty, setQty] = useState(1);
  const wished = wishlist.includes(product.slug);
  const pct = discountPct(product);

  // Gallery: main image plus zoomed crops of the same photo (sample catalog).
  const gallery = [product.image, product.image, product.image];
  const variant = [color, size].filter(Boolean).join(' / ');

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-mist">
          <Image src={gallery[imageIdx]} alt={product.name} fill priority sizes="(min-width:1024px) 50vw, 100vw"
            className={`object-cover transition duration-500 ${imageIdx === 1 ? 'scale-125' : imageIdx === 2 ? 'scale-150 object-top' : ''}`} />
          {pct > 0 && <span className="absolute left-5 top-5 rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-white">Save {pct}%</span>}
        </div>
        <div className="mt-4 flex gap-3" role="group" aria-label="Product images">
          {gallery.map((src, i) => (
            <button key={i} type="button" onClick={() => setImageIdx(i)} aria-pressed={imageIdx === i}
              aria-label={`View image ${i + 1}`}
              className={`relative size-20 overflow-hidden rounded-2xl bg-mist ring-2 transition ${imageIdx === i ? 'ring-navy' : 'ring-transparent hover:ring-slate-300'}`}>
              <Image src={src} alt="" fill sizes="80px" className={`object-cover ${i === 1 ? 'scale-125' : i === 2 ? 'scale-150 object-top' : ''}`} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-navy">
          <Link href={`/categories/${product.category}/`} className="hover:underline">{categoryName(product.category)}</Link>
          <span className="text-slate-400"> · {product.brand}</span>
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-navy-dark sm:text-4xl">{product.name}</h1>
        <p className="mt-3 flex flex-wrap items-center gap-2">
          <Stars rating={product.rating} className="size-5" />
          <strong className="text-navy-dark">{product.rating}</strong>
          <a href="#reviews" className="text-navy underline underline-offset-4">{product.reviews.toLocaleString()} reviews</a>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <Check className="size-3.5" aria-hidden="true" /> In stock
          </span>
        </p>

        <p className="mt-5 flex flex-wrap items-baseline gap-3">
          <span className="text-4xl font-bold text-navy">{money(product.price)}</span>
          {product.oldPrice && <span className="text-xl text-slate-400 line-through">{money(product.oldPrice)}</span>}
          {pct > 0 && <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-600">You save {money(product.oldPrice - product.price)}</span>}
        </p>
        <p className="mt-4 text-lg leading-8">{product.blurb}</p>

        {product.colors?.length > 0 && (
          <div className="mt-7">
            <h2 className="font-bold text-navy-dark">Colour: <span className="font-medium text-slate-600">{color}</span></h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button key={c} type="button" onClick={() => setColor(c)} aria-pressed={color === c}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold ring-1 transition ${color === c ? 'bg-navy text-white ring-navy' : 'bg-white text-navy-dark ring-slate-200 hover:ring-navy/50'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {product.sizes?.length > 0 && (
          <div className="mt-6">
            <h2 className="font-bold text-navy-dark">Size: <span className="font-medium text-slate-600">{size}</span></h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={size === s}
                  className={`min-w-12 rounded-full px-4 py-2.5 text-sm font-semibold ring-1 transition ${size === s ? 'bg-navy text-white ring-navy' : 'bg-white text-navy-dark ring-slate-200 hover:ring-navy/50'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-stretch gap-3">
          <div className="flex items-center rounded-full ring-1 ring-slate-200">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"
              className="grid size-12 place-items-center rounded-full text-navy hover:bg-mist"><Minus className="size-5" /></button>
            <span className="w-8 text-center font-bold tabular-nums text-navy-dark" aria-live="polite" aria-label={`Quantity ${qty}`}>{qty}</span>
            <button type="button" onClick={() => setQty(Math.min(99, qty + 1))} aria-label="Increase quantity"
              className="grid size-12 place-items-center rounded-full text-navy hover:bg-mist"><Plus className="size-5" /></button>
          </div>
          <button type="button" onClick={() => addToCart(product, qty, variant)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition hover:bg-navy-dark sm:flex-none sm:px-10">
            <ShoppingCart className="size-5" aria-hidden="true" /> Add to Cart
          </button>
          <button type="button" onClick={() => toggleWishlist(product)} aria-pressed={wished}
            aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist`}
            className={`grid size-12 place-items-center rounded-full ring-1 transition ${wished ? 'bg-red-50 text-red-600 ring-red-200' : 'text-navy ring-slate-200 hover:bg-mist'}`}>
            <Heart className={`size-5 ${wished ? 'fill-current' : ''}`} />
          </button>
        </div>

        <ul className="mt-8 space-y-3 rounded-3xl bg-mist p-6">
          <li className="flex gap-3"><Truck className="size-5 shrink-0 text-navy" aria-hidden="true" /><span><strong className="text-navy-dark">Free shipping</strong> on orders over $75 · delivery in 2–5 business days</span></li>
          <li className="flex gap-3"><RotateCcw className="size-5 shrink-0 text-navy" aria-hidden="true" /><span><strong className="text-navy-dark">30-day returns</strong> — unused items, full refund, prepaid label</span></li>
          <li className="flex gap-3"><ShieldCheck className="size-5 shrink-0 text-navy" aria-hidden="true" /><span><strong className="text-navy-dark">Warranty included</strong> — minimum 12 months on electronics</span></li>
        </ul>
      </div>
    </div>
  );
}
