import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { categories, products } from '@/lib/data';
import PageHero from '@/components/PageHero';
import ShopClient from '@/components/ShopClient';

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — Shop Online`,
    description: `Shop ${cat.name.toLowerCase()} at Devix Tech Marketplace: ${cat.tagline.toLowerCase()}. Free shipping over $75 and 30-day easy returns.`,
    alternates: { canonical: `/categories/${cat.slug}/` },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const count = products.filter((p) => p.category === slug).length;

  return (
    <>
      <PageHero title={cat.name} text={`${cat.tagline}. ${count} products in stock, with free shipping over $75 and 30-day easy returns.`}
        crumbs={[{ label: 'Shop', href: '/shop/' }, { label: cat.name }]} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex gap-3 overflow-x-auto pb-2 no-scrollbar" aria-label="Browse categories">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`} aria-current={c.slug === slug ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-full py-2 pl-2 pr-5 text-sm font-semibold ring-1 transition ${c.slug === slug ? 'bg-navy text-white ring-navy' : 'bg-white text-navy-dark ring-slate-200 hover:ring-navy/40'}`}>
              <span className="relative size-9 overflow-hidden rounded-full">
                <Image src={c.image} alt="" fill sizes="36px" className="object-cover" />
              </span>
              {c.name}
            </Link>
          ))}
        </div>
        <ShopClient key={slug} initialCategory={slug} />
      </section>
    </>
  );
}
