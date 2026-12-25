import { Suspense } from 'react';
import PageHero from '@/components/PageHero';
import SearchShop from '@/components/SearchShop';

export const metadata = {
  title: 'Shop All Products',
  description: 'Browse the full Devix Tech Marketplace catalog — electronics, smartphones, laptops, men\'s fashion, watches, accessories, home and gaming — with filters, sorting and daily deals.',
  alternates: { canonical: '/shop/' },
};

export default function ShopPage() {
  return (
    <>
      <PageHero title="Shop" text="Every product in the marketplace, with category, price, brand and rating filters to find exactly what you need."
        crumbs={[{ label: 'Shop' }]} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<p className="py-10 text-center">Loading products…</p>}>
          <SearchShop />
        </Suspense>
      </section>
    </>
  );
}
