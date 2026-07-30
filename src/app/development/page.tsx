"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WebGLSlider from '@/components/WebGLSlider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function DevelopmentPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const hubImgs = [
    'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf85d8f8b5ed61dd3056_hub2.jpg',
    'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf85d8f2354c8942980b_Hub1.jpg',
    'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf8531b345c8a0f8f606_hub4.jpg'
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Entrance Animation with Hopping Ball
      const heroLine = document.querySelector('.hero-line');
      const heroBall = document.getElementById('hero-ball-dev');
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
      
      gsap.from(".hero-desc", {
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 1.5 // Delay until after ball reveal
      });

      // Scroll Fade-in Sections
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

      // Sticky Hero Pinning
      ScrollTrigger.create({
        trigger: ".sticky-hero",
        start: "top top",
        pin: true,
        pinSpacing: false,
        zIndex: 0
      } as any);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="w-full relative bg-[#F4F7FA] text-[#1A1A1A] antialiased">
      <Header />

      {/* STICKY PAGE HERO */}
      <section className="sticky-hero relative h-[100dvh] w-full bg-black z-0 overflow-hidden">
        <img 
          src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf86833d4e5d7f27a40a_the%20hub%20hero.jpg"
          alt="Development Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-70" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div id="hero-ball-dev" className="fixed w-6 h-6 bg-white rounded-full z-[60] pointer-events-none"></div>

        <div className="absolute bottom-0 left-0 w-full p-6 sm:p-12 lg:p-20 z-10">
          <div className="max-w-7xl mx-auto">
            <h1 className="hero-line text-5xl sm:text-7xl lg:text-8xl xl:text-[10rem] font-luxury mb-4 text-white leading-none select-none uppercase">
              DEVELOPMENT
            </h1>
            <div className="hero-desc pl-2 md:pl-4 border-l-2 border-white/40">
              <p className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-luxury italic leading-tight mb-2 text-white">
                Shaping Future Skylines.
              </p>
              <p className="text-[10px] md:text-sm tracking-[0.3em] font-bold uppercase text-white/70">
                Innovative Spaces
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLLING CONTENT */}
      <div className="relative z-10 bg-white shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
        
        {/* THE HUB PROJECT SECTION */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

            {/* The Hub Header */}
            <div className="text-center space-y-4 max-w-4xl mx-auto scroll-fade">
              <span className="px-4 py-1.5 rounded-full border border-black/10 text-[10px] md:text-xs tracking-[0.3em] font-bold uppercase bg-[#F4F7FA]">Ongoing</span>
              <h2 className="text-4xl md:text-7xl lg:text-8xl font-luxury text-[#1A1A1A]">THE HUB</h2>
              <p className="text-base md:text-xl text-[#4A4F55] italic font-luxury">Madhapur, Hyderabad</p>
            </div>

            {/* The Hub Static Hero */}
            <div className="w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden rounded-3xl relative group shadow-2xl scroll-fade">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-700 z-10"></div>
              <img 
                src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf86833d4e5d7f27a40a_the%20hub%20hero.jpg"
                alt="The Hub Hero"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-0 left-0 p-6 md:p-12 text-white z-20">
                <p className="font-luxury italic text-2xl md:text-5xl">Re-Inventing Luxurious Spaces</p>
              </div>
            </div>

            {/* Content Blocks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-fade">
              <div className="space-y-6 order-2 lg:order-1">
                <span className="text-black/40 text-xs tracking-[0.3em] font-bold uppercase">01 / Location</span>
                <h3 className="text-3xl md:text-4xl font-luxury leading-tight">Coveted <br /><span className="italic text-gray-500">Address</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">
                  With ‘The Hub’, Abhisarga invites you to experience the most coveted address in
                  Hyderabad! Till a couple of decades back, Madhapur, the base of Cyberabad, was a small
                  hamlet.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg font-light">
                  Unrecognizable now in its current avatar, Madhapur, with its swanky skyline and busy
                  roads, is home to the ‘who’s who’ of the global IT scene.
                </p>
              </div>
              <div className="relative order-1 lg:order-2 group overflow-hidden rounded-2xl aspect-[4/3] shadow-lg">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf8557af7f49680c49d6_hlocation.jpg" alt="Location" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-fade">
              <div className="relative order-1 group overflow-hidden rounded-2xl aspect-[4/3] shadow-lg">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf858d2299a1b03023ac_hneighbourhood.jpg" alt="Neighbourhood" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <div className="space-y-6 order-2">
                <span className="text-black/40 text-xs tracking-[0.3em] font-bold uppercase">02 / Neighbourhood</span>
                <h3 className="text-3xl md:text-4xl font-luxury leading-tight">Global <br /><span className="italic text-gray-500">Tech Giants</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">
                  With global business majors like Accenture, Westin, Oracle, Deloitte, AT&T, Infosys,
                  Google and Wipro as some of its giant-statured neighbors, ‘The Hub’ promises to be "the
                  place" to work in Madhapur.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  {['Google', 'Amazon', 'Microsoft', 'Uber'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 rounded text-xs font-bold uppercase tracking-wider text-gray-600">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-fade">
              <div className="space-y-6 order-2 lg:order-1">
                <span className="text-black/40 text-xs tracking-[0.3em] font-bold uppercase">03 / Amenities & Access</span>
                <h3 className="text-3xl md:text-4xl font-luxury leading-tight">Nucleus of <br /><span className="italic text-gray-500">Growth</span></h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">At the very nucleus of Hyderabad’s skyrocketing stature as the India’s "Cyber Capital", ‘The Hub’ is located in the heart of Hyderabad’s commercial hotspot.</p>
                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest border-b border-black/10 pb-2 mb-2">Connectivity</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {['Gachibowli', 'Financial District', 'RG Airport'].map(item => (
                        <li key={item} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-black rounded-full"></span> {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest border-b border-black/10 pb-2 mb-2">Premium Specs</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {['Grade A Space', 'World Class Service', 'Strong Retail Core'].map(item => (
                        <li key={item} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-black rounded-full"></span> {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="relative order-1 lg:order-2 group overflow-hidden rounded-2xl aspect-[4/3] shadow-lg">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf85cf9462b408cf26e2_Hamenities%20(1).jpg" alt="Amenities" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
              </div>
            </div>

            {/* Gallery Section */}
            <div className="pt-12 scroll-fade">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-black/40 text-xs tracking-[0.3em] font-bold uppercase">Gallery</span>
                  <h3 className="text-3xl md:text-4xl font-luxury">The Hub <span className="italic text-gray-500">Perspective</span></h3>
                </div>
              </div>
              <WebGLSlider slides={hubImgs} />
            </div>

            {/* Inquiry Form */}
            <div className="py-20 bg-[#111] text-white rounded-[3rem] p-8 md:p-20 shadow-2xl scroll-fade">
              <div className="max-w-4xl mx-auto text-center space-y-12">
                <div>
                  <h2 className="text-4xl md:text-6xl font-luxury mb-4 text-white">Interested?</h2>
                  <p className="text-white/60 text-lg tracking-wide font-light">Register your interest for our premium properties.</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10 text-left">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40">Name</label>
                        <input type="text" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/20 focus:border-white outline-none transition-colors" placeholder="Enter your full name" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40">Email</label>
                        <input type="email" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/20 focus:border-white outline-none transition-colors" placeholder="hello@example.com" />
                      </div>
                    </div>
                    <div className="pt-6">
                      <button className="w-full py-5 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all tracking-[0.2em] uppercase text-sm">Send Inquiry</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
