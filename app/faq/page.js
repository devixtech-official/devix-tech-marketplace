
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { faqs } from '@/lib/data';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Delivery, returns, warranty, payments and more — answers to common Devix Tech Marketplace questions.',
  alternates: { canonical: '/faq/' },
};

export default function FaqPage() {
  return (<>
    <PageHero title="Frequently Asked Questions" text="Everything about delivery, returns, warranty and payments. Still stuck? Our team is one message away." crumbs={[{ label: 'FAQ' }]} />
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-4">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-3xl border border-slate-200/80 bg-white px-6 py-5 open:bg-mist/60">
            <summary className="cursor-pointer list-none font-bold text-navy-dark marker:hidden [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-4">{f.q}<span className="text-xl text-navy transition group-open:rotate-45" aria-hidden="true">+</span></span>
            </summary>
            <p className="mt-3 leading-8">{f.a}</p>
          </details>
        ))}
      </div>
      <div className="mt-10 rounded-[2rem] bg-navy px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-white">Still have a question?</h2>
        <p className="mx-auto mt-2 max-w-md text-white/80">Message us and we will get back within one business day.</p>
        <Link href="/contact/" className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-navy-dark hover:bg-mist">Contact support</Link>
      </div>
    </section>
  </>);
}
