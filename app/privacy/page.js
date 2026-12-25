
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Privacy Policy', description: 'How Devix Tech Marketplace collects, uses and protects your personal information.', alternates: { canonical: '/privacy/' } };

export default function Page() {
  return (<>
    <PageHero title="Privacy Policy" text="Last updated: 25 December 2026. This is sample policy copy for the demo storefront — have it reviewed for your business and jurisdiction before launch." crumbs={[{ label: 'Privacy Policy' }]} />
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-4 leading-8 [&>h2]:pt-6 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:text-navy-dark">
        <h2>Information we collect</h2>
        <p>When you place an order or contact us, we collect the details you provide — name, email, phone and shipping address — plus basic technical data such as device and browser type. Cart and wishlist contents are stored locally in your browser.</p>
        <h2>How we use it</h2>
        <p>We use your information to process and deliver orders, provide support, prevent fraud, and — only with your consent — send marketing emails about deals and new arrivals. You can unsubscribe at any time.</p>
        <h2>Payments</h2>
        <p>This demo storefront does not collect or process payment card details. In a live store, payments are handled by a PCI-compliant gateway and card data never touches our servers.</p>
        <h2>Sharing your data</h2>
        <p>We share only what is necessary with delivery carriers and service providers who help run the store. We never sell your personal information.</p>
        <h2>Your rights</h2>
        <p>You may request access to, correction of, or deletion of your personal data at any time by contacting hello@devixtech.example. We respond within 30 days.</p>
        <h2>Cookies</h2>
        <p>We use essential cookies and local storage for cart, wishlist and preferences, and privacy-respecting analytics to improve the store.</p>
      </div>
    </section>
  </>);
}
