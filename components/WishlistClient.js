'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { products } from '@/lib/data';
import { useStore } from './store';
import { ProductGrid } from './ProductCard';

export default function WishlistClient() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.slug));
  if (!items.length) {
    return (
      <div className="rounded-[2rem] bg-mist px-6 py-20 text-center">
        <Heart className="mx-auto size-14 text-navy" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-bold text-navy-dark">Your wishlist is empty</h2>
        <p className="mx-auto mt-2 max-w-md leading-7">Tap the heart on any product to save it here for later.</p>
        <Link href="/shop/" className="mt-7 inline-block rounded-full bg-navy px-7 py-3.5 font-semibold text-white hover:bg-navy-dark">Discover products</Link>
      </div>
    );
  }
  return (
    <>
      <p className="mb-7" aria-live="polite">{items.length} saved {items.length === 1 ? 'item' : 'items'} — add them to your cart whenever you&apos;re ready.</p>
      <ProductGrid items={items} />
    </>
  );
}
