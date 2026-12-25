// ── Devix Tech Marketplace — static catalog ───────────────────────────────
// Replace sample products/brands/prices with your real catalog here.
// Fashion imagery intentionally features male models only (per brief).

const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories = [
  { slug: 'electronics', name: 'Electronics', tagline: 'Audio, cameras, drones & smart devices', image: img('photo-1498049794561-7780e7231661'), subs: ['Headphones', 'Speakers', 'Cameras', 'Drones', 'Smart Home'] },
  { slug: 'smartphones', name: 'Smartphones', tagline: 'Flagships, foldables & everyday phones', image: img('photo-1511707171634-5f897ff02aa9'), subs: ['Flagship Phones', 'Budget Phones', 'Phone Accessories', 'Cases & Covers'] },
  { slug: 'computers-laptops', name: 'Computers & Laptops', tagline: 'Laptops, monitors & PC accessories', image: img('photo-1496181133206-80ce9b88a853'), subs: ['Laptops', 'Monitors', 'Keyboards', 'Mice', 'Storage'] },
  { slug: 'mens-fashion', name: "Men's Fashion", tagline: 'Tailoring, streetwear & essentials', image: img('photo-1488161628813-04466f872be2'), subs: ['Shirts', 'Jackets', 'T-Shirts', 'Jeans', 'Footwear'] },
  { slug: 'watches', name: 'Watches', tagline: 'Classic, sport & smart timepieces', image: img('photo-1524592094714-0f0654e20314'), subs: ['Classic Watches', 'Smart Watches', 'Sport Watches', 'Straps'] },
  { slug: 'accessories', name: 'Accessories', tagline: 'Bags, eyewear, wallets & more', image: img('photo-1553062407-98eeb64c6a62'), subs: ['Backpacks', 'Sunglasses', 'Wallets', 'Caps', 'Fragrance'] },
  { slug: 'home-lifestyle', name: 'Home & Lifestyle', tagline: 'Furniture, lighting & kitchen upgrades', image: img('photo-1555041469-a586c61ea9bc'), subs: ['Furniture', 'Lighting', 'Kitchen', 'Decor'] },
  { slug: 'gaming', name: 'Gaming', tagline: 'Consoles, controllers & PC gaming gear', image: img('photo-1542751371-adc38448a05e'), subs: ['Controllers', 'Gaming Headsets', 'Gaming PCs', 'VR'] },
];

export const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name || slug;

// tags drive homepage sections: trending | bestseller | new | featured | deal | mens | electronics-collection
const P = (slug, name, category, brand, price, oldPrice, rating, reviews, image, tags, extra = {}) => ({
  slug, name, category, brand, price, oldPrice, rating, reviews, image: img(image), tags,
  colors: extra.colors || ['Navy', 'Black', 'Grey'],
  sizes: extra.sizes || null,
  blurb: extra.blurb || `Premium ${name.toLowerCase()} with quality materials, careful finishing and everyday reliability — backed by easy returns.`,
});

