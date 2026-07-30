"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WebGLSlider from '@/components/WebGLSlider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ConstructionPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const shlokaSlides = [
    "https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da3cf70e57134ea792_sloka%20amenities.jpg",
    "https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da0e98731ab9f579bb_sloka%20neighbourhood.jpg",
    "https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da8f783f39213c9d74_sloka%20location.jpg"
  ];

  const pravahSlides = [
    "https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c15115df533524a2d1_pravh%20slide-1.jpg",
    "https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c0fb12cb9d20eb6517_pamenities%20(1).jpg",
    "https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b7407adeb06040c47150_pconnectivity.jpg"
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Entrance Animations with Hopping Ball
      const heroLine = document.querySelector('.hero-line');
      const heroBall = document.getElementById('hero-ball-construction');
      if (heroLine && heroBall) {
        const text = (heroLine as HTMLElement).innerText;
        (heroLine as HTMLElement).innerHTML = '';
        const chars = text.split('').map(char => {
          const span = document.createElement('span');
          span.innerText = char;
          span.className = 'anim-char inline-block opacity-0';
          heroLine.appendChild(span);
          return span;
        });

        const tlHero = gsap.timeline({ delay: 0.5 });
        gsap.set(heroBall, { opacity: 1, scale: 0, xPercent: -50, yPercent: -50 });
        
        chars.forEach((char, i) => {
          const rect = char.getBoundingClientRect();
          const targetX = rect.left + rect.width / 2;
          const targetY = rect.bottom - 10;
          
          if (i === 0) {
            tlHero.set(heroBall, { left: targetX - 40, top: targetY });
            tlHero.to(heroBall, { scale: 1, duration: 0.4, ease: "back.out" });
          } else {
            tlHero.to(heroBall, { left: targetX, top: targetY, duration: 0.25 });
            tlHero.to(heroBall, { top: targetY - 30, duration: 0.12, ease: "circ.out" }, "<");
            tlHero.to(heroBall, { top: targetY, duration: 0.12, ease: "power2.in" }, ">");
          }
          tlHero.to(char, { opacity: 1, duration: 0.05 }, ">-0.05");
        });
        tlHero.to(heroBall, { scale: 0, duration: 0.4, ease: "back.in" });
      }

      // Section Fade-ins
      gsap.utils.toArray('.scroll-fade').forEach((section: any) => {
        gsap.from(section, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          }
        });
      });

      // Sticky Section Stacking Logic
      const stickyHeros = gsap.utils.toArray('.sticky-hero');
      stickyHeros.forEach((hero: any, i) => {
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          pin: true,
          pinSpacing: false,
          zIndex: (i + 1) * 5,
        } as any);
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="w-full relative bg-[#F4F7FA] text-[#1A1A1A] antialiased">
      <Header />
      
      {/* 1. MAIN HERO */}
      <div className="sticky-hero relative h-[100dvh] w-full z-0 overflow-hidden bg-black">
        <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3fde29fa729cbf36888_abhisarga%201.jpg" alt="Main Hero" className="absolute inset-0 w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div id="hero-ball-construction" className="fixed w-6 h-6 bg-white rounded-full z-[60] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 sm:p-12 lg:p-20 z-10">
          <div className="max-w-7xl mx-auto">
            <h1 className="hero-line text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-luxury mb-4 text-white leading-none select-none">CONSTRUCTION</h1>
            <div className="pl-4 border-l-2 border-white/40">
              <p className="text-2xl md:text-5xl font-luxury italic text-white mb-2">Evolved Landmarks.</p>
              <p className="text-label text-white/70">Masterpieces in Steel & Concrete</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SHLOKA PROJECT */}
      <div className="relative w-full z-10 bg-white">
        <div className="sticky-hero relative h-[100dvh] w-full z-10 bg-gray-900 overflow-hidden">
          <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3fde29fa729cbf36888_abhisarga%201.jpg" alt="Shloka Hero" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-8 sm:p-12 lg:p-20 z-10">
            <div className="max-w-7xl mx-auto">
              <span className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/20 text-xs tracking-[0.3em] font-bold uppercase bg-white/10 text-white backdrop-blur-md">Completed & Delivered</span>
              <h2 className="text-6xl md:text-8xl font-luxury text-white mb-2">SHLOKA</h2>
              <div className="pl-4 border-l-2 border-white/40">
                <p className="text-xl md:text-3xl text-white/80 italic font-luxury">Banjara Hills, Hyderabad</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative py-24 bg-white z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center scroll-fade">
              <div className="space-y-6">
                <span className="text-label text-black/40">01 / The Location</span>
                <h3 className="text-3xl md:text-4xl font-luxury">Ideally <br /><span className="italic text-gray-500">Located</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">Abhisarga’s project at Banjara Hills unveils in the form of Shloka — a landmark ORC. Once, lush green wooded hills that housed Hyderabad’s royalty, Banjara Hills is the preferred destination to live and work.</p>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da8f783f39213c9d74_sloka%20location.jpg" alt="Location" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center scroll-fade">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da0e98731ab9f579bb_sloka%20neighbourhood.jpg" alt="Neighbourhood" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-6">
                <span className="text-label text-black/40">02 / The Neighbourhood</span>
                <h3 className="text-3xl md:text-4xl font-luxury">Global <br /><span className="italic text-gray-500">Brands</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">Located in the heart of the city, Banjara Hills has evolved as one of the most lucrative commercial hot spots. Shloka is favourably located near ace hospitality brands like Hyatt & Taj.</p>
                <div className="flex flex-wrap gap-2 pt-4">
                  {['Hyatt', 'Taj', 'Armani'].map(brand => (
                    <span key={brand} className="px-3 py-1 bg-gray-100 rounded text-xs font-bold uppercase tracking-wider text-gray-600">{brand}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center scroll-fade">
              <div className="space-y-6 order-2 lg:order-1">
                <span className="text-label text-black/40">03 / Amenities</span>
                <h3 className="text-3xl md:text-4xl font-luxury">Modern <br /><span className="italic text-gray-500">Utilities</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">A freehold property and an enviable address, Shloka offers avant-garde office space - spacious, luxurious and thoroughly modern - with the best of utilities.</p>
                <ul className="space-y-3 pt-2">
                  {['Modern-tech utilities', 'Elite event spaces', 'RG International Airport Access'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-gray-600">
                      <span className="w-1.5 h-1.5 bg-black rounded-full"></span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl order-1 lg:order-2">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da3cf70e57134ea792_sloka%20amenities.jpg" alt="Amenities" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-12 scroll-fade">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <span className="text-label text-black/40">Gallery</span>
                    <h3 className="text-3xl md:text-4xl font-luxury">Shloka <span className="italic text-gray-500">Visuals</span></h3>
                  </div>
               </div>
               <WebGLSlider slides={shlokaSlides} />
            </div>
          </div>
        </div>
      </div>

      {/* 3. PRAVAH PROJECT */}
      <div className="relative w-full z-30 bg-[#F8F9FB]">
        <div className="sticky-hero relative h-[100dvh] w-full z-10 bg-gray-900 overflow-hidden">
          <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c15115df533524a2d1_pravh%20slide-1.jpg" alt="Pravah Hero" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-8 sm:p-12 lg:p-20 z-10">
            <div className="max-w-7xl mx-auto">
              <span className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/20 text-xs tracking-[0.3em] font-bold uppercase bg-white/10 text-white backdrop-blur-md">Ongoing Project</span>
              <h2 className="text-6xl md:text-8xl font-luxury text-white mb-2">PRAVAH</h2>
              <div className="pl-4 border-l-2 border-white/40">
                <p className="text-xl md:text-3xl text-white/80 italic font-luxury">Jubilee Hills, Hyderabad</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative py-24 bg-[#F8F9FB] z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center scroll-fade">
              <div className="space-y-6 order-2 lg:order-1">
                <span className="text-label text-black/40">01 / The Address</span>
                <h3 className="text-3xl md:text-4xl font-luxury">Crème de <br /><span className="italic text-gray-500">la Crème</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">A true address of understated luxury with a handful of privileged residents. Located in the coveted Jubilee Hills, Pravah represents the pinnacle of residential design for those who seek exclusivity.</p>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl order-1 lg:order-2">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c139e8bd8a11806d36_plocation.jpg" alt="Pravah Address" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center scroll-fade">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b7407adeb06040c47150_pconnectivity.jpg" alt="Pravah Connectivity" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-6">
                <span className="text-label text-black/40">02 / Connectivity</span>
                <h3 className="text-3xl md:text-4xl font-luxury">Seamless <br /><span className="italic text-gray-500">Access</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">Strategically positioned with excellent connectivity to key hubs. Enjoy a peaceful retreat that is mere minutes away from the bustle of the business districts.</p>
                <div className="space-y-4 pt-4">
                  {['Madhapur & Banjara Hills', 'Financial District'].map((item, i) => (
                    <div key={item} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sm font-bold">0{i + 1}</div>
                      <span className="text-gray-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center scroll-fade">
              <div className="space-y-6 order-2 lg:order-1">
                <span className="text-label text-black/40">03 / Amenities</span>
                <h3 className="text-3xl md:text-4xl font-luxury">Bespoke <br /><span className="italic text-gray-500">Experience</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">Pravah offers a lifestyle defined by heritage value and unique experiences. Every inch of space is crafted to provide a sense of grandeur and comfort that is truly unmatched.</p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    { icon: '✨', label: 'Heritage' },
                    { icon: '🌿', label: 'Nature' }
                  ].map(item => (
                    <div key={item.label} className="bg-white p-4 rounded-xl border border-gray-100 text-center">
                      <span className="block text-2xl mb-1">{item.icon}</span>
                      <span className="text-xs uppercase font-bold tracking-widest text-gray-500">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl order-1 lg:order-2">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c0fb12cb9d20eb6517_pamenities%20(1).jpg" alt="Pravah Amenities" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-12 scroll-fade">
               <div>
                  <span className="text-label text-black/40">Gallery</span>
                  <h3 className="text-3xl md:text-4xl font-luxury">Pravah <span className="italic text-gray-500">Visuals</span></h3>
               </div>
               <WebGLSlider slides={pravahSlides} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-50">
        <Footer />
      </div>
    </main>
  );
}
