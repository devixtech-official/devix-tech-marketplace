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
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const go = (dir) => setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8" aria-label="Featured promotions"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative overflow-hidden rounded-[2rem] bg-navy-dark shadow-[0_40px_80px_-45px_rgba(10,48,72,.7)]">
        {heroSlides.map((slide, i) => (
          <div key={slide.title} aria-hidden={i !== index}
            className={`transition-opacity duration-700 ${i === index ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'}`}>
            <Image src={slide.image} alt="" fill priority={i === 0} sizes="1280px" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/65 to-navy-dark/10" />
            <div className="relative flex min-h-[420px] flex-col justify-center px-6 py-14 sm:min-h-[480px] sm:px-12 lg:px-16">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                <Flame className="size-3.5" aria-hidden="true" /> {slide.badge}
              </span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">{slide.eyebrow}</p>
              <h1 className="mt-2 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">{slide.title}</h1>
              <p className="mt-4 max-w-lg text-lg leading-8 text-white/85">{slide.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={slide.primary.href} tabIndex={i === index ? 0 : -1}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy-dark transition hover:bg-mist">
                  {slide.primary.label} <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
                <Link href={slide.secondary.href} tabIndex={i === index ? 0 : -1}
                  className="inline-flex items-center rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
                  {slide.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-6 right-6 flex items-center gap-2 sm:right-10">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide"
            className="grid size-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-navy-dark">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide"
            className="grid size-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-navy-dark">
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="absolute bottom-7 left-6 flex gap-2 sm:left-12 lg:left-16" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, i) => (
            <button key={s.title} type="button" role="tab" aria-selected={i === index} aria-label={`Slide ${i + 1}: ${s.title}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'}`} />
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
      const end = new Date(); end.setHours(23, 59, 59, 999); // deals refresh daily
      const ms = Math.max(0, end - new Date());
      setLeft({
        h: Math.floor(ms / 3600000), m: Math.floor(ms / 60000) % 60, s: Math.floor(ms / 1000) % 60,
      });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  const cell = (v, label) => (
    <span className="flex flex-col items-center rounded-2xl bg-white px-3.5 py-2.5 shadow-sm sm:px-5">
      <span className="text-2xl font-bold tabular-nums text-navy-dark sm:text-3xl">{v === null ? '--' : String(v).padStart(2, '0')}</span>
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">{label}</span>
    </span>
  );
  return (
    <div className="flex items-center gap-2 sm:gap-3" aria-label="Time left for today's deals">
      {cell(left?.h, 'Hours')}<span className="text-xl font-bold text-navy">:</span>
      {cell(left?.m, 'Minutes')}<span className="text-xl font-bold text-navy">:</span>
      {cell(left?.s, 'Seconds')}
    </div>
  );
}
