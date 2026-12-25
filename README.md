# Devix Tech Marketplace — Premium Multi-Category E-Commerce

A complete, original, fully responsive e-commerce marketplace built with **Next.js (App Router)**,
**React** and **Tailwind CSS v4**. Layout/shopping-experience inspired by modern marketplace templates;
all branding, copy, catalog and code are original Devix Tech work. Fashion imagery features **male models only**.

Brand: official Devix Tech logo (exact supplied file, unmodified) · Navy `#103F5C` · Dark navy `#0A3048` ·
White · Light gray `#F4F7F9` · Deal accent `#E8590C`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build & deploy

```bash
npm run build   # fully static export into out/
```

`output: 'export'` is preconfigured, so `out/` deploys as-is to **Cloudflare Pages**
(build command `npm run build`, output directory `out`), Netlify, Vercel or any static host.

## What's inside

- **Header:** announcement bar (free shipping / easy returns / support), official logo, live product
  search, account/wishlist/cart icons with counters, nav (Home, Shop, Categories, Deals, About, Contact),
  full mega menu with categories + subcategories, accessible mobile drawer.
- **Homepage:** auto-playing hero slider (3 promo slides, arrows + dots), 8 category cards,
  Trending / Best Sellers / New Arrivals / Featured / Men's Collection / Electronics Collection sections,
  Hot Deals with live countdown, promo banners, full-width seasonal sale banner, blog preview.
- **Product cards:** image, name, price, original price, discount badge, star rating + review count,
  wishlist toggle, quick-view modal, add to cart, hover effects.
- **Shop:** sidebar filters (category, price range, brand, rating), search, 6 sort options,
  grid/list view, load-more. **Category pages** for all 8 categories with descriptions.
- **Product pages** (36 products): gallery with thumbnails, rating, price/discount, colour & size
  selection, quantity, add to cart, wishlist, shipping/returns, specifications, reviews, related products.
- **Cart:** add/remove/update quantities, subtotal + shipping + total, header counter,
  **persistent via localStorage**. **Checkout:** validated customer/shipping form, order summary,
  clearly-labelled **demo payment** (no real processing), order confirmation. **Wishlist** page (persistent).
- **Pages:** Home, Shop, Deals, 8× Category, 36× Product, About, Contact, Wishlist, Cart, Checkout,
  FAQ, Privacy Policy, Terms & Conditions, Blog listing + 6 blog articles. Sitemap + robots included.

## Editing the catalog

Everything lives in **`lib/data.js`** — categories, 36 sample products (prices, ratings, tags that drive
homepage sections), hero slides, blog posts, reviews and FAQs. Swap in real products/brands/images there;
pages, filters and sitemap update automatically. Contact details (`hello@devixtech.example`, phone, address)
in `components/Header.js` / `Footer.js` are placeholders.

## Going live checklist

1. Replace sample catalog, prices and contact details.
2. Connect a real payment gateway (Stripe / PayPal / local provider) — checkout is demo-only until then.
3. Point the contact form at a form service or backend (currently opens the visitor's email app).
4. Set your real domain in `app/sitemap.js` / `app/robots.js` and add analytics.

## Structure

```
app/            Routes: home, shop, deals, categories/[slug], product/[slug],
                cart, checkout, wishlist, about, contact, faq, privacy, terms, blog/[slug]
components/     Header (mega menu + drawer), Footer, Logo, store (cart/wishlist/quick-view/toast),
                ProductCard, ShopClient (filters/sort/views), ProductDetailClient,
                CartClient, CheckoutClient, WishlistClient, HomeClient (hero + countdown)
lib/data.js     Catalog, categories, posts, FAQs (single source of truth)
public/logo.png Official Devix Tech logo — exact supplied file, do not modify
```
