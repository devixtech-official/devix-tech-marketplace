'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Star, Heart, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { money, discountPct, categoryName } from '@/lib/data';

const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}

export function Stars({ rating, className = 'size-4' }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} ${i < Math.round(rating) ? 'fill-current' : 'text-slate-300'}`} aria-hidden="true" />
      ))}
    </span>
  );
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]); // {slug,name,price,image,qty,variant}
  const [wishlist, setWishlist] = useState([]); // slugs
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => { setCart(load('devix-cart', [])); setWishlist(load('devix-wishlist', [])); }, []);
  useEffect(() => { try { localStorage.setItem('devix-cart', JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { try { localStorage.setItem('devix-wishlist', JSON.stringify(wishlist)); } catch {} }, [wishlist]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart = useCallback((product, qty = 1, variant = '') => {
    setCart((prev) => {
      const key = product.slug + '|' + variant;
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { key, slug: product.slug, name: product.name, price: product.price, image: product.image, qty, variant }];
    });
    showToast(`Added to cart — ${product.name}`);
  }, [showToast]);

  const updateQty = useCallback((key, qty) => {
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))));
  }, []);
  const removeFromCart = useCallback((key) => setCart((prev) => prev.filter((i) => i.key !== key)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const has = prev.includes(product.slug);
      showToast(has ? `Removed from wishlist — ${product.name}` : `Saved to wishlist — ${product.name}`);
      return has ? prev.filter((s) => s !== product.slug) : [...prev, product.slug];
    });
  }, [showToast]);

  const value = useMemo(() => ({
    cart, wishlist, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist,
    cartCount: cart.reduce((n, i) => n + i.qty, 0),
    subtotal: cart.reduce((n, i) => n + i.qty * i.price, 0),
    setQuickView, showToast,
  }), [cart, wishlist, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, showToast]);

  return (
    <StoreCtx.Provider value={value}>
      {children}

      {quickView && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-navy-dark/70 p-4" role="dialog" aria-modal="true"
          aria-label={`Quick view: ${quickView.name}`} onClick={() => setQuickView(null)}>
          <div className="animate-fade-up grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-square">
              <Image src={quickView.image} alt={quickView.name} fill sizes="384px" className="object-cover" />
              {discountPct(quickView) > 0 && (
                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">-{discountPct(quickView)}%</span>
              )}
            </div>
            <div className="relative p-7">
              <button type="button" onClick={() => setQuickView(null)} aria-label="Close quick view"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-mist text-navy-dark hover:bg-slate-200">
                <X className="size-5" />
              </button>
              <p className="text-xs font-semibold uppercase tracking-wider text-navy">{categoryName(quickView.category)} · {quickView.brand}</p>
              <h2 className="mt-2 pr-8 text-xl font-bold leading-snug text-navy-dark">{quickView.name}</h2>
              <p className="mt-2 flex items-center gap-2 text-sm"><Stars rating={quickView.rating} /> {quickView.rating} ({quickView.reviews.toLocaleString()} reviews)</p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-navy">{money(quickView.price)}</span>
                {quickView.oldPrice && <span className="text-lg text-slate-400 line-through">{money(quickView.oldPrice)}</span>}
              </p>
              <p className="mt-3 leading-7">{quickView.blurb}</p>
              <div className="mt-6 flex gap-2">
                <button type="button" onClick={() => { addToCart(quickView); setQuickView(null); }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 font-semibold text-white transition hover:bg-navy-dark">
                  <ShoppingCart className="size-5" aria-hidden="true" /> Add to Cart
                </button>
                <button type="button" onClick={() => toggleWishlist(quickView)} aria-label="Toggle wishlist"
                  className={`grid size-12 place-items-center rounded-full ring-1 transition ${wishlist.includes(quickView.slug) ? 'bg-red-50 text-red-600 ring-red-200' : 'text-navy ring-slate-200 hover:bg-mist'}`}>
                  <Heart className={`size-5 ${wishlist.includes(quickView.slug) ? 'fill-current' : ''}`} />
                </button>
              </div>
              <Link href={`/product/${quickView.slug}/`} onClick={() => setQuickView(null)}
                className="mt-4 inline-block font-semibold text-navy underline underline-offset-4">View full details</Link>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="animate-toast fixed bottom-5 left-1/2 z-[90] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl bg-navy-dark px-5 py-3.5 text-white shadow-2xl" role="status">
          <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
          <span className="text-sm font-medium">{toast}</span>
          <Link href="/cart/" className="ml-auto shrink-0 text-sm font-bold underline underline-offset-4">View cart</Link>
        </div>
      )}
    </StoreCtx.Provider>
  );
}
