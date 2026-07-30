"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import gsap from 'gsap';

export default function TermsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from(".fade-up", {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.5
    });
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-[#F4F7FA] text-[#1A1A1A] antialiased">
      <Header />
      <div className="pt-40 pb-20 px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-luxury mb-12 fade-up">Terms & Conditions</h1>
        
        <div className="space-y-12 text-[#4A4F55] leading-relaxed text-lg">
          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.</p>
          </section>

          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">2. Intellectual Property</h2>
            <p>All content, designs, and animations on this site are the intellectual property of Abhisarga Construction. Unauthorized reproduction is strictly prohibited.</p>
          </section>

          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">3. Project Information</h2>
            <p>While we strive for accuracy, project details, timelines, and visualizations are subject to change. Marquee properties are available by invitation only.</p>
          </section>

          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">4. Limitation of Liability</h2>
            <p>Abhisarga Construction shall not be liable for any damages arising out of the use or inability to use the materials on this website.</p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
