import React from 'react';
import { ShieldCheck, Truck, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080808] py-24 px-6 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
        <div className="space-y-4 group">
          <ShieldCheck
            className="text-[#e8c99a] mx-auto md:mx-0 group-hover:scale-110 transition-transform"
            size={24}
          />
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em]">
            Authenticity Guaranteed
          </h4>
          <p className="text-[10px] text-gray-500 leading-relaxed">
            Directly sourced from global artisan partners. Hand-verified for the
            Bazar Kolkata standard.
          </p>
        </div>
        <div className="space-y-4 group">
          <Truck
            className="text-[#e8c99a] mx-auto md:mx-0 group-hover:scale-110 transition-transform"
            size={24}
          />
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em]">
            Priority Logistics
          </h4>
          <p className="text-[10px] text-gray-500 leading-relaxed">
            Complimentary white-glove shipping on all premium orders. Tracked to
            your door.
          </p>
        </div>
        <div className="space-y-4 group">
          <Zap
            className="text-[#e8c99a] mx-auto md:mx-0 group-hover:scale-110 transition-transform"
            size={24}
          />
          <h4 className="text-[11px] font-bold uppercase tracking-[0.3em]">
            24/7 Digital Concierge
          </h4>
          <p className="text-[10px] text-gray-500 leading-relaxed">
            Our dedicated client advisors are available around the clock for
            style consultations.
          </p>
        </div>
      </div>
      <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[10px] font-black tracking-tighter text-[#e8c99a]">
          BAZAR<span className="text-white">KOLKATA</span>
        </div>
        <p className="text-[8px] text-gray-700 uppercase tracking-[0.6em]">
          © 2026 BAZAR KOLKATA ELITE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
