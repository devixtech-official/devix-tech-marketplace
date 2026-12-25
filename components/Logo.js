import Link from 'next/link';
import Image from 'next/image';

// Official Devix Tech logo — exact supplied file (public/logo.png), unmodified
// artwork/proportions/colors. Uniformly scaled and clipped only to remove the
// source image's white padding at display size. White tile on dark surfaces.
export default function Logo({ dark = false }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Devix Tech Marketplace — home">
      <span className={`relative block shrink-0 overflow-hidden ${dark ? 'h-12 w-[58px] rounded-xl bg-white' : 'h-11 w-[50px]'}`} aria-hidden="true">
        <Image src="/logo.png" alt="" width={960} height={960} priority={!dark} className="absolute max-w-none"
          style={dark ? { width: 76, height: 76, left: -10, top: -14 } : { width: 76, height: 76, left: -14, top: -16 }} />
      </span>
      <span className={`leading-none ${dark ? 'text-white' : 'text-navy'}`}>
        <span className="block text-xl font-bold tracking-tight">Devix <span className={dark ? 'text-white/70' : 'text-navy-dark'}>Tech</span></span>
        <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-white/60' : 'text-slate-400'}`}>Marketplace</span>
      </span>
    </Link>
  );
}
