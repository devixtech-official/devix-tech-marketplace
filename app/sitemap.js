
import { categories, products, posts } from '@/lib/data';
export const dynamic = 'force-static';
export default function sitemap() {
  const base = 'https://devixtech.example';
  const paths = ['', 'shop/', 'deals/', 'about/', 'contact/', 'faq/', 'privacy/', 'terms/', 'blog/',
    ...categories.map((c) => `categories/${c.slug}/`),
    ...products.map((p) => `product/${p.slug}/`),
    ...posts.map((p) => `blog/${p.slug}/`)];
  return paths.map((path) => ({ url: `${base}/${path}`, changeFrequency: 'weekly', priority: path === '' ? 1 : 0.8 }));
}
