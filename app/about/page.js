
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, BadgePercent, HeartHandshake } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { byTag } from '@/lib/data';
import { ProductGrid } from '@/components/ProductCard';

export const metadata = {
  title: 'About Us',
  description: 'Devix Tech Marketplace is a premium multi-category store for electronics, men\'s fashion, watches, gaming and home essentials — quality-checked products, honest prices and easy returns.',
  alternates: { canonical: '/about/' },
};

const values = [
  { Icon: ShieldCheck, title: 'Quality-checked', text: 'Every product is inspected before dispatch and covered by warranty or our returns promise.' },
  { Icon: BadgePercent, title: 'Honest pricing', text: 'Real discounts on real prices, refreshed daily — no inflated "was" prices, ever.' },
  { Icon: Truck, title: 'Fast, tracked delivery', text: 'Same-day dispatch on orders before 4pm, free shipping over $75, tracking on every parcel.' },
  { Icon: HeartHandshake, title: 'Support that replies', text: 'Real humans answering within one business day, before and after you buy.' },
];

export default function AboutPage() {
  return (<>
    <PageHero title="About Devix Tech Marketplace" text="A premium multi-category marketplace built by the Devix Tech team — the same obsession with quality we bring to our agency clients, applied to every order." crumbs={[{ label: 'About' }]} />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80" alt="Inside a premium retail store"
          width={1400} height={1050} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_40px_80px_-45px_rgba(10,48,72,.7)]" />
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-navy-dark">One store for the products you actually want</h2>
          <p className="mt-4 text-lg leading-8">We started Devix Tech Marketplace with a simple idea: online shopping should feel premium without premium prices. So we curate a tight catalog across electronics, smartphones, laptops, men&apos;s fashion, watches, accessories, home &amp; lifestyle and gaming — and we stand behind every item with easy returns and real support.</p>
          <p className="mt-4 leading-8">This storefront also showcases what Devix Tech builds for clients: fast, responsive, conversion-focused e-commerce with a complete shopping experience from search to checkout.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop/" className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white hover:bg-navy-dark">Shop the catalog <ArrowRight className="size-5" aria-hidden="true" /></Link>
            <Link href="/contact/" className="inline-flex items-center rounded-full bg-mist px-7 py-3.5 font-semibold text-navy">Talk to us</Link>
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ Icon, title, text }) => (
          <article key={title} className="rounded-3xl border border-slate-200/80 p-7 transition hover:-translate-y-1 hover:border-navy/30">
            <span className="grid size-12 place-items-center rounded-2xl bg-mist text-navy"><Icon className="size-6" aria-hidden="true" /></span>
            <h3 className="mt-4 text-lg font-bold text-navy-dark">{title}</h3>
            <p className="mt-2 leading-7">{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-navy-dark sm:text-3xl">Customer Favourites</h2>
        <div className="mt-8"><ProductGrid items={byTag('bestseller', 4)} /></div>
      </div>
    </section>
  </>);
}
