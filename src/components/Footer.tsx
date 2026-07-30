import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] border-t border-white/5 py-20 md:py-32 px-6 md:px-8 text-white w-full overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 md:gap-16">
        
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-luxury tracking-widest text-white uppercase">ABHISARGA</h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs font-medium">
            Ultra-premium developments, bespoke architecture, and evolved design solutions across global
            capitals.
          </p>
          <div className="flex gap-4 pt-4">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all">
              <span className="text-[10px] font-bold">TW</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all">
              <span className="text-[10px] font-bold">LN</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase">CONNECT</h4>
          <div className="space-y-4">
            <div className="flex flex-col space-y-2">
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
                An Ojas Venture
              </span>
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
                Address
              </span>
              <p className="text-sm text-white/60 leading-relaxed font-medium">
                One Horizon Center, Golf Course Road,<br />
                DLF Phase 5, Sector 43,<br />
                Gurugram, Haryana 122002, India
              </p>
            </div>

            <div className="flex flex-col space-y-2 pt-2">
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Email</span>
              <a href="mailto:contact@abhisarga.com" className="text-sm text-white/60 hover:text-white transition-colors font-bold uppercase">
                contact@abhisarga.com
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase">SECTIONS</h4>
          <ul className="space-y-4">
            <li><Link href="/construction" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Construction</Link></li>
            <li><Link href="/development" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Development</Link></li>
            <li><Link href="/marquee" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Marquee</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase">EXPERTISE</h4>
          <ul className="space-y-4">
            <li><Link href="/architecture" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Architecture</Link></li>
            <li><Link href="/design" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Design</Link></li>
            <li><Link href="/management" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Mgmt</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase">LEGAL</h4>
          <ul className="space-y-4">
            <li><Link href="/privacy" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Privacy</Link></li>
            <li><Link href="/terms" className="text-sm text-white/40 hover:text-white transition-colors font-bold uppercase">Terms</Link></li>
            <li className="pt-6 border-t border-white/10">
              <span className="text-[10px] tracking-widest text-white/20 uppercase font-bold">
                © 2024 ABHISARGA GROUP.<br />
                <span className="text-white/40">BEYOND BENCHMARKS.</span>
              </span>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
