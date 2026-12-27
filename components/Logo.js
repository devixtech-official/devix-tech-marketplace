
import Link from 'next/link';
import Image from 'next/image';

export default function Logo({ dark = false }) {
  return (
    <Link
      href="/"
      className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
      aria-label="Devix Tech Marketplace — home"
    >
      <span className="relative block h-11 w-11 shrink-0 sm:h-12 sm:w-12">
        <Image
          src={dark ? "/devix-logo-white.png" : "/devix-logo-navy.png"}
          alt="Devix Tech Logo"
          fill
          priority
          className="object-contain"
          sizes="48px"
        />
      </span>

      <span className={`min-w-0 whitespace-nowrap leading-none ${dark ? 'text-white' : 'text-navy'}`}>
        <span className="block text-lg font-bold tracking-tight sm:text-xl">
          Devix <span className={dark ? 'text-white/70' : 'text-navy-dark'}>Tech</span>
        </span>
        <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-white/60' : 'text-slate-400'}`}>
          Marketplace
        </span>
      </span>
    </Link>
  );
}
