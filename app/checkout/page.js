import PageHero from '@/components/PageHero';
import CheckoutClient from '@/components/CheckoutClient';

export const metadata = { title: 'Checkout', description: 'Complete your Devix Tech Marketplace order. Demo checkout — no real payment is processed.', alternates: { canonical: '/checkout/' } };

export default function CheckoutPage() {
  return (<>
    <PageHero title="Checkout" text="Enter your details and shipping address to place your order. This is a demo checkout — no real payment is taken." crumbs={[{ label: 'Cart', href: '/cart/' }, { label: 'Checkout' }]} />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><CheckoutClient /></section>
  </>);
}
