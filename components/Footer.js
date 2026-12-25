import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, ShieldCheck, Truck, RotateCcw, Headset } from 'lucide-react';
import Logo from './Logo';
import { categories } from '@/lib/data';

const perks = [
  { Icon: Truck, title: 'Free Shipping', text: 'On all orders over $75' },
  { Icon: RotateCcw, title: 'Easy Returns', text: '30-day hassle-free returns' },
  { Icon: ShieldCheck, title: 'Secure Checkout', text: 'Protected payments (demo)' },
  { Icon: Headset, title: '24/7 Support', text: 'Real humans, fast replies' },
];

export default function Footer() {
  return (
    <footer className="mt-20">
      <div className="border-y border-slate-100 bg-mist">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {perks.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3.5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-navy shadow-sm"><Icon className="size-6" aria-hidden="true" /></span>
              <span><span className="block font-bold text-navy-dark">{title}</span><span className="mt-0.5 block text-sm">{text}</span></span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-navy-dark text-white/80">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-6">
              Devix Tech Marketplace — premium electronics, men&apos;s fashion, watches, gaming and home essentials, curated for quality and honest prices.
            </p>
            <div className="mt-6 flex gap-3">
              {[{ Icon: Facebook, label: 'Facebook' }, { Icon: Instagram, label: 'Instagram' }, { Icon: Linkedin, label: 'LinkedIn' }, { Icon: Twitter, label: 'Twitter / X' }].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={`Devix Tech on ${label}`}
                  className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-navy-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Shop">
            <h3 className="font-semibold text-white">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((c) => <li key={c.slug}><Link className="hover:text-white" href={`/categories/${c.slug}/`}>{c.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Customer care">
            <h3 className="font-semibold text-white">Customer Care</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[['About Us', '/about/'], ['Contact Us', '/contact/'], ['FAQ', '/faq/'], ['Blog', '/blog/'], ['Wishlist', '/wishlist/'], ['Shopping Cart', '/cart/'], ['Checkout', '/checkout/'], ['Privacy Policy', '/privacy/'], ['Terms & Conditions', '/terms/']].map(([label, href]) => (
                <li key={href}><Link className="hover:text-white" href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="font-semibold text-white">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3"><Mail className="size-5 shrink-0 text-white" aria-hidden="true" /><a href="mailto:hello@devixtech.example" className="hover:text-white">hello@devixtech.example</a></li>
              <li className="flex gap-3"><Phone className="size-5 shrink-0 text-white" aria-hidden="true" />+00 000 0000000</li>
              <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-white" aria-hidden="true" />Your city, Your country</li>
            </ul>
            <p className="mt-6 text-sm leading-6">Join the list for exclusive deals and new arrivals.</p>
            <form className="mt-3 flex overflow-hidden rounded-full bg-white p-1" action="/contact/">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input id="newsletter-email" type="email" required placeholder="Your email" className="min-w-0 flex-1 px-4 text-sm text-navy-dark outline-none" />
              <button type="submit" className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-dark">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} Devix Tech Marketplace. All rights reserved.</p>
            <p>Demo storefront — no real payments are processed.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
