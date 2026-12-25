import PageHero from '@/components/PageHero';
import CartClient from '@/components/CartClient';

export const metadata = { title: 'Shopping Cart', description: 'Review your Devix Tech Marketplace cart, update quantities and proceed to checkout.', alternates: { canonical: '/cart/' } };

export default function CartPage() {
  return (<>
    <PageHero title="Shopping Cart" text="Your cart is saved on this device, so you can come back and finish checkout anytime." crumbs={[{ label: 'Cart' }]} />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><CartClient /></section>
  </>);
}
