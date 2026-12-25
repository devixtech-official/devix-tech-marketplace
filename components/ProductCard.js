'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye, ShoppingCart } from 'lucide-react';
import { money, discountPct, categoryName } from '@/lib/data';
import { useStore, Stars } from './store';

export default function ProductCard({ product, layout = 'grid' }) {
  const { addToCart, toggleWishlist, wishlist, setQuickView } = useStore();
  const wished = wishlist.includes(product.slug);
  const pct = discountPct(product);

  if (layout === 'list') {
    return (
      <article className="group flex gap-5 rounded-3xl border border-slate-200/80 bg-white p-4 transition hover:shadow-[0_20px_45px_-25px_rgba(10,48,72,.45)] sm:p-5">
        <Link href={`/product/${product.slug}/`} className="relative aspect-square w-32 shrink-0 overflow-hidden rounded-2xl bg-mist sm:w-44">
          <Image src={product.image} alt={product.name} fill sizes="176px" className="object-cover transition duration-500 group-hover:scale-105" />
          {pct > 0 && <span className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-white">-{pct}%</span>}
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{categoryName(product.category)} · {product.brand}</p>
          <Link href={`/product/${product.slug}/`} className="mt-1 font-bold leading-snug text-navy-dark hover:text-navy">{product.name}</Link>
          <p className="mt-1.5 flex items-center gap-2 text-sm"><Stars rating={product.rating} /> {product.rating} ({product.reviews.toLocaleString()})</p>
          <p className="mt-2 hidden leading-6 sm:line-clamp-2">{product.blurb}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
            <p className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-navy">{money(product.price)}</span>
              {product.oldPrice && <span className="text-slate-400 line-through">{money(product.oldPrice)}</span>}
            </p>
            <div className="ml-auto flex gap-2">
              <button type="button" onClick={() => setQuickView(product)} aria-label={`Quick view ${product.name}`}
                className="grid size-10 place-items-center rounded-full bg-mist text-navy transition hover:bg-slate-200"><Eye className="size-5" /></button>
              <button type="button" onClick={() => toggleWishlist(product)} aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist: ${product.name}`} aria-pressed={wished}
                className={`grid size-10 place-items-center rounded-full transition ${wished ? 'bg-red-50 text-red-600' : 'bg-mist text-navy hover:bg-slate-200'}`}>
                <Heart className={`size-5 ${wished ? 'fill-current' : ''}`} />
              </button>
              <button type="button" onClick={() => addToCart(product)}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-dark">
                <ShoppingCart className="size-4" aria-hidden="true" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(10,48,72,.5)]">
      <div className="relative aspect-square overflow-hidden bg-mist">
        <Link href={`/product/${product.slug}/`} aria-label={product.name}>
          <Image src={product.image} alt={product.name} fill sizes="(min-width:1280px) 20vw, (min-width:768px) 33vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        {pct > 0 && <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-white">-{pct}%</span>}
        {product.tags.includes('new') && <span className="absolute bottom-3 left-3 rounded-full bg-navy px-2.5 py-1 text-xs font-bold text-white">NEW</span>}
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 transition lg:translate-x-1 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
          <button type="button" onClick={() => toggleWishlist(product)} aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist: ${product.name}`} aria-pressed={wished}
            className={`grid size-9 place-items-center rounded-full shadow transition ${wished ? 'bg-red-50 text-red-600' : 'bg-white text-navy hover:bg-mist'}`}>
            <Heart className={`size-4.5 size-[18px] ${wished ? 'fill-current' : ''}`} />
          </button>
          <button type="button" onClick={() => setQuickView(product)} aria-label={`Quick view ${product.name}`}
            className="grid size-9 place-items-center rounded-full bg-white text-navy shadow transition hover:bg-mist">
            <Eye className="size-[18px]" />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{categoryName(product.category)}</p>
        <Link href={`/product/${product.slug}/`} className="mt-1 line-clamp-2 font-semibold leading-snug text-navy-dark hover:text-navy">{product.name}</Link>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm"><Stars rating={product.rating} className="size-3.5" /> {product.rating} <span className="text-slate-400">({product.reviews.toLocaleString()})</span></p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-bold text-navy">{money(product.price)}</span>
          {product.oldPrice && <span className="text-sm text-slate-400 line-through">{money(product.oldPrice)}</span>}
        </p>
        <button type="button" onClick={() => addToCart(product)}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-dark">
          <ShoppingCart className="size-4" aria-hidden="true" /> Add to Cart
        </button>
      </div>
    </article>
  );
}

export function ProductGrid({ items, layout = 'grid' }) {
  if (!items.length) return <p className="py-10 text-center text-lg">No products found.</p>;
  return (
    <div className={layout === 'list' ? 'space-y-4' : 'grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4'}>
      {items.map((p) => <ProductCard key={p.slug} product={p} layout={layout} />)}
    </div>
  );
}
