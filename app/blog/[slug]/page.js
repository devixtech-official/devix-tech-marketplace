
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { posts, byTag } from '@/lib/data';
import { ProductGrid } from '@/components/ProductCard';

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { title: post.title, description: post.excerpt, images: [{ url: post.image, alt: post.title }] } };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/blog/" className="inline-flex items-center gap-1.5 font-semibold text-navy"><ArrowLeft className="size-4" aria-hidden="true" /> Back to blog</Link>
        <p className="mt-7"><span className="rounded-full bg-mist px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-navy">{post.category}</span></p>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-dark sm:text-5xl">{post.title}</h1>
        <p className="mt-4 flex flex-wrap gap-x-5 text-slate-500">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden="true" />{new Date(post.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden="true" />{post.readTime}</span>
          <span>By Devix Tech Team</span>
        </p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2rem] bg-mist">
          <Image src={post.image} alt="" fill priority sizes="768px" className="object-cover" />
        </div>
        <p className="mt-8 text-xl leading-9 text-slate-700">{post.excerpt}</p>
        <div className="mt-6 space-y-5 text-lg leading-9">
          {post.body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <div className="mt-10 rounded-[2rem] bg-navy px-6 py-10 text-center sm:px-10">
          <h2 className="text-2xl font-bold text-white">Shop the products in this guide</h2>
          <p className="mx-auto mt-2 max-w-md text-white/80">Free shipping over $75 and 30-day easy returns on everything.</p>
          <Link href="/shop/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy-dark hover:bg-mist">Browse the shop <ArrowRight className="size-5" aria-hidden="true" /></Link>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-navy-dark">Trending Now</h2>
        <div className="mt-7"><ProductGrid items={byTag('trending', 4)} /></div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-navy-dark">More Articles</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {more.map((p) => (
            <article key={p.slug} className="group overflow-hidden rounded-3xl border border-slate-200/80">
              <Link href={`/blog/${p.slug}/`} className="relative block aspect-[16/10] overflow-hidden bg-mist">
                <Image src={p.image} alt="" fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </Link>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-navy">{p.category}</p>
                <h3 className="mt-2 font-bold leading-snug text-navy-dark"><Link href={`/blog/${p.slug}/`} className="hover:text-navy">{p.title}</Link></h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </article>
  );
}
