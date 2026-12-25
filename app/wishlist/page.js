import PageHero from '@/components/PageHero';
import WishlistClient from '@/components/WishlistClient';

export const metadata = { title: 'Wishlist', description: 'Your saved products at Devix Tech Marketplace.', alternates: { canonical: '/wishlist/' } };

export default function WishlistPage() {
  return (<>
    <PageHero title="Wishlist" text="Products you have saved for later, kept on this device." crumbs={[{ label: 'Wishlist' }]} />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><WishlistClient /></section>
  </>);
}
