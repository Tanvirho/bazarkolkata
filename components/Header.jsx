import React from 'react';
import { ShoppingCart, Search, User } from 'lucide-react';

export default function Header() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 py-4 px-8">
        <div className="max-w-450 mx-auto flex justify-between items-center">
          <div
            className="text-xl font-black tracking-tighter text-[#e8c99a] cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            BAZAR<span className="text-white">KOLKATA</span>
          </div>

          <nav className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-medium text-gray-400">
            <span className="hover:text-[#e8c99a] cursor-pointer transition-colors">
              Collection
            </span>
            <span className="hover:text-[#e8c99a] cursor-pointer transition-colors">
              About
            </span>
            <span className="hover:text-[#e8c99a] cursor-pointer transition-colors">
              Contact
            </span>
          </nav>

          <div className="flex items-center gap-6">
            <Search
              size={18}
              className="text-gray-400 hover:text-[#e8c99a] cursor-pointer transition-colors"
            />
            <div className="relative cursor-pointer group">
              <ShoppingCart
                size={18}
                className="group-hover:text-[#e8c99a] transition-colors"
              />
              <span className="absolute -top-2 -right-2 bg-[#e8c99a] text-black text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </div>
            <User
              size={18}
              className="text-gray-400 hover:text-white cursor-pointer"
            />
          </div>
        </div>
      </header>
    </>
  );
}
