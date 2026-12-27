
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/components/store';

export const metadata = {
  title: {
    default: "Devix Tech Marketplace — Electronics, Men's Fashion, Watches & More",
    template: '%s | Devix Tech Marketplace',
  },
  description:
    "Shop premium electronics, smartphones, laptops, men's fashion, watches, accessories, home & lifestyle and gaming at Devix Tech Marketplace. Free shipping over $75 and 30-day easy returns.",
  keywords: [
    'e-commerce',
    'online shopping',
    'electronics',
    "men's fashion",
    'watches',
    'gaming',
    'Devix Tech',
  ],
  openGraph: {
    title: 'Devix Tech Marketplace',
    description: 'Premium products, honest prices, free shipping over $75.',
    type: 'website',
    siteName: 'Devix Tech Marketplace',
    images: [
      {
        url: '/logo.png',
        width: 960,
        height: 960,
        alt: 'Devix Tech logo',
      },
    ],
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen w-full min-w-0 overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <StoreProvider>
          <Header />
          <main id="main" className="w-full min-w-0">
            {children}
          </main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
