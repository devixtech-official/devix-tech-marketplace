
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headset,
} from 'lucide-react';
import Logo from './Logo';
import { categories } from '@/lib/data';

const perks = [
  { Icon: Truck, title: 'Free Shipping', text: 'On all orders over $75' },
  { Icon: RotateCcw, title: 'Easy Returns', text: '30-day hassle-free returns' },
  { Icon: ShieldCheck, title: 'Secure Checkout', text: 'Protected payments (demo)' },
  { Icon: Headset, title: '24/7 Support', text: 'Real humans, fast replies' },
];

const socialLinks = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: Twitter, label: 'Twitter / X' },
];

const customerLinks = [
  ['About Us', '/about/'],
  ['Contact Us', '/contact/'],
  ['FAQ', '/faq/'],
  ['Blog', '/blog/'],
  ['Wishlist', '/wishlist/'],
  ['Shopping Cart', '/cart/'],
  ['Checkout', '/checkout/'],
  ['Privacy Policy', '/privacy/'],
  ['Terms & Conditions', '/terms/'],
];

export default function Footer() {
  return (
    <footer className="mt-14 w-full min-w-0 sm:mt-20">
      {/* Store Benefits */}
      <div className="border-y border-slate-100 bg-mist">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-3 gap-y-6 px-3 py-7 sm:gap-6 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-8">
          {perks.map(({ Icon, title, text }) => (
            <div key={title} className="flex min-w-0 items-start gap-2.5 sm:gap-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-sm sm:size-12 sm:rounded-2xl">
                <Icon className="size-5 sm:size-6" aria-hidden="true" />
              </span>

              <span className="min-w-0">
                <span className="block break-words text-xs font-bold text-navy-dark sm:text-base">
                  {title}
                </span>
                <span className="mt-0.5 block text-[10px] leading-4 sm:text-sm sm:leading-5">
                  {text}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="min-w-0 bg-navy-dark text-white/80">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-5 gap-y-9 px-3 py-10 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
          {/* Brand */}
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <Logo dark />

            <p className="mt-4 max-w-sm text-sm leading-6">
              Devix Tech Marketplace — premium electronics, men&apos;s fashion,
              watches, gaming and home essentials, curated for quality and honest prices.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
              {socialLinks.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`Devix Tech on ${label}`}
                  className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-navy-dark sm:size-10"
                >
                  <Icon className="size-4 sm:size-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <nav aria-label="Shop" className="min-w-0">
            <h3 className="text-sm font-semibold text-white sm:text-base">
              Shop
            </h3>

            <ul className="mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-2.5 sm:text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    className="break-words transition hover:text-white"
                    href={`/categories/${c.slug}/`}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Customer Care */}
          <nav aria-label="Customer care" className="min-w-0">
            <h3 className="text-sm font-semibold text-white sm:text-base">
              Customer Care
            </h3>

            <ul className="mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-2.5 sm:text-sm">
              {customerLinks.map(([label, href]) => (
                <li key={href}>
                  <Link className="break-words transition hover:text-white" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <h3 className="text-sm font-semibold text-white sm:text-base">
              Get in touch
            </h3>

            <ul className="mt-3 space-y-3 text-xs sm:mt-4 sm:text-sm">
              <li className="flex min-w-0 items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-white sm:size-5" aria-hidden="true" />
                <a
                  href="mailto:hello@devixtech.example"
                  className="min-w-0 break-all transition hover:text-white"
                >
                  hello@devixtech.example
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-white sm:size-5" aria-hidden="true" />
                <span>+00 000 0000000</span>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-white sm:size-5" aria-hidden="true" />
                <span>Your city, Your country</span>
              </li>
            </ul>

            <p className="mt-5 text-xs leading-5 sm:mt-6 sm:text-sm sm:leading-6">
              Join the list for exclusive deals and new arrivals.
            </p>

            <form
              className="mt-3 flex min-w-0 overflow-hidden rounded-full bg-white p-1"
              action="/contact/"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>

              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Your email"
                className="min-w-0 w-full flex-1 bg-transparent px-2.5 text-xs text-navy-dark outline-none sm:px-4 sm:text-sm"
              />

              <button
                type="submit"
                className="shrink-0 rounded-full bg-navy px-3 py-2.5 text-[10px] font-semibold text-white transition hover:bg-navy-dark sm:px-5 sm:text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-3 py-5 text-[10px] leading-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 sm:text-sm lg:px-8">
            <p>
              © {new Date().getFullYear()} Devix Tech Marketplace. All rights reserved.
            </p>
            <p>Demo storefront — no real payments are processed.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
