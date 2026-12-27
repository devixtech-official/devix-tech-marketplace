
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, Sparkles, TrendingUp, BadgePercent } from 'lucide-react';
import { categories, byTag, posts } from '@/lib/data';
import { HeroSlider, Countdown } from '@/components/HomeClient';
import { ProductGrid } from '@/components/ProductCard';

export const metadata = {
  title: "Devix Tech Marketplace — Electronics, Men's Fashion, Watches & More",
  description: 'Shop trending electronics, men’s fashion, watches, gaming and home essentials with free shipping over $75, hot daily deals and 30-day easy returns.',
  alternates: { canonical: '/' },
};

function SectionHead({ icon: Icon, eyebrow, title, href, linkLabel = 'View all' }) {
  return (
    <div className="flex min-w-0 flex-wrap items-end justify-between gap-3 sm:gap-4">
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs sm:tracking-[0.18em]">
          {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
          {eyebrow}
        </p>
        <h2 className="mt-1.5 break-words text-xl font-bold tracking-tight text-navy-dark sm:text-3xl">
          {title}
        </h2>
      </div>

      {href && (
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-mist px-3.5 py-2 text-xs font-semibold text-navy transition hover:bg-slate-200/70 sm:gap-1.5 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          {linkLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function ProductSection({ tag, n = 8, ...head }) {
  return (
    <section className="mx-auto w-full min-w-0 max-w-7xl px-3 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <SectionHead {...head} />
      <div className="mt-5 min-w-0 sm:mt-8">
        <ProductGrid items={byTag(tag, n)} />
      </div>
    </section>
  );
}

const promoBanners = [
  {
    title: "Men's Leather Edit",
    text: 'Jackets & wallets up to 35% off',
    href: '/categories/mens-fashion/',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Audio Fest',
    text: 'Headphones & earbuds from $59',
    href: '/categories/electronics/',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Timepiece Sale',
    text: 'Classic & smart watches up to 33% off',
    href: '/categories/watches/',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=80',
  },
];

export default function HomePage() {
  return (
    <div className="w-full min-w-0 overflow-x-clip">
      <HeroSlider />

      {/* Categories */}
      <section className="mx-auto w-full min-w-0 max-w-7xl px-3 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <SectionHead
          icon={Sparkles}
          eyebrow="Browse"
          title="Shopping Categories"
          href="/shop/"
          linkLabel="Shop everything"
        />

        <div className="mt-5 grid min-w-0 grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}/`}
              className="group relative min-w-0 overflow-hidden rounded-2xl bg-navy-dark shadow-[0_20px_45px_-28px_rgba(10,48,72,.7)] sm:rounded-3xl"
            >
              <Image
                src={c.image}
                alt={c.name}
                width={800}
                height={600}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                className="aspect-[4/3] w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
              />

              <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/25 to-transparent" />

              <span className="absolute inset-x-0 bottom-0 p-2.5 sm:p-5">
                <span className="block break-words text-sm font-bold text-white sm:text-lg">
                  {c.name}
                </span>

                <span className="mt-0.5 hidden text-sm text-white/75 sm:block">
                  {c.tagline}
                </span>

                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-white sm:mt-2 sm:text-sm">
                  Shop now
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5 sm:size-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ProductSection
        tag="trending"
        icon={TrendingUp}
        eyebrow="Popular right now"
        title="Trending Products"
        href="/shop/"
      />

      {/* Hot deals + countdown */}
      <section className="mx-auto w-full min-w-0 max-w-7xl px-3 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="min-w-0 rounded-2xl bg-mist px-3.5 py-7 sm:rounded-[2rem] sm:px-10 sm:py-10">
          <div className="flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs sm:tracking-[0.18em]">
                <Flame className="size-4" aria-hidden="true" />
                Limited time
              </p>

              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-navy-dark sm:text-3xl">
                Hot Deals of the Day
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 sm:text-base sm:leading-7">
                Fresh markdowns every morning. When the timer hits zero, prices go back up.
              </p>
            </div>

            <div className="w-fit max-w-full">
              <Countdown />
            </div>
          </div>

          <div className="mt-6 min-w-0 sm:mt-8">
            <ProductGrid items={byTag('deal', 8)} />
          </div>

          <div className="mt-6 text-center sm:mt-8">
            <Link
              href="/deals/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 sm:px-7 sm:py-3.5"
            >
              <BadgePercent className="size-5" aria-hidden="true" />
              See all deals
            </Link>
          </div>
        </div>
      </section>

      <ProductSection
        tag="bestseller"
        eyebrow="Customer favourites"
        title="Best Sellers"
        href="/shop/"
      />

      <ProductSection
        tag="new"
        n={4}
        eyebrow="Just landed"
        title="New Arrivals"
        href="/shop/"
      />

      {/* Promo banners */}
      <section className="mx-auto w-full min-w-0 max-w-7xl px-3 pt-12 sm:px-6 sm:pt-16 lg:px-8" aria-label="Special offers">
        <div className="grid min-w-0 gap-4 md:grid-cols-3 sm:gap-5">
          {promoBanners.map((b) => (
            <Link
              key={b.title}
              href={b.href}
              className="group relative min-w-0 overflow-hidden rounded-2xl bg-navy-dark sm:rounded-3xl"
            >
              <Image
                src={b.image}
                alt=""
                width={1000}
                height={625}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="aspect-[16/10] w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
              />

              <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 to-transparent" />

              <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span className="block text-lg font-bold text-white sm:text-xl">
                  {b.title}
                </span>

                <span className="mt-1 block text-sm text-white/80 sm:text-base">
                  {b.text}
                </span>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-navy-dark sm:px-4 sm:text-sm">
                  Shop the offer
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ProductSection
        tag="featured"
        n={4}
        eyebrow="Hand-picked"
        title="Featured Products"
        href="/shop/"
      />

      <ProductSection
        tag="mens"
        eyebrow="Style edit"
        title="Men's Collection"
        href="/categories/mens-fashion/"
      />

      <ProductSection
        tag="electronics-collection"
        eyebrow="Tech corner"
        title="Electronics Collection"
        href="/categories/electronics/"
      />

      {/* Full-width seasonal banner */}
      <section className="mx-auto w-full min-w-0 max-w-7xl px-3 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="relative min-w-0 overflow-hidden rounded-2xl bg-navy sm:rounded-[2rem]">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=80"
            alt=""
            width={1800}
            height={700}
            sizes="(max-width: 640px) 100vw, 1280px"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />

          <div className="relative px-4 py-12 text-center sm:px-12 sm:py-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/70 sm:text-xs sm:tracking-[0.22em]">
              Seasonal promotion
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl break-words text-2xl font-bold tracking-tight text-white sm:text-5xl">
              The Big Devix Sale — up to 45% off storewide
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/85 sm:text-lg sm:leading-8">
              Electronics, men&apos;s fashion, watches, gaming and home upgrades.
              Free shipping over $75, 30-day returns, no questions asked.
            </p>

            <Link
              href="/deals/"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-dark transition hover:bg-mist sm:mt-8 sm:px-8 sm:py-3.5"
            >
              Shop the sale
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="mx-auto w-full min-w-0 max-w-7xl px-3 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
        <SectionHead
          eyebrow="From the blog"
          title="Guides & Style Notes"
          href="/blog/"
          linkLabel="Read the blog"
        />

        <div className="mt-5 grid min-w-0 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(10,48,72,.5)] sm:rounded-3xl"
            >
              <Link
                href={`/blog/${post.slug}/`}
                className="relative block aspect-[16/10] overflow-hidden bg-mist"
              >
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy sm:left-4 sm:top-4">
                  {post.category}
                </span>
              </Link>

              <div className="p-4 sm:p-6">
                <h3 className="font-bold leading-snug text-navy-dark">
                  <Link href={`/blog/${post.slug}/`} className="hover:text-navy">
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 sm:text-base sm:leading-7">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}/`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy"
                >
                  Read article
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
