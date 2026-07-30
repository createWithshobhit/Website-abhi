"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

declare global {
  interface Window {
    hasAbhisargaPreloaderRun?: boolean;
  }
}

const Preloader = () => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Run on every full page refresh, but skip on internal SPA navigation
    if (window.hasAbhisargaPreloaderRun) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      if (!textRef.current || !ballRef.current || !preloaderRef.current) {
        setVisible(false);
        return;
      }

      const ctx = gsap.context(() => {
        const textElement = textRef.current;
        if (!textElement) return;

        const textContent = textElement.innerText;
        textElement.innerHTML = '';
        gsap.set(textElement, { opacity: 1, scale: 1 });

        const chars = textContent.split('').map(char => {
          const span = document.createElement('span');
          span.innerText = char;
          span.className = 'anim-char inline-block opacity-0';
          textElement.appendChild(span);
          return span;
        });

        const tlPre = gsap.timeline({
          onComplete: () => {
            window.hasAbhisargaPreloaderRun = true;
            setVisible(false);
          }
        });

        // Initialize Ball as full-screen white
        gsap.set(ballRef.current, { 
          position: "fixed", 
          left: "50%", 
          top: "50%", 
          xPercent: -50, 
          yPercent: -50, 
          width: "300vmax", 
          height: "300vmax", 
          borderRadius: "50%", 
          backgroundColor: "#ffffff", 
          zIndex: 9999,
          scale: 1,
          opacity: 1
        });

        // 1. Shrink ball
        tlPre.to(ballRef.current, { 
          width: "2rem", 
          height: "2rem", 
          duration: 1.0, 
          ease: "expo.inOut" 
        });

        const getCharPos = (index: number) => {
          const char = chars[index];
          if (!char) return { x: 0, y: 0 };
          const rect = char.getBoundingClientRect();
          return { 
            x: (rect.left + rect.width / 2) - window.innerWidth / 2, 
            y: (rect.bottom) - window.innerHeight / 2 - 10 
          };
        };

        // 2. Move ball to start
        tlPre.to(ballRef.current, { 
          x: () => getCharPos(0).x - 40, 
          y: () => getCharPos(0).y, 
          duration: 0.5, 
          ease: "power2.out" 
        });

        // 3. Hops
        chars.forEach((char, i) => {
          tlPre.to(ballRef.current, { 
            x: () => getCharPos(i).x, 
            duration: 0.35, 
            ease: "power1.out" 
          });
          tlPre.to(ballRef.current, { 
            y: () => getCharPos(i).y - 50, 
            duration: 0.2, 
            ease: "circ.out" 
          }, "<");
          tlPre.to(ballRef.current, { 
            y: () => getCharPos(i).y, 
            duration: 0.15, 
            ease: "power2.in" 
          }, ">");
          tlPre.to(char, { opacity: 1, duration: 0.05 }, ">-0.05");
        });

        // 4. End bounce
        tlPre.to(ballRef.current, { 
          x: () => {
            const lastRect = chars[chars.length - 1].getBoundingClientRect();
            return (lastRect.right - window.innerWidth / 2) + 20;
          }, 
          y: () => getCharPos(chars.length - 1).y - 24, 
          duration: 0.3, 
          ease: "power1.out" 
        });
        tlPre.to(ballRef.current, { y: "-=10", duration: 0.15, ease: "circ.out" }, "<");
        tlPre.to(ballRef.current, { y: "+=10", duration: 0.15, ease: "bounce.out" }, ">");
        
        tlPre.to({}, { duration: 0.5 });
        tlPre.to(ballRef.current, { scale: 0, duration: 0.3, ease: "back.in(1.7)" });
        tlPre.to(preloaderRef.current, { 
          yPercent: -100, 
          duration: 0.8, 
          ease: "power4.inOut" 
        }, "+=0.1");
      });

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  if (!mounted || !visible) return null;

  return (
    <div 
      ref={preloaderRef} 
      className="fixed inset-0 z-[10000] bg-black flex items-center justify-center overflow-hidden touch-none"
    >
      <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
        <h1 
          ref={textRef} 
          className="text-4xl sm:text-7xl md:text-9xl font-bold font-sans text-white tracking-tighter uppercase text-center opacity-0 scale-90"
        >
          Abhisarga
        </h1>
      </div>
      <div ref={ballRef} className="relative z-20 pointer-events-none"></div>
    </div>
  );
};

export default Preloader;
