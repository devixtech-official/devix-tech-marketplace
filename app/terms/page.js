
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Terms & Conditions', description: 'The terms that govern shopping at Devix Tech Marketplace.', alternates: { canonical: '/terms/' } };

export default function Page() {
  return (<>
    <PageHero title="Terms & Conditions" text="Last updated: 25 December 2026. This is sample policy copy for the demo storefront — have it reviewed for your business and jurisdiction before launch." crumbs={[{ label: 'Terms & Conditions' }]} />
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-4 leading-8 [&>h2]:pt-6 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:text-navy-dark">
        <h2>Orders and pricing</h2>
        <p>All prices are shown in USD and include applicable taxes unless stated otherwise. An order is accepted when we email your confirmation. We may cancel orders affected by obvious pricing errors, with a full refund.</p>
        <h2>Delivery</h2>
        <p>Standard delivery takes 2–5 business days; shipping is free on orders over $75 and $6.95 otherwise. Risk passes to you on delivery.</p>
        <h2>Returns and refunds</h2>
        <p>Unused items may be returned within 30 days for a full refund to the original payment method. Faulty items are repaired, replaced or refunded under warranty.</p>
        <h2>Demo checkout</h2>
        <p>This storefront is a demonstration. Checkout is simulated, no real payment is taken, and no goods are dispatched for demo orders.</p>
        <h2>Product information</h2>
        <p>We work hard to keep descriptions, images and prices accurate. Sample catalog data in this demo is illustrative and does not constitute an offer.</p>
        <h2>Liability</h2>
        <p>Nothing in these terms limits liability that cannot be limited by law. Our total liability for any order is capped at the amount you paid for it.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: hello@devixtech.example.</p>
      </div>
    </section>
  </>);
}
