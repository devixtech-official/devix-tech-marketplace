
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { posts } from '@/lib/data';

export const metadata = {
  title: 'Blog — Guides, Style Notes & Tech Tips',
  description: 'Buying guides, men\'s style notes and tech tips from the Devix Tech Marketplace team.',
  alternates: { canonical: '/blog/' },
};

export default function BlogPage() {
  return (<>
    <PageHero title="Blog" text="Buying guides, men's style notes and tech tips — practical advice from the team behind the store." crumbs={[{ label: 'Blog' }]} />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.slug} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(10,48,72,.5)]">
            <Link href={`/blog/${post.slug}/`} className="relative block aspect-[16/10] overflow-hidden bg-mist">
              <Image src={post.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy">{post.category}</span>
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <p className="flex flex-wrap gap-x-4 text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden="true" />{new Date(post.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden="true" />{post.readTime}</span>
              </p>
              <h2 className="mt-3 text-lg font-bold leading-snug text-navy-dark"><Link href={`/blog/${post.slug}/`} className="hover:text-navy">{post.title}</Link></h2>
              <p className="mt-2 flex-1 leading-7">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}/`} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-navy">Read article <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  </>);
}
