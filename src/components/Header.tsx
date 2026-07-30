"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Construction', href: '/construction' },
    { name: 'Development', href: '/development' },
    { name: 'Marquee Properties', href: '/marquee' },
    { name: 'Architecture', href: '/architecture' },
    { name: 'Design', href: '/design' },
    { name: 'Management', href: '/management' },
  ];

  return (
    <>
      <div className="fixed top-4 left-4 md:top-8 md:left-8 z-[60]">
        <Link href="/" className="text-xl md:text-2xl font-luxury font-bold tracking-widest text-[#000000] hover:opacity-70 transition-opacity">
          ABHISARGA
        </Link>
      </div>

      <div className="fixed top-4 right-4 md:top-8 md:right-8 z-[99] flex flex-col gap-3 md:gap-4">
        <button 
          onClick={toggleMenu}
          className={`w-10 h-10 md:w-12 md:h-12 backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-300 group ${isOpen ? 'bg-black' : 'bg-black/10 hover:bg-black'}`}
        >
          <div className="flex flex-col gap-1">
            <span className={`h-0.5 w-5 md:w-6 transition-all duration-300 ${isOpen ? 'bg-white rotate-45 translate-y-1.5' : 'bg-black group-hover:bg-white'}`}></span>
            <span className={`h-0.5 w-3 md:w-4 self-end transition-all duration-300 ${isOpen ? 'opacity-0' : 'bg-black group-hover:bg-white'}`}></span>
            <span className={`h-0.5 w-5 md:w-6 transition-all duration-300 ${isOpen ? 'bg-white -rotate-45 -translate-y-1.5' : 'bg-black group-hover:bg-white'}`}></span>
          </div>
        </button>

        <button
          onClick={() => window.open('https://maps.google.com/?q=52/123+Basement+C+R+Park+Chittaranjan+Park+New+Delhi+110019','_blank')}
          className="w-10 h-10 md:w-12 md:h-12 bg-black/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black transition-all group"
        >
          <MapPin className="w-4 h-4 md:w-5 md:h-5 text-black group-hover:text-white" />
        </button>
      </div>

      <div className={`fixed inset-0 bg-white z-50 transition-transform duration-700 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} overflow-y-auto`}>
        <div className="min-h-full flex flex-col items-center justify-center gap-6 md:gap-8 py-20">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`nav-link text-3xl md:text-6xl font-luxury transition-all text-center px-4 uppercase hover:text-black ${pathname === link.href ? 'text-black font-bold' : 'text-black/30'}`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="mt-8 md:mt-12 flex gap-8">
            <a href="#" className="text-black/40 hover:text-black transition-colors font-bold tracking-widest text-xs md:text-sm uppercase">Instagram</a>
            <a href="#" className="text-black/40 hover:text-black transition-colors font-bold tracking-widest text-xs md:text-sm uppercase">Linkedin</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
