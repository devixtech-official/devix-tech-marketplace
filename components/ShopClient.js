'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { categories, brands, products as allProducts, money } from '@/lib/data';
import { ProductGrid } from './ProductCard';
import { Stars } from './store';

const PAGE = 12;

export default function ShopClient({ initialCategory = 'all', initialQuery = '', dealsOnly = false }) {
  const [category, setCategory] = useState(initialCategory);
  const [query] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState('featured');
  const [layout, setLayout] = useState('grid');
  const [visible, setVisible] = useState(PAGE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let items = allProducts.filter((p) =>
      (!dealsOnly || p.oldPrice) &&
      (category === 'all' || p.category === category) &&
      p.price <= maxPrice &&
      (!selectedBrands.length || selectedBrands.includes(p.brand)) &&
      p.rating >= minRating &&
      (!query || (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(query.toLowerCase())));
    const by = {
      'price-low': (a, b) => a.price - b.price,
      'price-high': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
      reviews: (a, b) => b.reviews - a.reviews,
      discount: (a, b) => (1 - b.price / (b.oldPrice || b.price)) - (1 - a.price / (a.oldPrice || a.price)),
    }[sort];
    if (by) items = [...items].sort(by);
    return items;
  }, [category, maxPrice, selectedBrands, minRating, sort, query, dealsOnly]);

  const reset = () => { setCategory(initialCategory); setMaxPrice(2000); setSelectedBrands([]); setMinRating(0); setVisible(PAGE); };
  const toggleBrand = (b) => setSelectedBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));

  const filterPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold text-navy-dark">Categories</h3>
        <ul className="mt-3 space-y-1.5">
          {[{ slug: 'all', name: 'All Products' }, ...categories].map((c) => (
            <li key={c.slug}>
              <button type="button" onClick={() => { setCategory(c.slug); setVisible(PAGE); }} aria-pressed={category === c.slug}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${category === c.slug ? 'bg-navy text-white' : 'hover:bg-mist text-slate-700'}`}>
                {c.name}
                <span className={`text-xs ${category === c.slug ? 'text-white/70' : 'text-slate-400'}`}>
                  {c.slug === 'all' ? allProducts.length : allProducts.filter((p) => p.category === c.slug).length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-navy-dark">Max price</h3>
        <input type="range" min={25} max={2000} step={25} value={maxPrice} aria-label="Maximum price"
          onChange={(e) => { setMaxPrice(Number(e.target.value)); setVisible(PAGE); }}
          className="mt-4 w-full accent-[#103f5c]" />
        <p className="mt-2 text-sm">Up to <strong className="text-navy">{money(maxPrice)}</strong></p>
      </div>

      <div>
        <h3 className="font-bold text-navy-dark">Brands</h3>
        <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
          {brands.map((b) => (
            <li key={b}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)}
                  className="size-4 rounded accent-[#103f5c]" />
                {b}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-navy-dark">Rating</h3>
        <div className="mt-3 space-y-2">
          {[0, 4.5, 4.7, 4.8].map((r) => (
            <button key={r} type="button" onClick={() => setMinRating(r)} aria-pressed={minRating === r}
              className={`flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${minRating === r ? 'bg-navy text-white' : 'hover:bg-mist text-slate-700'}`}>
              {r === 0 ? 'All ratings' : <><Stars rating={r} className="size-3.5" /> {r} & up</>}
            </button>
          ))}
        </div>
      </div>

      <button type="button" onClick={reset} className="w-full rounded-full bg-mist px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-200/70">
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block" aria-label="Product filters">
        <div className="sticky top-44 rounded-3xl border border-slate-200/80 p-6">{filterPanel}</div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm" aria-live="polite">
            Showing <strong className="text-navy-dark">{Math.min(visible, filtered.length)}</strong> of{' '}
            <strong className="text-navy-dark">{filtered.length}</strong> products
            {query && <> for “<strong className="text-navy-dark">{query}</strong>”</>}
          </p>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={() => setFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2.5 text-sm font-semibold text-navy lg:hidden">
              <SlidersHorizontal className="size-4" aria-hidden="true" /> Filters
            </button>
            <label className="sr-only" htmlFor="sort">Sort products</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium outline-none focus:border-navy">
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="discount">Biggest Discount</option>
            </select>
            <div className="hidden overflow-hidden rounded-full ring-1 ring-slate-200 sm:flex" role="group" aria-label="View layout">
              <button type="button" onClick={() => setLayout('grid')} aria-pressed={layout === 'grid'} aria-label="Grid view"
                className={`grid size-10 place-items-center ${layout === 'grid' ? 'bg-navy text-white' : 'bg-white text-navy'}`}>
                <LayoutGrid className="size-5" />
              </button>
              <button type="button" onClick={() => setLayout('list')} aria-pressed={layout === 'list'} aria-label="List view"
                className={`grid size-10 place-items-center ${layout === 'list' ? 'bg-navy text-white' : 'bg-white text-navy'}`}>
                <List className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-7">
          {filtered.length ? (
            <ProductGrid items={filtered.slice(0, visible)} layout={layout} />
          ) : (
            <div className="rounded-3xl bg-mist px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-navy-dark">No products match those filters</h2>
              <p className="mx-auto mt-2 max-w-md leading-7">Try widening the price range or clearing a brand or two.</p>
              <button type="button" onClick={reset} className="mt-6 rounded-full bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-dark">Clear filters</button>
            </div>
          )}
        </div>

        {visible < filtered.length && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setVisible((v) => v + PAGE)}
              className="rounded-full bg-navy px-8 py-3.5 font-semibold text-white transition hover:bg-navy-dark">
              Load more products ({filtered.length - visible} remaining)
            </button>
          </div>
        )}
        <p className="mt-8 text-center text-sm text-slate-400">
          Can&apos;t find something? <Link href="/contact/" className="font-semibold text-navy underline underline-offset-4">Ask our team</Link>
        </p>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-navy-dark/60" onClick={() => setFiltersOpen(false)} />
          <div className="animate-slide-in absolute inset-y-0 right-0 w-[86%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy-dark">Filters</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters"
                className="grid size-10 place-items-center rounded-full bg-mist text-navy-dark"><X className="size-5" /></button>
            </div>
            {filterPanel}
            <button type="button" onClick={() => setFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-navy px-5 py-3.5 font-semibold text-white">
              Show {filtered.length} products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
