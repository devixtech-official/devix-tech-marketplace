
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search, Heart, ShoppingCart, User, Menu, X,
  ChevronDown, Truck, RotateCcw, Headset, LayoutGrid,
} from 'lucide-react';
import Logo from './Logo';
import { useStore } from './store';
import { categories } from '@/lib/data';

const nav = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop/' },
  { label: 'Categories', href: '/shop/', mega: true },
  { label: 'Deals', href: '/deals/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export default function Header() {
  const { cartCount, wishlist } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [drawer, setDrawer] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    setDrawer(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer]);

  const submitSearch = (e) => {
    e.preventDefault();
    router.push(
      query.trim()
        ? `/shop/?q=${encodeURIComponent(query.trim())}`
        : '/shop/'
    );
    setDrawer(false);
  };

  const searchBox = (id) => (
    <form onSubmit={submitSearch} role="search" className="relative w-full min-w-0">
      <label htmlFor={id} className="sr-only">
        Search products
      </label>

      <input
        id={id}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="search"
        placeholder="Search headphones, watches, men's fashion…"
        className="w-full min-w-0 rounded-full border border-slate-200 bg-mist py-3 pl-4 pr-12 text-sm outline-none transition focus:border-navy focus:bg-white focus:ring-4 focus:ring-navy/10 sm:pl-5"
      />

      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-navy text-white hover:bg-navy-dark"
      >
        <Search className="size-[18px]" />
      </button>
    </form>
  );

  const iconBtn = (href, label, Icon, count) => (
    <Link
      href={href}
      aria-label={label}
      className="relative grid size-9 shrink-0 place-items-center rounded-full text-navy-dark transition hover:bg-mist sm:size-10 md:size-11"
    >
      <Icon className="size-5 sm:size-6" aria-hidden="true" />

      {count > 0 && (
        <span className="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold leading-4 text-white sm:min-w-5 sm:text-[11px] sm:leading-5">
          {count}
        </span>
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full min-w-0 bg-white shadow-[0_1px_0_#e6edf2]">
      {/* Announcement bar */}
      <div className="bg-navy-dark text-white">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 px-3 py-2 text-[10px] font-medium sm:justify-between sm:px-6 sm:text-xs lg:px-8">
          <p className="inline-flex items-center gap-1.5">
            <Truck className="size-3.5 shrink-0 sm:size-4" />
            Free shipping on orders over $75
          </p>

          <p className="hidden items-center gap-1.5 sm:inline-flex">
            <RotateCcw className="size-4" />
            30-day easy returns
          </p>

          <p className="hidden items-center gap-1.5 md:inline-flex">
            <Headset className="size-4" />
            Support: hello@devixtech.example
          </p>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex w-full max-w-7xl min-w-0 items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        <button
          type="button"
          onClick={() => setDrawer(true)}
          aria-label="Open menu"
          aria-expanded={drawer}
          className="grid size-9 shrink-0 place-items-center rounded-full text-navy-dark hover:bg-mist sm:size-11 lg:hidden"
        >
          <Menu className="size-5 sm:size-6" />
        </button>

        <div className="min-w-0 shrink">
          <Logo />
        </div>

        <div className="hidden min-w-0 flex-1 md:block">
          {searchBox('search-desktop')}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-0 sm:gap-1">
          {iconBtn('/contact/', 'Account', User, 0)}
          {iconBtn('/wishlist/', `Wishlist, ${wishlist.length} items`, Heart, wishlist.length)}
          {iconBtn('/cart/', `Shopping cart, ${cartCount} items`, ShoppingCart, cartCount)}
        </div>
      </div>

      {/* Mobile search */}
      <div className="w-full min-w-0 px-3 pb-3 md:hidden">
        {searchBox('search-mobile')}
      </div>

      {/* Desktop navigation */}
      <nav
        className="relative hidden border-t border-slate-100 lg:block"
        aria-label="Primary"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen(!megaOpen)}
            aria-expanded={megaOpen}
            aria-haspopup="true"
            className="mr-3 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-dark"
          >
            <LayoutGrid className="size-4" />
            All Categories
            <ChevronDown className="size-4" />
          </button>

          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onMouseEnter={() => setMegaOpen(!!item.mega)}
              className={`rounded-full px-4 py-3 text-sm font-semibold transition hover:text-navy ${
                item.label === 'Deals' ? 'text-accent' : 'text-navy-dark'
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/deals/"
            className="ml-auto py-3 text-sm font-semibold text-accent"
          >
            🔥 Today&apos;s Hot Deals — up to 45% off
          </Link>
        </div>

        {megaOpen && (
          <div className="absolute inset-x-0 top-full border-t border-slate-100 bg-white shadow-[0_35px_60px_-30px_rgba(10,48,72,.45)]">
            <div className="mx-auto grid max-w-7xl grid-cols-4 gap-x-8 gap-y-7 px-4 py-8 sm:px-6 lg:px-8">
              {categories.map((c) => (
                <div key={c.slug}>
                  <Link
                    href={`/categories/${c.slug}/`}
                    className="font-bold text-navy-dark hover:text-navy"
                  >
                    {c.name}
                  </Link>

                  <ul className="mt-2.5 space-y-1.5 text-sm">
                    {c.subs.map((s) => (
                      <li key={s}>
                        <Link
                          href={`/categories/${c.slug}/`}
                          className="hover:text-navy hover:underline"
                        >
                          {s}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile drawer */}
      {drawer && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 h-full w-full bg-navy-dark/60"
            onClick={() => setDrawer(false)}
          />

          <div className="animate-slide-in absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex min-w-0 items-center justify-between gap-3">
              <Logo />

              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="Close menu"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-navy-dark"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="mt-7 space-y-1" aria-label="Mobile">
              {nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`block rounded-xl px-4 py-3 font-semibold hover:bg-mist ${
                    item.label === 'Deals' ? 'text-accent' : 'text-navy-dark'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <h2 className="mt-7 px-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Categories
            </h2>

            <div className="mt-2 space-y-1">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}/`}
                  className="block rounded-xl px-4 py-2.5 font-medium text-slate-700 hover:bg-mist"
                >
                  {c.name}
                </Link>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-2 px-1">
              <Link
                href="/wishlist/"
                className="rounded-full bg-mist px-3 py-3 text-center text-sm font-semibold text-navy"
              >
                Wishlist ({wishlist.length})
              </Link>

              <Link
                href="/cart/"
                className="rounded-full bg-navy px-3 py-3 text-center text-sm font-semibold text-white"
              >
                Cart ({cartCount})
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
