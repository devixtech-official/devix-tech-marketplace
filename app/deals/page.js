import PageHero from '@/components/PageHero';
import ShopClient from '@/components/ShopClient';
import { Countdown } from '@/components/HomeClient';

export const metadata = {
  title: 'Hot Deals & Discounts',
  description: 'Today\'s hot deals at Devix Tech Marketplace — discounted electronics, men\'s fashion, watches, gaming and more, refreshed daily.',
  alternates: { canonical: '/deals/' },
};

export default function DealsPage() {
  return (
    <>
      <PageHero title="Hot Deals" text="Every discounted product in one place. Deals refresh daily — when today's timer ends, prices go back up."
        crumbs={[{ label: 'Deals' }]} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-mist px-6 py-6 sm:px-8">
          <div>
            <h2 className="text-xl font-bold text-navy-dark">Today&apos;s deals end tonight</h2>
            <p className="mt-1">Free shipping over $75 · 30-day easy returns</p>
          </div>
          <Countdown />
        </div>
        <ShopClient dealsOnly />
      </section>
    </>
  );
}
