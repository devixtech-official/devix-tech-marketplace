import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { products, categoryName, reviewsPool } from '@/lib/data';
import ProductDetailClient from '@/components/ProductDetailClient';
import { ProductGrid } from '@/components/ProductCard';
import { Stars } from '@/components/store';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.blurb} Rated ${product.rating}/5 from ${product.reviews.toLocaleString()} reviews at Devix Tech Marketplace.`,
    alternates: { canonical: `/product/${product.slug}/` },
    openGraph: { title: product.name, description: product.blurb, images: [{ url: product.image, alt: product.name }] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const related = products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, 4);
  const specs = [
    ['Brand', product.brand],
    ['Category', categoryName(product.category)],
    ['SKU', `DT-${product.slug.toUpperCase().slice(0, 14)}`],
    ['Availability', 'In stock — ships within 24 hours'],
    ['Colours', (product.colors || ['Standard']).join(', ')],
    ...(product.sizes ? [['Sizes', product.sizes.join(', ')]] : []),
    ['Warranty', product.category === 'mens-fashion' || product.category === 'accessories' ? '6 months (manufacturing defects)' : '12 months minimum'],
    ['Returns', '30 days, free prepaid label'],
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-sm">
        <Link href="/" className="font-medium text-navy hover:underline">Home</Link>
        <ChevronRight className="size-4 text-slate-400" aria-hidden="true" />
        <Link href={`/categories/${product.category}/`} className="font-medium text-navy hover:underline">{categoryName(product.category)}</Link>
        <ChevronRight className="size-4 text-slate-400" aria-hidden="true" />
        <span aria-current="page" className="line-clamp-1 text-slate-500">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-dark">Product Description</h2>
          <div className="mt-4 space-y-4 leading-8">
            <p>{product.blurb}</p>
            <p>
              Every {product.brand} product sold on Devix Tech Marketplace is quality-checked before dispatch and covered by our
              30-day easy-returns promise. Order before 4pm for same-day dispatch, with tracking emailed as soon as your parcel leaves us.
            </p>
            <p>
              Questions about sizing, compatibility or delivery? Our support team replies within one business day — reach us from the
              <Link href="/contact/" className="font-semibold text-navy underline underline-offset-4"> contact page</Link>.
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-dark">Specifications</h2>
          <dl className="mt-4 overflow-hidden rounded-3xl border border-slate-200/80">
            {specs.map(([k, v], i) => (
              <div key={k} className={`grid grid-cols-[140px_1fr] gap-4 px-6 py-3.5 sm:grid-cols-[180px_1fr] ${i % 2 ? 'bg-white' : 'bg-mist'}`}>
                <dt className="font-semibold text-navy-dark">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div id="reviews" className="mt-16 scroll-mt-44">
        <h2 className="text-2xl font-bold tracking-tight text-navy-dark">Customer Reviews</h2>
        <p className="mt-2 flex items-center gap-2"><Stars rating={product.rating} className="size-5" />
          <strong className="text-navy-dark">{product.rating} out of 5</strong> · {product.reviews.toLocaleString()} verified ratings</p>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {reviewsPool.map((r) => (
            <article key={r.name} className="rounded-3xl border border-slate-200/80 p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-navy font-bold text-white" aria-hidden="true">{r.name.charAt(0)}</span>
                <span>
                  <span className="block font-bold text-navy-dark">{r.name}</span>
                  <span className="block text-sm text-slate-400">Verified purchase · {r.date}</span>
                </span>
                <span className="ml-auto"><Stars rating={r.rating} /></span>
              </div>
              <p className="mt-4 leading-7">{r.text}</p>
            </article>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-navy-dark">Related Products</h2>
          <div className="mt-7"><ProductGrid items={related} /></div>
        </div>
      )}
    </section>
  );
}
