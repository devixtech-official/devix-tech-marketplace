/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // fully static — deployable to Cloudflare Pages / any static host
  trailingSlash: true,
  images: {
    unoptimized: true, // required for static export
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};
export default nextConfig;
