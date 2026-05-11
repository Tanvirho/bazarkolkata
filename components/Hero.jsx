'use client';
import React from 'react';
import { ChevronDown } from 'lucide-react';

const scrollToShop = () => {
  productSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070"
          className="w-full h-full object-cover opacity-40"
          alt="Background"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10">
        <p className="text-[#e8c99a] text-[10px] md:text-[12px] tracking-[0.5em] uppercase mb-4 animate-pulse">
          Est. 2026 | Premium Quality
        </p>
        <h1 className="text-6xl md:text-8xl font-serif text-white mb-8 leading-tight tracking-tighter">
          Premium Choice
          <br />
          <span className="italic text-[#e8c99a] font-light">BazarKolkata</span>
        </h1>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToShop}
            className="bg-[#e8c99a] text-black px-12 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all duration-500 shadow-2xl"
          >
            Explore Collection
          </button>
          <button className="border border-white/30 backdrop-blur-md px-12 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
            Our Story
          </button>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer text-[#e8c99a]"
        onClick={scrollToShop}
      >
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
