'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import Link from 'next/link';

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const productSectionRef = useRef(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        // ২ বার ডেটা রিপিট করছি যাতে শপটি পূর্ণ দেখায়
        const massiveData = [...data, ...data];
        setProducts(massiveData);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <main ref={productSectionRef} className="max-w-[1800px] mx-auto px-6 py-24">
      <div className="flex flex-col mb-16 gap-2 border-l-2 border-[#e8c99a] pl-6">
        <h2 className="text-3xl font-serif italic text-white/90">
          New Arrivals
        </h2>
        <p className="text-gray-500 text-[10px] uppercase tracking-[0.4em]">
          Exclusively crafted for you
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-16">
        {loading ? (
          <div className="col-span-full text-center py-20">
            <p className="text-[#e8c99a] animate-pulse tracking-[0.5em] uppercase text-[10px]">
              Authenticating Luxury...
            </p>
          </div>
        ) : (
          products.map((product, index) => (
            <Link href={`/product/${product.id}`} key={index}>
              <div className="group flex flex-col bg-transparent">
                {/* Image Container */}
                <div className="relative aspect-[3/4] bg-[#0d0d0d] overflow-hidden mb-4 rounded-sm border border-white/5 transition-all duration-700 hover:border-[#e8c99a]/30">
                  <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-8 mix-blend-lighten opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />

                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                  <button className="bg-white text-black p-3 rounded-full hover:bg-[#e8c99a] transition-all transform hover:scale-110">
                    <ShoppingCart size={16} />
                  </button>
                  <button className="bg-white/10 backdrop-blur-md text-white p-3 rounded-full hover:bg-white hover:text-black transition-all">
                    <Heart size={16} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="px-1">
                <h3 className="text-[10px] text-gray-400 font-medium uppercase tracking-tight line-clamp-1 group-hover:text-white transition-colors mb-2">
                  {product.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#e8c99a] tracking-tighter">
                    ${product.price}
                  </span>
                  <div className="flex items-center gap-1 opacity-50">
                    <Star size={8} fill="#e8c99a" className="text-[#e8c99a]" />
                    <span className="text-[8px] font-bold text-white">
                      {product.rating?.rate}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            </Link >
          ))
        )}
      </div>
    </main>
  );
}
