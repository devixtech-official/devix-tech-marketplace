import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ title, text, crumbs = [] }) {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
          <Link href="/" className="font-medium text-navy hover:underline">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="size-4 text-slate-400" aria-hidden="true" />
              {c.href ? <Link href={c.href} className="font-medium text-navy hover:underline">{c.label}</Link>
                : <span aria-current="page" className="text-slate-500">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-dark sm:text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-lg leading-8">{text}</p>}
      </div>
    </section>
  );
}