export const products = [
  // Electronics
  P('aura-wireless-headphones', 'Aura Pro Wireless Noise-Cancelling Headphones', 'electronics', 'AuraSound', 129, 189, 4.8, 2314, 'photo-1505740420928-5e560c06d30e', ['trending', 'bestseller', 'deal', 'electronics-collection']),
  P('pulse-bluetooth-speaker', 'Pulse 360 Bluetooth Speaker', 'electronics', 'AuraSound', 79, 119, 4.6, 1187, 'photo-1608043152269-423dbba4e7e1', ['trending', 'deal', 'electronics-collection']),
  P('vision-mirrorless-camera', 'Vision X100 Mirrorless Camera 24MP', 'electronics', 'VisionLab', 749, 899, 4.9, 642, 'photo-1526170375885-4d8ecf77b99f', ['featured', 'electronics-collection']),
  P('skyhawk-4k-drone', 'SkyHawk 4K Camera Drone', 'electronics', 'SkyHawk', 499, 649, 4.7, 918, 'photo-1473968512647-3e447244af8f', ['new', 'featured', 'deal', 'electronics-collection']),
  P('echo-buds-pro', 'Echo Buds Pro True Wireless Earbuds', 'electronics', 'AuraSound', 59, 99, 4.5, 3421, 'photo-1590658268037-6bf12165a8df', ['bestseller', 'deal', 'electronics-collection']),
  // Smartphones
  P('nova-x15-pro', 'Nova X15 Pro 5G — 256GB', 'smartphones', 'Nova', 899, 1049, 4.8, 1876, 'photo-1592750475338-74cb14b21085', ['trending', 'featured', 'new']),
  P('nova-lite-5g', 'Nova Lite 5G — 128GB', 'smartphones', 'Nova', 349, 449, 4.4, 964, 'photo-1511707171634-5f897ff02aa9', ['bestseller', 'deal']),
  P('orbit-tab-11', 'Orbit Tab 11" 2K Tablet', 'smartphones', 'Orbit', 429, 529, 4.6, 733, 'photo-1544244015-0df4b3ffc6b0', ['new', 'featured']),
  // Computers & laptops
  P('aerobook-14-ultra', 'AeroBook 14 Ultra Laptop — 16GB / 512GB', 'computers-laptops', 'Aero', 1099, 1349, 4.9, 1204, 'photo-1496181133206-80ce9b88a853', ['trending', 'bestseller', 'featured', 'electronics-collection']),
  P('aerobook-air-13', 'AeroBook Air 13 — 8GB / 256GB', 'computers-laptops', 'Aero', 799, 949, 4.7, 861, 'photo-1517336714731-489689fd1ca8', ['new', 'electronics-collection']),
  P('mechtype-rgb-keyboard', 'MechType RGB Mechanical Keyboard', 'computers-laptops', 'KeyForge', 89, 139, 4.6, 1542, 'photo-1587829741301-dc798b83add3', ['bestseller', 'deal', 'electronics-collection']),
  P('precision-wireless-mouse', 'Precision Pro Wireless Mouse', 'computers-laptops', 'KeyForge', 49, 79, 4.5, 2089, 'photo-1527864550417-7fd91fc51a46', ['trending', 'deal']),
  // Men's fashion (male models / menswear only)
  P('heritage-leather-jacket', "Men's Heritage Leather Jacket", 'mens-fashion', 'Northline', 189, 279, 4.8, 764, 'photo-1551028719-00167b16eac5', ['trending', 'featured', 'mens', 'deal'], { sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Brown', 'Black'] }),
  P('essential-crew-tee', "Men's Essential Crew-Neck T-Shirt (3-Pack)", 'mens-fashion', 'Northline', 39, 59, 4.5, 4210, 'photo-1521572163474-6864f9cf17ab', ['bestseller', 'mens'], { sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Navy'] }),
  P('oxford-formal-shirt', "Men's Oxford Formal Shirt", 'mens-fashion', 'Northline', 59, 89, 4.6, 932, 'photo-1596755094514-f87e34085b2c', ['new', 'mens'], { sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Sky Blue', 'Navy'] }),
  P('slim-fit-suit', "Men's Slim-Fit Two-Piece Suit", 'mens-fashion', 'Atelier', 299, 449, 4.9, 418, 'photo-1507679799987-c73779587ccf', ['featured', 'mens', 'deal'], { sizes: ['48', '50', '52', '54', '56'], colors: ['Navy', 'Charcoal', 'Black'] }),
  P('street-style-look', "Men's Street Style Overshirt", 'mens-fashion', 'Northline', 69, 99, 4.4, 587, 'photo-1488161628813-04466f872be2', ['trending', 'new', 'mens'], { sizes: ['S', 'M', 'L', 'XL'] }),
  P('slim-stretch-jeans', "Men's Slim Stretch Denim Jeans", 'mens-fashion', 'Northline', 54, 79, 4.5, 1765, 'photo-1542272604-787c3835535d', ['bestseller', 'mens'], { sizes: ['30', '32', '34', '36', '38'], colors: ['Indigo', 'Black'] }),
  P('velocity-running-shoes', "Men's Velocity Running Shoes", 'mens-fashion', 'Velocity', 119, 169, 4.7, 2980, 'photo-1542291026-7eec264c27ff', ['trending', 'bestseller', 'mens', 'deal'], { sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'], colors: ['Red/Black', 'White', 'Navy'] }),
  P('court-classic-sneakers', "Men's Court Classic White Sneakers", 'mens-fashion', 'Velocity', 89, 129, 4.6, 1345, 'photo-1549298916-b41d501d3772', ['new', 'mens'], { sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'], colors: ['White'] }),
  // Watches
  P('chronograph-classic-watch', 'Chronograph Classic Leather Watch', 'watches', 'Meridian', 219, 329, 4.8, 693, 'photo-1524592094714-0f0654e20314', ['featured', 'trending', 'deal'], { colors: ['Brown/Tan', 'Black'] }),
  P('pulse-smartwatch-s2', 'Pulse Smartwatch Series 2', 'watches', 'Pulse', 199, 279, 4.6, 2210, 'photo-1523275335684-37898b6baf30', ['bestseller', 'new', 'deal'], { colors: ['Black', 'Silver', 'Navy'] }),
  P('meridian-heritage-watch', 'Meridian Heritage Automatic Watch', 'watches', 'Meridian', 449, 599, 4.9, 356, 'photo-1547996160-81dfa63595aa', ['featured']),
  // Accessories
  P('voyager-backpack', 'Voyager Water-Resistant Backpack 25L', 'accessories', 'Voyager', 74, 109, 4.7, 1598, 'photo-1553062407-98eeb64c6a62', ['bestseller', 'trending'], { colors: ['Brown', 'Black', 'Olive'] }),
  P('aviator-sunglasses', "Men's Aviator Polarised Sunglasses", 'accessories', 'Meridian', 64, 99, 4.5, 845, 'photo-1572635196237-14b3f281503f', ['new', 'deal', 'mens']),
  P('leather-bifold-wallet', "Men's Leather Bifold Wallet", 'accessories', 'Voyager', 34, 54, 4.6, 2731, 'photo-1627123424574-724758594e93', ['bestseller', 'mens'], { colors: ['Brown', 'Black'] }),
  P('signature-eau-de-parfum', "Men's Signature Eau de Parfum 100ml", 'accessories', 'Atelier', 84, 120, 4.7, 1102, 'photo-1541643600914-78b084683601', ['featured', 'mens']),
  P('classic-baseball-cap', "Men's Classic Baseball Cap", 'accessories', 'Northline', 24, 39, 4.3, 664, 'photo-1588850561407-ed78c282e89b', ['new', 'mens'], { colors: ['Navy', 'Black', 'Stone'] }),
  // Home & lifestyle
  P('haven-3-seater-sofa', 'Haven 3-Seater Fabric Sofa', 'home-lifestyle', 'Haven', 899, 1299, 4.8, 289, 'photo-1555041469-a586c61ea9bc', ['featured', 'deal'], { colors: ['Grey', 'Navy', 'Beige'] }),
  P('lumen-table-lamp', 'Lumen Modern Table Lamp', 'home-lifestyle', 'Haven', 59, 89, 4.5, 517, 'photo-1507473885765-e6ed057f782c', ['new']),
  P('ergo-lounge-chair', 'Ergo Comfort Lounge Chair', 'home-lifestyle', 'Haven', 349, 499, 4.7, 402, 'photo-1592078615290-033ee584e267', ['trending', 'featured']),
  P('botanical-decor-set', 'Botanical Home Decor Set', 'home-lifestyle', 'Haven', 44, 69, 4.4, 733, 'photo-1485955900006-10f4d324d411', ['bestseller']),
  // Gaming
  P('pro-wireless-controller', 'Pro Wireless Game Controller', 'gaming', 'PlayForge', 69, 89, 4.8, 5120, 'photo-1606813907291-d86efa9b94db', ['bestseller', 'trending', 'deal'], { colors: ['White', 'Black'] }),
  P('strike-gaming-headset', 'Strike 7.1 Gaming Headset', 'gaming', 'PlayForge', 99, 149, 4.6, 1893, 'photo-1599669454699-248893623440', ['featured', 'deal']),
  P('vortex-gaming-pc', 'Vortex RTX Gaming PC — 32GB / 1TB', 'gaming', 'Vortex', 1599, 1999, 4.9, 274, 'photo-1587202372634-32705e3bf49c', ['featured', 'new']),
  P('immerse-vr-headset', 'Immerse VR Headset 4K', 'gaming', 'Immerse', 399, 499, 4.7, 956, 'photo-1622979135225-d2ba269cf1ac', ['new', 'trending', 'deal']),
];

export const byTag = (tag, n = 8) => products.filter((p) => p.tags.includes(tag)).slice(0, n);
export const brands = [...new Set(products.map((p) => p.brand))].sort();
export const money = (v) => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const discountPct = (p) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

export const heroSlides = [
  {
    eyebrow: 'New Season Collection', title: "Men's Fashion, Elevated",
    text: 'Tailoring, leather and street-ready essentials — up to 40% off this week only.',
    badge: 'Up to 40% OFF', image: img('photo-1507679799987-c73779587ccf', 1600),
    primary: { label: 'Shop Now', href: '/categories/mens-fashion/' },
    secondary: { label: 'Explore Collection', href: '/shop/' },
  },
  {
    eyebrow: 'Tech Fest Is Live', title: 'Flagship Tech, Honest Prices',
    text: 'Headphones, laptops and smartwatches from brands you trust — with free shipping over $75.',
    badge: 'Save up to $250', image: img('photo-1498049794561-7780e7231661', 1600),
    primary: { label: 'Shop Electronics', href: '/categories/electronics/' },
    secondary: { label: 'View Deals', href: '/deals/' },
  },
  {
    eyebrow: 'Gaming Arena', title: 'Level Up Your Setup',
    text: 'Controllers, headsets, VR and RTX PCs built for serious play.',
    badge: 'Hot Deals Daily', image: img('photo-1542751371-adc38448a05e', 1600),
    primary: { label: 'Shop Gaming', href: '/categories/gaming/' },
    secondary: { label: 'Explore Collection', href: '/shop/' },
  },
];

export const posts = [
  { slug: 'mens-wardrobe-essentials', category: "Men's Style", date: '2026-12-18', readTime: '5 min read', title: "10 Men's Wardrobe Essentials Every Man Should Own", excerpt: 'Build a sharp, versatile wardrobe with these timeless pieces — from the perfect white tee to a suit that fits like it was made for you.', image: img('photo-1488161628813-04466f872be2', 1200), body: ['A great wardrobe is not about owning more — it is about owning the right pieces that work together. Start with fit: a well-fitted plain t-shirt, dark slim jeans and clean white sneakers will carry you through most days.', 'Add structure with an Oxford shirt and a tailored blazer or suit for occasions that matter. A quality leather jacket and a classic watch finish almost any outfit.', 'Invest in fewer, better pieces. Natural fabrics, solid stitching and neutral colours outlast trends — and cost less per wear than fast fashion ever will.'] },
  { slug: 'choosing-wireless-headphones', category: 'Tech Guide', date: '2026-12-10', readTime: '6 min read', title: 'How to Choose Wireless Headphones in 2026', excerpt: 'Noise cancelling, battery life, codecs and comfort — what actually matters when buying your next pair of headphones.', image: img('photo-1505740420928-5e560c06d30e', 1200), body: ['Start with how you listen. Commuters need strong active noise cancelling; gym-goers need a secure fit and sweat resistance; desk workers should prioritise comfort and microphone quality.', 'Battery life of 30+ hours is now standard at mid-range prices. Look for multipoint Bluetooth so you can switch between laptop and phone without re-pairing.', 'Finally, try before you judge by specs alone — clamping force and ear-cup size decide whether you will still love them after a month.'] },
  { slug: 'gaming-setup-guide', category: 'Gaming', date: '2026-11-28', readTime: '7 min read', title: 'Build Your Dream Gaming Setup on Any Budget', excerpt: 'From a single controller upgrade to a full RTX battlestation — a step-by-step upgrade path that never wastes money.', image: img('photo-1542751371-adc38448a05e', 1200), body: ['Upgrade in the order you feel it: controller or mouse first, then headset, then display, then the PC itself. Each step improves every game you already own.', 'A 144Hz monitor is the single biggest visual upgrade most players can make, and prices have fallen sharply.', 'Leave room in the budget for comfort — a good chair and desk lighting matter more over long sessions than RGB everything.'] },
  { slug: 'smartwatch-buying-guide', category: 'Tech Guide', date: '2026-11-15', readTime: '4 min read', title: 'Smartwatch Buying Guide: Features Worth Paying For', excerpt: 'Health tracking, battery, apps and straps — separate the genuinely useful from the marketing noise.', image: img('photo-1523275335684-37898b6baf30', 1200), body: ['The best smartwatch is the one you will wear every day. Comfort, battery life of at least two days and reliable notifications beat a long feature list.', 'Health sensors are useful for trends — sleep, resting heart rate, workouts — but they are not medical devices.', 'Check strap compatibility: standard 20mm or 22mm straps let you change the look for a fraction of proprietary bands.'] },
  { slug: 'home-office-upgrades', category: 'Home & Lifestyle', date: '2026-11-02', readTime: '5 min read', title: '7 Home Office Upgrades That Pay for Themselves', excerpt: 'Chair, light, monitor height and the small things — a more comfortable, productive workspace without a full renovation.', image: img('photo-1496181133206-80ce9b88a853', 1200), body: ['Your chair and monitor height decide how your back feels at 6pm. Fix those first, then lighting: warm, indirect light reduces eye strain on long days.', 'A mechanical keyboard and a proper mouse are small purchases you touch thousands of times a day.', 'Finish with plants and one good lamp — a workspace you like looking at is one you will actually use.'] },
  { slug: 'watch-style-guide', category: 'Accessories', date: '2026-10-20', readTime: '5 min read', title: 'One Watch, Every Occasion: A Simple Style Guide', excerpt: 'Case size, strap choices and dial colours — how to pick a single watch that works with a suit and a t-shirt.', image: img('photo-1524592094714-0f0654e20314', 1200), body: ['Case size is personal: 38–42mm suits most wrists and slides under a shirt cuff. A clean dial with minimal text reads well at any distance.', 'A brown leather strap dresses down, black dresses up, and a metal bracelet does both. Swapping straps is the cheapest new-watch feeling there is.', 'Buy the best movement you can afford and service it — a good watch is a decade-long companion, not a seasonal accessory.'] },
];

export const reviewsPool = [
  { name: 'Ahmed R.', rating: 5, date: '2 weeks ago', text: 'Exactly as described and arrived faster than expected. Quality feels premium for the price — would buy again.' },
  { name: 'Daniel K.', rating: 5, date: '1 month ago', text: 'Great value. Packaging was solid, setup took minutes, and it has worked flawlessly since day one.' },
  { name: 'Usman S.', rating: 4, date: '1 month ago', text: 'Very happy overall. Delivery took a day longer than estimated, but the product itself is excellent.' },
  { name: 'Michael T.', rating: 5, date: '2 months ago', text: 'Second purchase from Devix Tech and both times the quality and support have been spot on.' },
];

export const faqs = [
  { q: 'How long does delivery take?', a: 'Standard delivery takes 2–5 business days. Orders over $75 ship free; otherwise a flat $6.95 shipping fee applies. Express options are shown at checkout where available.' },
  { q: 'What is your returns policy?', a: 'You can return any unused item within 30 days for a full refund. Start a return from the Contact page with your order number and we will email a prepaid label.' },
  { q: 'Is checkout secure? Is this a real payment?', a: 'This demo storefront does not process real payments. The checkout clearly labels payment as a demo — connect a gateway such as Stripe, PayPal or a local provider before taking live orders.' },
  { q: 'Do products come with a warranty?', a: 'Electronics include a minimum 12-month warranty unless stated otherwise on the product page. Fashion and home items are covered against manufacturing defects for 6 months.' },
  { q: 'Can I change or cancel my order?', a: 'Yes — contact us within 12 hours of ordering and we will amend or cancel it free of charge. After dispatch, our 30-day returns policy applies.' },
  { q: 'Do you ship internationally?', a: 'We currently ship nationwide, with international delivery rolling out to selected countries. Duties and taxes, where applicable, are calculated at checkout.' },
];
