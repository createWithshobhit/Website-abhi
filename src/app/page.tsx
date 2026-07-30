"use client";

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slidesRef = useRef<HTMLDivElement[]>([]);
  const ballRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const mouseFollowerRef = useRef<HTMLDivElement>(null);
  const cursorFollowerRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLSpanElement>(null);
  const hoverRevealRef = useRef<HTMLDivElement>(null);
  const hoverRevealImgRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null);

  const slides = [
    { name: 'Shloka', img: 'https://images.pexels.com/photos/12582115/pexels-photo-12582115.jpeg' },
    { name: 'Pravah', img: 'https://images.pexels.com/photos/33762933/pexels-photo-33762933.jpeg' },
    { name: 'Marquee', img: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg' },
    { name: 'The Hub', img: 'https://images.pexels.com/photos/19157992/pexels-photo-19157992.jpeg' },
    { name: 'Bodhi', img: 'https://images.pexels.com/photos/20602216/pexels-photo-20602216.jpeg' },
  ];

  useEffect(() => {
    const hasRun = sessionStorage.getItem('abhisarga-preloader-run');

    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // ==========================================
      // HERO SLIDER (INITIAL STATE)
      // ==========================================
      gsap.set(slidesRef.current, { xPercent: 100, scale: 1, zIndex: 1, autoAlpha: 1 });
      gsap.set(slidesRef.current[0], { xPercent: 0, scale: 1, zIndex: 5 });

      startAutoSlide();

      // ==========================================
      // PROJECTS STACK & CURSOR
      // ==========================================
      const cards = gsap.utils.toArray('.home2-card');
      cards.forEach((card: any) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
          endTrigger: "#home2-stack-container",
          end: "bottom bottom"
        });
      });

      const interactiveAreas = document.querySelectorAll('.interactive-area');
      interactiveAreas.forEach(area => {
        area.addEventListener('mouseenter', () => {
          gsap.to(cursorFollowerRef.current, { opacity: 1, width: 120, height: 120, backgroundColor: '#ffffff', mixBlendMode: 'normal', duration: 0.3 });
          gsap.to(cursorTextRef.current, { opacity: 1, scale: 1, duration: 0.3, delay: 0.1 });
        });
        area.addEventListener('mouseleave', () => {
          gsap.to(cursorFollowerRef.current, { width: 16, height: 16, opacity: 0, backgroundColor: '#ffffff', mixBlendMode: 'difference', duration: 0.2 });
          gsap.to(cursorTextRef.current, { opacity: 0, scale: 0.5, duration: 0.1 });
        });
      });

      // ==========================================
      // CORPORATE HERO TEXT ANIMATION (HOPPING BALL)
      // ==========================================
      const corporateLines = document.querySelectorAll('.anim-line');
      const heroBall = document.getElementById('hero-ball-dynamic');
      let corpChars: HTMLElement[] = [];
      corporateLines.forEach(line => {
        const text = (line as HTMLElement).innerText;
        (line as HTMLElement).innerHTML = '';
        text.split('').forEach(char => {
          const span = document.createElement('span');
          span.innerText = char;
          span.className = 'anim-char inline-block opacity-0';
          line.appendChild(span);
          corpChars.push(span);
        });
      });

      const tlCorp = gsap.timeline({ scrollTrigger: { trigger: "#hero-title", start: "top 80%" } });
      gsap.set(heroBall, { opacity: 1, width: "2rem", height: "2rem", scale: 0, position: 'fixed', zIndex: 50, backgroundColor: 'white', borderRadius: '50%', pointerEvents: 'none' });
      
      setTimeout(() => {
        let lastY = -9999;
        corpChars.forEach((char, i) => {
          const rect = char.getBoundingClientRect();
          const targetX = rect.left + rect.width / 2;
          const targetY = rect.bottom - 10;
          const isNewLine = Math.abs(targetY - lastY) > 20 && lastY !== -9999;

          if (i === 0 || isNewLine) {
            if (isNewLine) tlCorp.to(heroBall, { scale: 0, duration: 0.2 });
            tlCorp.set(heroBall, { left: targetX - 40, top: targetY, scale: 0 });
            tlCorp.to(heroBall, { scale: 1, duration: 0.4, ease: "back.out" });
          } else {
            tlCorp.to(heroBall, { left: targetX, top: targetY, duration: 0.3 });
            tlCorp.to(heroBall, { top: targetY - 40, duration: 0.15, ease: "circ.out" }, "<");
            tlCorp.to(heroBall, { top: targetY, duration: 0.15, ease: "power2.in" }, ">");
          }
          tlCorp.to(char, { autoAlpha: 1, duration: 0.05 }, ">-0.05");
          lastY = targetY;
        });
        tlCorp.to(heroBall, { scale: 0, duration: 0.5, ease: "back.in" });
      }, 500);

      // ==========================================
      // MOUSE TRACKING
      // ==========================================
      let mouseX = 0, mouseY = 0, fX = 0, fY = 0;
      const handleMove = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
      window.addEventListener('mousemove', handleMove);

      const ticker = () => {
        fX += (mouseX - fX) * 0.15; fY += (mouseY - fY) * 0.15;
        if (mouseFollowerRef.current) mouseFollowerRef.current.style.transform = `translate(${fX}px, ${fY}px) translate(-50%, -50%)`;
        if (cursorFollowerRef.current) cursorFollowerRef.current.style.transform = `translate(${fX}px, ${fY}px) translate(-50%, -50%)`;
        if (hoverRevealRef.current) gsap.to(hoverRevealRef.current, { x: mouseX, y: mouseY, xPercent: -50, yPercent: -50, duration: 0.8 });
      };
      gsap.ticker.add(ticker);

      return () => {
        window.removeEventListener('mousemove', handleMove);
        gsap.ticker.remove(ticker);
        if (autoSlideRef.current) clearInterval(autoSlideRef.current);
      };
    });

    return () => ctx.revert();
  }, []); // Run ONCE on mount

  const startAutoSlide = () => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    autoSlideRef.current = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % slides.length);
    }, 8000);
  };

  // Sync state changes with GSAP animations
  useEffect(() => {
    const nextIdx = currentIndex;
    const prevIdx = (nextIdx - 1 + slides.length) % slides.length;
    
    // Check if this was a manual or auto trigger
    // We only want to animate if we're not already at the slide
    const currentSlide = slidesRef.current[prevIdx];
    const nextSlide = slidesRef.current[nextIdx];
    
    if (currentSlide && nextSlide && !isAnimatingRef.current) {
        goToSlideInternal(prevIdx, nextIdx);
    }
  }, [currentIndex]);

  const goToSlideInternal = (fromIdx: number, toIdx: number) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const currentSlide = slidesRef.current[fromIdx];
    const nextSlide = slidesRef.current[toIdx];

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        slidesRef.current.forEach((slide, idx) => {
          if (idx === toIdx) gsap.set(slide, { zIndex: 5, xPercent: 0, scale: 1 });
          else gsap.set(slide, { zIndex: 1, xPercent: 100, scale: 1 });
        });
      }
    });

    tl.to(currentSlide, { scale: 0.85, duration: 0.8, ease: "power2.inOut" });
    tl.set(nextSlide, { xPercent: 100, scale: 0.85, zIndex: 6, autoAlpha: 1 });
    tl.to([currentSlide, nextSlide], { 
      xPercent: (i, target) => target === nextSlide ? 0 : -100, 
      duration: 1.2, ease: "expo.inOut" 
    });
    tl.to(nextSlide, { scale: 1, duration: 0.8, ease: "power2.out" });
  };

  const handleNavClick = (idx: number) => {
    if (idx === currentIndex) return;
    startAutoSlide(); // Reset timer
    setCurrentIndex(idx);
  };

  return (
    <main className="bg-[#F5F5F7] text-black overflow-x-hidden selection:bg-black selection:text-white">
      <Header />

      {/* Mouse Follower */}
      <div ref={mouseFollowerRef} className="fixed w-6 h-6 bg-white rounded-full z-[100] pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out opacity-0"></div>

      {/* Custom Cursor */}
      <div ref={cursorFollowerRef} className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference opacity-0 transition-opacity duration-300 flex items-center justify-center overflow-hidden">
        <span ref={cursorTextRef} className="text-black text-[10px] font-bold uppercase tracking-widest opacity-0 scale-50 transition-all duration-300">See More</span>
      </div>


      {/* HERO SLIDER */}
      <section className="relative w-full h-[100dvh] bg-black overflow-hidden z-20">
        <div className="absolute inset-0 w-full h-full">
          {slides.map((slide, i) => (
            <div 
              key={i}
              ref={el => { if (el) slidesRef.current[i] = el; }}
              className="hero-slide absolute inset-0 w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.img}')` }}
            >
              <div className="absolute inset-0 bg-black/30"></div>
            </div>
          ))}
        </div>

        <div className="absolute inset-0 z-30 pointer-events-none flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl pt-20">
              <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-semibold text-white tracking-tighter leading-[0.9] mb-6 md:mb-8 font-sans">
                Built on <br /> excellence.
              </h1>
              <p className="text-base sm:text-lg md:text-2xl text-white/90 font-light max-w-xl leading-relaxed">
                Building success in Construction, Civil Engineering and Property Services.
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex absolute right-0 top-0 bottom-0 z-30 flex-col justify-center pr-6 md:pr-12 pointer-events-auto">
          <div className="flex flex-col gap-4 md:gap-6 items-end">
            {slides.map((slide, i) => (
              <button 
                key={i}
                onClick={() => handleNavClick(i)}
                className={`group flex items-center gap-4 text-right transition-all duration-300 ${currentIndex === i ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
              >
                <span className="text-sm md:text-base font-medium text-white tracking-wide uppercase group-hover:mr-2 transition-all">{slide.name}</span>
                <div className={`w-3 h-3 md:w-4 md:h-4 rounded-full border border-white flex items-center justify-center ${currentIndex === i ? 'bg-white/20' : ''}`}>
                  <div className={`w-1.5 h-1.5 bg-white rounded-full transition-opacity ${currentIndex === i ? 'opacity-100' : 'opacity-0'}`}></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 md:left-auto md:right-10 z-30 flex flex-col md:flex-row justify-center md:justify-end gap-3 md:gap-4 pointer-events-auto">
          <Link href="/construction" className="px-6 py-3 md:py-2 w-full md:w-auto border border-white/30 rounded-full text-white text-sm uppercase hover:bg-white hover:text-black transition-colors text-center backdrop-blur-sm">construction</Link>
          <Link href="/development" className="px-6 py-3 md:py-2 w-full md:w-auto border border-white/30 rounded-full text-white text-sm uppercase hover:bg-white hover:text-black transition-colors text-center backdrop-blur-sm">development</Link>
        </div>
      </section>

      {/* PROJECTS STACK */}
      <div id="home2-stack-container" className="relative w-full z-10">
        <section className="home2-card relative group cursor-auto h-screen z-10" id="home2-card-1">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 md:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000')" }}>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
          </div>
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center">
            <div className="container mx-auto px-6 md:px-12">
              <div className="max-w-4xl pt-20 pointer-events-auto interactive-area cursor-none">
                <a href="/construction" className="block">
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold text-white tracking-tighter leading-[0.9] mb-8">Construction</h1>
                  <p className="text-lg md:text-2xl text-white/90 font-light max-w-xl leading-relaxed">Evolved Landmarks defining the skyline.</p>
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 right-6 md:bottom-16 md:right-12 z-30 text-right flex flex-col items-end gap-6 pointer-events-auto">
            <p className="text-white/80 text-sm md:text-base max-w-xs md:max-w-sm leading-relaxed font-light">Building the future with sustainable engineering and architectural excellence.</p>
            <a href="/construction" className="px-6 py-2 border border-white/30 rounded-full text-white text-sm uppercase hover:bg-white hover:text-black transition-colors backdrop-blur-sm">See More</a>
          </div>
        </section>

        <section className="home2-card relative group cursor-auto h-screen z-20" id="home2-card-2">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 md:scale-105" style={{ backgroundImage: "url('https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c3887d233119d2ae34b8_buzttz-degcft.jpeg')" }}>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
          </div>
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center">
            <div className="container mx-auto px-6 md:px-12">
              <div className="max-w-4xl pt-20 pointer-events-auto interactive-area cursor-none">
                <a href="/marquee" className="block">
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold text-white tracking-tighter leading-[0.9] mb-8">Marquee</h1>
                  <p className="text-lg md:text-2xl text-white/90 font-light max-w-xl leading-relaxed italic">By Invitation Only</p>
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 right-6 md:bottom-16 md:right-12 z-30 text-right flex flex-col items-end gap-6 pointer-events-auto">
            <p className="text-white/80 text-sm md:text-base max-w-xs md:max-w-sm leading-relaxed font-light">Exclusive spaces curated for the discerning few, redefining luxury living.</p>
            <a href="/marquee" className="px-6 py-2 border border-white/30 rounded-full text-white text-sm uppercase hover:bg-white hover:text-black transition-colors backdrop-blur-sm">See More</a>
          </div>
        </section>

        <section className="home2-card relative group cursor-auto h-screen z-30" id="home2-card-3">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 md:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000')" }}>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
          </div>
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center">
            <div className="container mx-auto px-6 md:px-12">
              <div className="max-w-4xl pt-20 pointer-events-auto interactive-area cursor-none">
                <a href="/design" className="block">
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold text-white tracking-tighter leading-[0.9] mb-8">Design</h1>
                  <p className="text-lg md:text-2xl text-white/90 font-light max-w-xl leading-relaxed">Bespoke Spaces tailored to perfection.</p>
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 right-6 md:bottom-16 md:right-12 z-30 text-right flex flex-col items-end gap-6 pointer-events-auto">
            <p className="text-white/80 text-sm md:text-base max-w-xs md:max-w-sm leading-relaxed font-light">Crafting narratives through spatial design, merging aesthetics with functionality.</p>
            <a href="/design" className="px-6 py-2 border border-white/30 rounded-full text-white text-sm uppercase hover:bg-white hover:text-black transition-colors backdrop-blur-sm">See More</a>
          </div>
        </section>
      </div>

      {/* CORPORATE / ABOUT */}
      <section className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden z-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000')" }}>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div id="hero-ball-dynamic"></div>
        <div className="relative z-10 text-center px-6 w-full max-w-5xl">
          <h1 id="hero-title" className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter uppercase leading-[0.9] flex flex-col items-center">
            <div className="anim-line">Re-inventing</div>
            <div className="anim-line text-white/90">Luxurious</div>
            <div className="anim-line">Spaces</div>
          </h1>
        </div>
      </section>

      <section className="relative py-12 md:py-40 px-6 md:px-12 bg-white z-20">
        {/* Floating Reveal Container */}
        <div ref={hoverRevealRef} className="fixed top-0 left-0 w-[140px] h-[190px] md:w-[240px] md:h-[320px] pointer-events-none z-0 opacity-0 transition-opacity duration-300 rounded-lg overflow-hidden shadow-2xl">
          <div ref={hoverRevealImgRef} className="w-full h-full bg-cover bg-center transition-transform duration-700 scale-125"></div>
        </div>

        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
          <div className="lg:col-span-5 space-y-12">
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-black/40 block mb-8">Who We Are</span>
            <h2 className="text-3xl md:text-5xl font-medium leading-[1.1] tracking-tight text-black font-sans">
              Crafting landmarks that <br /><span className="italic text-black/50">redefine</span> the way we live.
            </h2>
            <div className="h-px w-full bg-black/10"></div>
            <p className="text-lg text-black/60 leading-relaxed font-light">
              Abhisarga Construction is a premium real estate company providing holistic solutions across design, architecture, and development. We don't just build structures; we curate lifestyles.
            </p>
            <div className="pt-8">
              <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-black/40 mb-6">Our Scope</h3>
              <p className="text-base text-black/60 leading-relaxed">
                Synonymous with unsurpassed quality and style, creating value through integrity and innovation.
              </p>
            </div>
          </div>
          <div className="lg:col-span-1 hidden lg:block"></div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-0 divide-y divide-black/10">
            {['Advanced', 'Reliable', 'Innovative'].map((val, i) => (
              <div 
                key={val}
                className="value-item group relative py-12 cursor-pointer transition-all hover:pl-8"
                onMouseEnter={() => {
                  const imgs = [
                    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
                  ];
                  if (hoverRevealImgRef.current && hoverRevealRef.current) {
                    hoverRevealImgRef.current.style.backgroundImage = `url('${imgs[i]}')`;
                    gsap.to(hoverRevealRef.current, { opacity: 1, scale: 1, duration: 0.3 });
                    gsap.to(hoverRevealImgRef.current, { scale: 1, duration: 0.5 });
                  }
                }}
                onMouseLeave={() => {
                  if (hoverRevealRef.current && hoverRevealImgRef.current) {
                    gsap.to(hoverRevealRef.current, { opacity: 0, scale: 0.8, duration: 0.3 });
                    gsap.to(hoverRevealImgRef.current, { scale: 1.25, duration: 0.5 });
                  }
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-5xl md:text-6xl font-bold text-black/20 group-hover:text-black transition-colors tracking-tighter uppercase font-sans">{val}</h3>
                  <span className="text-2xl text-black/20 group-hover:text-black transition-colors opacity-0 group-hover:opacity-100">↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INQUIRE SECTION */}
      <section className="relative py-12 md:py-40 px-6 md:px-12 bg-[#F5F5F7] z-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32">
            <div className="space-y-12 md:space-y-16">
              <div>
                <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-black mb-6">Inquire.</h2>
                <p className="text-lg md:text-xl text-black/60 font-light max-w-md">Begin your journey towards an elevated lifestyle.</p>
              </div>
              <div className="grid grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-2">
                  <span className="text-xs tracking-widest uppercase text-black/40 font-bold">Location</span>
                  <p className="text-base md:text-lg text-black font-medium">Headquarters<br />Hyderabad, India</p>
                </div>
                <div className="space-y-2">
                  <span className="text-xs tracking-widest uppercase text-black/40 font-bold">Contact</span>
                  <p className="text-base md:text-lg text-black font-medium">hello@abhisarga.in<br />+91 98765 43210</p>
                </div>
              </div>
            </div>
            <div>
              <form className="space-y-8 md:space-y-12" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-widest text-black/40 group-focus-within:text-black transition-colors">Your Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-black/10 py-3 md:py-4 text-lg md:text-xl text-black outline-none focus:border-black transition-colors placeholder-black/20" />
                </div>
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-widest text-black/40 group-focus-within:text-black transition-colors">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-black/10 py-3 md:py-4 text-lg md:text-xl text-black outline-none focus:border-black transition-colors placeholder-black/20" />
                </div>
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-widest text-black/40 group-focus-within:text-black transition-colors">Interest</label>
                  <select className="w-full bg-transparent border-b border-black/10 py-3 md:py-4 text-lg md:text-xl text-black outline-none focus:border-black transition-colors appearance-none cursor-pointer">
                    <option>Residential Projects</option>
                    <option>Commercial Spaces</option>
                    <option>Corporate Inquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="pt-6 md:pt-8 w-full">
                  <button className="w-full md:w-auto px-8 py-4 bg-black text-white rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:scale-105 transition-transform duration-300">Send Message</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Advantage Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-max px-4">
        <Link href="/management" className="inline-block px-6 py-3 md:px-8 md:py-3 bg-black/90 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold tracking-[0.2em] md:tracking-[0.3em] text-white hover:bg-black hover:scale-105 transition-all shadow-2xl uppercase whitespace-nowrap">Hyderabad Advantage</Link>
      </div>

      <Footer />
    </main>
  );
}
