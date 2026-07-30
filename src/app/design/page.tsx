"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function DesignPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollerRef.current) {
      const amount = direction === 'left' ? -425 : 425;
      scrollerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const expertise = [
    { title: 'Interiors', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600' },
    { title: 'Lifestyle', img: 'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c49cf3ccd867acafe52a_szzqqt-tqqzzs.jpeg' },
    { title: 'Lighting', img: 'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c40cf036ef90a561fec2_uvbgqr-bxtzwv.jpeg' },
    { title: 'Art', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600' },
    { title: 'Furniture', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600' },
    { title: 'Furnishings', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600' },
    { title: 'Living Accessories', img: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&q=80&w=600' },
  ];

  const gallery = [
    { cat: 'Residence', title: 'Modern Living', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Architecture', title: 'Open Spaces', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Interior', title: 'Luxe details', img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Decor', title: 'Artistic Touch', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80&w=800' },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Entrance
      gsap.from(".hero-content > *", {
        y: 60,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "expo.out",
        delay: 0.5
      });

      // Scroll Fade
      gsap.utils.toArray('.scroll-fade').forEach((el: any) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-[#F4F7FA] text-[#1A1A1A] antialiased">
      <Header />
      
      {/* HERO SECTION */}
      <header className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2574"
            className="w-full h-full object-cover brightness-[0.7]" 
            alt="Luxury Interior Hero" 
          />
        </div>
        <div className="hero-content relative z-10 text-center text-white px-4 max-w-5xl mx-auto space-y-8">
          <p className="text-xs md:text-sm tracking-[0.4em] font-bold uppercase text-white/80">Sophisticated • Contemporary • Timeless</p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-luxury leading-none">DESIGN</h1>
          <div className="w-16 h-1 bg-white/30 mx-auto"></div>
          <p className="text-xl md:text-4xl font-luxury italic max-w-3xl mx-auto leading-relaxed text-white/90">
            "Thoughtfully-designed, powerful interiors change lives."
          </p>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </header>

      {/* PHILOSOPHY */}
      <section className="py-24 bg-white px-6 md:px-12 lg:px-20 scroll-fade">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="text-black/40 text-xs tracking-[0.3em] font-bold uppercase">The Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-luxury leading-tight text-[#1A1A1A]">
              Integrates creativity, <br /> <span className="italic text-gray-500">passion & expertise</span>
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <p>
                Abhisarga Designs integrates creativity, passion, research and expertise to design a complete
                ecosystem of all that is fine and grand. We are a unique expression of individualism; not boxed
                in any one definition of style, not compartmentalised into seasonal trends.
              </p>
              <p>
                We are committed to achieving design solutions that enrich and empower individuals, teams, and
                communities through never losing focus of the human experience of space.
              </p>
            </div>
          </div>
          <div className="relative aspect-[3/4] lg:aspect-square scroll-fade">
            <div className="absolute inset-0 bg-gray-100 rounded-3xl transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl transform -rotate-3 transition-transform hover:rotate-0 duration-700"
              alt="Design Philosophy"
            />
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="py-24 bg-[#F4F7FA] px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 scroll-fade">
            <span className="text-black/40 text-xs tracking-[0.3em] font-bold uppercase">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-luxury">A Complete <span className="italic text-gray-500">Ecosystem</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, i) => (
              <div key={i} className="scroll-fade group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-lg cursor-pointer">
                <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
                <div className="absolute inset-0 bg-black/40 transition-opacity duration-500 group-hover:bg-black/20 flex items-center justify-center">
                  <span className="text-white font-luxury text-2xl tracking-widest uppercase border-b border-transparent group-hover:border-white pb-1 transition-all text-center px-4">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 bg-[#111] text-white overflow-hidden scroll-fade">
        <div className="max-w-full px-4 md:px-8 space-y-12">
          <div className="flex items-end justify-between max-w-7xl mx-auto">
            <div>
              <span className="text-white/40 text-xs tracking-[0.3em] font-bold uppercase">Portfolio</span>
              <h2 className="text-4xl md:text-6xl font-luxury mt-2">Design <span className="italic text-gray-500">Gallery</span></h2>
            </div>
            <div className="flex gap-4">
              <button onClick={() => scroll('left')} className="p-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all">←</button>
              <button onClick={() => scroll('right')} className="p-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all">→</button>
            </div>
          </div>
          <div className="relative">
            <div ref={scrollerRef} className="flex gap-6 overflow-x-auto no-scrollbar pb-12 px-4 md:px-20 snap-x snap-mandatory">
              {gallery.map((item, i) => (
                <div key={i} className="min-w-[300px] md:min-w-[400px] aspect-[3/4] rounded-2xl overflow-hidden relative group snap-center border border-white/10 shadow-2xl bg-[#1A1A1A]">
                  <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-white/60 mb-2">{item.cat}</p>
                      <h3 className="text-2xl font-luxury text-white">{item.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
