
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
      <article className="group flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 transition hover:shadow-lg sm:flex-row sm:gap-5 sm:rounded-3xl sm:p-5">
        <Link
          href={`/product/${product.slug}/`}
          className="relative aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-mist sm:w-36 md:w-44"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 640px) 176px, 50vw"
            className="object-contain p-2 transition duration-500 group-hover:scale-105"
          />
          {pct > 0 && (
            <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-1 text-[10px] font-bold text-white">
              -{pct}%
            </span>
          )}
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
            {categoryName(product.category)} · {product.brand}
          </p>

          <Link
            href={`/product/${product.slug}/`}
            className="mt-1 line-clamp-2 font-bold leading-snug text-navy-dark hover:text-navy"
          >
            {product.name}
          </Link>

          <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-1.5 text-xs sm:text-sm">
            <Stars rating={product.rating} className="size-3 sm:size-3.5" />
            <span>{product.rating}</span>
            <span className="truncate text-slate-400">
              ({product.reviews.toLocaleString()})
            </span>
          </div>

          <p className="mt-2 hidden leading-6 sm:line-clamp-2">
            {product.blurb}
          </p>

          <div className="mt-auto flex min-w-0 flex-wrap items-center gap-2 pt-3">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
              <span className="text-lg font-bold text-navy sm:text-xl">
                {money(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-slate-400 line-through sm:text-sm">
                  {money(product.oldPrice)}
                </span>
              )}
            </div>

            <div className="flex w-full flex-wrap gap-2 sm:ml-auto sm:w-auto">
              <button
                type="button"
                onClick={() => setQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-navy hover:bg-slate-200"
              >
                <Eye className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist: ${product.name}`}
                aria-pressed={wished}
                className={`grid size-9 shrink-0 place-items-center rounded-full ${
                  wished ? 'bg-red-50 text-red-600' : 'bg-mist text-navy'
                }`}
              >
                <Heart className={`size-4 ${wished ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-navy px-3 py-2.5 text-xs font-semibold text-white hover:bg-navy-dark sm:flex-none sm:px-5 sm:text-sm"
              >
                <ShoppingCart className="size-4 shrink-0" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition duration-300 hover:shadow-lg sm:rounded-3xl sm:hover:-translate-y-1 sm:hover:shadow-[0_24px_50px_-25px_rgba(10,48,72,.5)]">
      {/* Product Image */}
      <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-mist">
        <Link
          href={`/product/${product.slug}/`}
          aria-label={product.name}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width:1280px) 20vw, (min-width:768px) 33vw, 50vw"
            className="object-contain p-2 transition duration-500 sm:p-3 sm:group-hover:scale-105"
          />
        </Link>

        {pct > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-1 text-[10px] font-bold text-white sm:left-3 sm:top-3 sm:px-2.5 sm:text-xs">
            -{pct}%
          </span>
        )}

        {product.tags?.includes('new') && (
          <span className="absolute bottom-2 left-2 rounded-full bg-navy px-2 py-1 text-[10px] font-bold text-white sm:bottom-3 sm:left-3 sm:px-2.5 sm:text-xs">
            NEW
          </span>
        )}

        <div className="absolute right-2 top-2 flex flex-col gap-1.5 sm:right-3 sm:top-3 sm:gap-2 lg:translate-x-1 lg:opacity-0 lg:transition lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist: ${product.name}`}
            aria-pressed={wished}
            className={`grid size-8 place-items-center rounded-full shadow sm:size-9 ${
              wished ? 'bg-red-50 text-red-600' : 'bg-white text-navy hover:bg-mist'
            }`}
          >
            <Heart className={`size-4 ${wished ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="grid size-8 place-items-center rounded-full bg-white text-navy shadow hover:bg-mist sm:size-9"
          >
            <Eye className="size-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-4 md:p-5">
        <p className="truncate text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">
          {categoryName(product.category)}
        </p>

        <Link
          href={`/product/${product.slug}/`}
          className="mt-1 line-clamp-2 min-h-[2.5rem] break-words text-xs font-bold leading-5 text-navy-dark hover:text-navy sm:min-h-[3rem] sm:text-base sm:leading-snug"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="mt-1.5 flex min-w-0 items-center gap-1 text-[10px] sm:gap-1.5 sm:text-sm">
          <Stars rating={product.rating} className="size-3 shrink-0 sm:size-3.5" />
          <span className="shrink-0">{product.rating}</span>
          <span className="min-w-0 truncate text-slate-400">
            ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="mt-2 flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="text-sm font-bold text-navy sm:text-lg">
            {money(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-[10px] text-slate-400 line-through sm:text-sm">
              {money(product.oldPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-auto inline-flex w-full min-w-0 items-center justify-center gap-1.5 rounded-full bg-navy px-2 py-2.5 text-[11px] font-semibold text-white transition hover:bg-navy-dark sm:mt-4 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
        >
          <ShoppingCart className="size-3.5 shrink-0 sm:size-4" />
          <span className="truncate">Add to Cart</span>
        </button>
      </div>
    </article>
  );
}

export function ProductGrid({ items, layout = 'grid' }) {
  if (!items.length) {
    return <p className="py-10 text-center text-lg">No products found.</p>;
  }

  return (
    <div
      className={
        layout === 'list'
          ? 'grid min-w-0 grid-cols-1 gap-3 sm:gap-4'
          : 'grid w-full min-w-0 grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4'
      }
    >
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} layout={layout} />
      ))}
    </div>
  );
}
