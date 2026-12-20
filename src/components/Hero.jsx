import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/banners';

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prev = () =>
    setCurrent((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setCurrent((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative w-full h-[260px] sm:h-[340px] md:h-[420px] lg:h-[480px] overflow-hidden bg-[#131921] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured promotions"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r ${slide.accent}`}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14 lg:px-20 max-w-2xl text-white pb-12">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight drop-shadow">
              {slide.title}
            </h1>
            <p className="mt-2 sm:mt-3 text-sm sm:text-lg text-gray-100 drop-shadow">
              {slide.subtitle}
            </p>
            <Link
              to={slide.link}
              className="mt-4 sm:mt-6 w-fit rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#0f1111] shadow transition"
            >
              {slide.cta}
            </Link>
          </div>
        </div>
      ))}

      {/* Bottom fade into page background */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 sm:h-36 bg-gradient-to-t from-gray-200 via-gray-200/60 to-transparent"
        aria-hidden="true"
      />

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 top-1/3 z-20 flex h-12 w-10 items-center justify-center rounded border border-transparent hover:border-white/70 bg-black/20 hover:bg-black/40 text-white transition cursor-pointer"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 top-1/3 z-20 flex h-12 w-10 items-center justify-center rounded border border-transparent hover:border-white/70 bg-black/20 hover:bg-black/40 text-white transition cursor-pointer"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-14 sm:bottom-20 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === current ? 'w-6 bg-[#ff9900]' : 'w-2 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
