"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ArchitecturePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const expertise = [
    { id: '01', title: 'Ideation and Concept' },
    { id: '02', title: 'Visualisation and Functionality' },
    { id: '03', title: 'Space, Light and Sustainability' },
    { id: '04', title: 'Material and Building Technology' },
    { id: '05', title: 'Master Planning' },
    { id: '06', title: 'Architectural Drawings and Digital Design' },
    { id: '07', title: 'Landscape Design' },
  ];

  const gallery = [
    'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
    'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6cc47d88115513794_architecture2.jpg',
    'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6bbe6ace46cec6e18_architecture3.jpg'
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Entrance
      gsap.from(".hero-text", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5
      });

      // Scroll animations
      gsap.utils.toArray('.scroll-fade').forEach((el: any) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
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
    <main ref={containerRef} className="min-h-screen bg-[#F4F7FA] text-[#1A1A1A] w-full antialiased">
      <Header />
      
      <div className="pt-32 pb-20 px-6 md:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 mb-16 md:mb-32">
          {/* Left Column */}
          <div className="space-y-8">
            <h1 className="hero-text text-5xl md:text-8xl font-luxury mb-8 md:mb-12">Architecture</h1>
            <p className="hero-text text-xl md:text-3xl font-luxury italic mb-6 md:mb-8">"From Concept to Delivery"</p>
            <p className="hero-text text-[#4A4F55] leading-relaxed text-base md:text-lg mb-6 md:mb-8 font-medium">
              Creative and technical personnel breathe life into each of its projects. Each building is
              distinct, evolved, symbolic and urbane.
            </p>
            <p className="hero-text text-[#7A8087] leading-relaxed italic border-l-2 border-black pl-6">
              A multidisciplinary comprehensive contextual approach, and a pioneering artistic judgement make
              Abhisarga an international player with aspirational appeal.
            </p>
            <div className="scroll-fade aspect-video bg-white rounded-3xl overflow-hidden mt-8 md:mt-12 border border-[#E6ECF2] shadow-xl">
              <img 
                src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f605f17176c814336a_architecture1.jpg"
                className="w-full h-full object-cover" 
                alt="Architectural Process" 
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <h2 className="text-xs tracking-[0.3em] md:tracking-[0.5em] uppercase mb-8 md:mb-12 font-bold opacity-60 scroll-fade">Technical Expertise</h2>
            <div className="grid grid-cols-1 gap-4">
              {expertise.map((item) => (
                <div 
                  key={item.id} 
                  className="scroll-fade p-6 md:p-8 bg-white border border-[#E6ECF2] rounded-2xl hover:bg-black hover:text-white transition-all group flex items-center justify-between cursor-pointer shadow-lg"
                >
                  <div className="flex items-center gap-4 md:gap-6">
                    <span className="text-sm font-bold opacity-30 group-hover:opacity-100">{item.id}</span>
                    <span className="text-lg md:text-xl font-luxury">{item.title}</span>
                  </div>
                  <svg 
                    className="w-5 h-5 md:w-6 md:h-6 transform translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <section className="mt-20 scroll-fade">
          <h3 className="text-3xl md:text-4xl font-luxury mb-8 md:mb-12">Blueprints & Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {gallery.map((img, i) => (
              <div key={i} className="aspect-square bg-white rounded-2xl overflow-hidden border border-[#E6ECF2] shadow-xl group">
                <img 
                  src={img}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" 
                  alt="Architecture Gallery" 
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
