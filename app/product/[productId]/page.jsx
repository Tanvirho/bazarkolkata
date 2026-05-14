'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation'; // Import the router
import ProductsDetails from '@/components/ProductsDetails';
import { ChevronRight, ArrowLeft } from 'lucide-react'; // Added ArrowLeft icon

export default function Page({ params }) {
  const { productId } = use(params); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const router = useRouter(); // Initialize the router

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product:', err);
        setLoading(false);
      });
  }, [productId]);

  return (
    <div className="bg-black min-h-screen w-full p-10 overflow-auto">
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[#f5ddba] hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium uppercase tracking-widest">Back to Results</span>
      </button>

      <nav className="mb-6">
        <h2 className="flex items-center gap-1 text-[#f5ddba] text-[12px] font-medium uppercase tracking-tight transition-colors">
          Home
          <ChevronRight size={14} className="text-[#f5ddba]" />
          Collection
          <ChevronRight size={14} className="text-[#f5ddba]" />
          <span className="text-white/60">
            {loading ? 'Loading...' : product?.category}
          </span>
        </h2>
      </nav>

      <ProductsDetails 
        productId={productId} 
        loading={loading} 
        product={product} 
      />
    </div>
  );
}