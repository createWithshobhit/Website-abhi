"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ManagementPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const portfolio = [
    'Luxury Hospitality',
    'Coveted Retail',
    'Marquee Residential',
    'Prime Commercial'
  ];

  const specialisations = [
    'Tenant Identification, Transition, Retention and Satisfaction',
    'Contracting and Engineering Services',
    'Design and Furniture Support',
    'Repair, Maintenance and Upgrade',
    'Security, Housekeeping and Common Area Management',
    'Sustainability Programs',
    'Due diligence, Paperwork and Negotiation',
    'Taxation and Legal Support'
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5
      });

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-24 items-end mb-16 md:mb-32">
          <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-luxury leading-tight">Property Management</h1>
          <p className="hero-text text-lg md:text-xl text-[#4A4F55] pb-4 leading-relaxed italic font-medium border-l-4 border-black pl-6 md:pl-8">
            ASC is a premier Property Management Company offering all-encompassing services across diverse real estate sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-16 mb-16 md:mb-32">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-8 scroll-fade">
            <h3 className="text-xs tracking-[0.4em] uppercase font-bold opacity-60">The Portfolio</h3>
            <div className="space-y-4">
              {portfolio.map((item) => (
                <div key={item} className="text-2xl md:text-3xl font-luxury border-b border-[#E6ECF2] pb-4 hover:text-black transition-colors cursor-default">
                  {item}
                </div>
              ))}
            </div>
            <p className="text-[#7A8087] text-sm italic pt-8 border-t border-[#E6ECF2]">
              Best in alternative asset management with solutions to optimise gains.
            </p>
          </div>

          {/* Specialisations Card */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl border border-[#E6ECF2] shadow-2xl scroll-fade">
            <h3 className="text-xs tracking-[0.4em] uppercase mb-8 md:mb-12 font-bold opacity-60">Specialisations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
              {specialisations.map((spec, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <svg className="w-5 h-5 text-black mt-1 flex-shrink-0 group-hover:scale-125 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="leading-snug font-bold text-sm uppercase tracking-tight">{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Goal Section */}
        <div className="scroll-fade p-8 md:p-16 bg-[#1A1A1A] rounded-3xl border border-white/10 shadow-2xl text-white">
          <h4 className="text-3xl md:text-4xl font-luxury mb-8">The ASC Goal</h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
            <p className="text-white/80 leading-relaxed text-base md:text-lg font-light">
              Our approach is focussed on acquiring high-value assets and exceeding performance through operational improvements. <span className="text-white font-bold">Long-term goal is to assure quality</span> for our investors.
            </p>
            <div className="space-y-6">
              <p className="text-white/40 leading-relaxed text-sm md:text-base">
                Highly specialized network of investment professionals and vertically integrated services.
              </p>
              <button className="px-8 py-4 bg-white text-black hover:bg-zinc-200 transition-all rounded-lg font-bold tracking-widest uppercase text-xs shadow-xl">Consult with ASC</button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
