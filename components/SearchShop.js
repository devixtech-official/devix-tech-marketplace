'use client';

import { useSearchParams } from 'next/navigation';
import ShopClient from './ShopClient';

export default function SearchShop() {
  const params = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('category') || 'all';
  return <ShopClient key={q + cat} initialQuery={q} initialCategory={cat} />;
}
