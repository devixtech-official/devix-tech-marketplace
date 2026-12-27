
import Link from 'next/link';
import Image from 'next/image';

export default function Logo({ dark = false }) {
  return (
    <Link
      href="/"
      className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
      aria-label="Devix Tech Marketplace — home"
    >
      <span
        className={`relative block shrink-0 overflow-hidden ${
          dark
            ? 'h-11 w-[52px] rounded-xl bg-white sm:h-12 sm:w-[58px]'
            : 'h-10 w-[46px] sm:h-11 sm:w-[50px]'
        }`}
        aria-hidden="true"
      >
        <Image
          src="/logo.png"
          alt=""
          width={960}
          height={960}
          priority={!dark}
          className="absolute max-w-none"
          style={
            dark
              ? { width: 76, height: 76, left: -10, top: -14 }
              : { width: 76, height: 76, left: -14, top: -16 }
          }
        />
      </span>

      <span
        className={`min-w-0 leading-none ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        <span className="block whitespace-nowrap text-lg font-bold tracking-tight sm:text-xl">
          Devix{' '}
          <span className={dark ? 'text-white/70' : 'text-navy-dark'}>
            Tech
          </span>
        </span>

        <span
          className={`mt-0.5 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em] ${
            dark ? 'text-white/60' : 'text-slate-400'
          }`}
        >
          Marketplace
        </span>
      </span>
    </Link>
  );
}
