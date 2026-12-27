
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { heroSlides } from '@/lib/data';

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || heroSlides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir) => {
    setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length);
  };

  return (
    <section
      className="mx-auto w-full max-w-7xl min-w-0 px-3 pt-4 sm:px-6 sm:pt-6 lg:px-8"
      aria-label="Featured promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-w-0 overflow-hidden rounded-2xl bg-navy-dark shadow-[0_40px_80px_-45px_rgba(10,48,72,.7)] sm:rounded-[2rem]">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.title}
            aria-hidden={i !== index}
            className={`transition-opacity duration-700 ${
              i === index
                ? 'relative opacity-100'
                : 'pointer-events-none absolute inset-0 opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="(max-width: 640px) 100vw, 1280px"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/75 to-navy-dark/20" />

            <div className="relative flex min-h-[390px] flex-col justify-center px-4 pb-20 pt-9 sm:min-h-[480px] sm:px-12 sm:py-14 lg:px-16">
              <span className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white sm:gap-2 sm:text-xs">
                <Flame className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{slide.badge}</span>
              </span>

              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70 sm:mt-5 sm:text-sm sm:tracking-[0.2em]">
                {slide.eyebrow}
              </p>

              <h1 className="mt-2 max-w-xl break-words text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-white/85 sm:mt-4 sm:text-lg sm:leading-8">
                {slide.text}
              </p>

              <div className="mt-5 flex max-w-full flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
                <Link
                  href={slide.primary.href}
                  tabIndex={i === index ? 0 : -1}
                  className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-semibold text-navy-dark transition hover:bg-mist sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  {slide.primary.label}
                  <ArrowRight className="size-4 shrink-0 sm:size-5" aria-hidden="true" />
                </Link>

                <Link
                  href={slide.secondary.href}
                  tabIndex={i === index ? 0 : -1}
                  className="inline-flex max-w-full items-center justify-center rounded-full border border-white/50 px-4 py-3 text-xs font-semibold text-white transition hover:bg-white/10 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  {slide.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-4 right-3 flex items-center gap-1.5 sm:bottom-6 sm:right-10 sm:gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="grid size-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-navy-dark sm:size-10"
          >
            <ChevronLeft className="size-4 sm:size-5" />
          </button>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="grid size-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-navy-dark sm:size-10"
          >
            <ChevronRight className="size-4 sm:size-5" />
          </button>
        </div>

        <div
          className="absolute bottom-5 left-4 flex max-w-[45%] gap-1.5 sm:bottom-7 sm:left-12 sm:gap-2 lg:left-16"
          role="tablist"
          aria-label="Choose slide"
        >
          {heroSlides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.title}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-7 bg-white sm:w-8' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Countdown() {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const tick = () => {
      const end = new Date();
      end.setHours(23, 59, 59, 999);

      const ms = Math.max(0, end - new Date());

      setLeft({
        h: Math.floor(ms / 3600000),
        m: Math.floor(ms / 60000) % 60,
        s: Math.floor(ms / 1000) % 60,
      });
    };

    tick();
    const timer = setInterval(tick, 1000);

    return () => clearInterval(timer);
  }, []);

  const cell = (value, label) => (
    <span className="flex min-w-0 flex-col items-center rounded-xl bg-white px-2.5 py-2 shadow-sm sm:rounded-2xl sm:px-5 sm:py-2.5">
      <span className="text-xl font-bold tabular-nums text-navy-dark sm:text-3xl">
        {value === null ? '--' : String(value).padStart(2, '0')}
      </span>
      <span className="text-[8px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px] sm:tracking-widest">
        {label}
      </span>
    </span>
  );

  return (
    <div
      className="flex min-w-0 items-center gap-1.5 sm:gap-3"
      aria-label="Time left for today's deals"
    >
      {cell(left?.h ?? null, 'Hours')}
      <span className="text-base font-bold text-navy sm:text-xl">:</span>
      {cell(left?.m ?? null, 'Minutes')}
      <span className="text-base font-bold text-navy sm:text-xl">:</span>
      {cell(left?.s ?? null, 'Seconds')}
    </div>
  );
}
