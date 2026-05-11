"use client";
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Product from '@/components/Product';
import React from 'react';

export default function Home() {
  
  return (
    <div className="bg-[#00070d] text-white min-h-screen font-sans selection:bg-[#e8c99a] selection:text-black">
      <Header />
      <Hero />
      <Product />
      <Footer />
    </div>
  );
}
