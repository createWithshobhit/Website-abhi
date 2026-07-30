"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import gsap from 'gsap';

export default function PrivacyPage() {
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
        <h1 className="text-5xl md:text-7xl font-luxury mb-12 fade-up">Privacy Policy</h1>
        
        <div className="space-y-12 text-[#4A4F55] leading-relaxed text-lg">
          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">1. Data Collection</h2>
            <p>At Abhisarga Construction, we respect your privacy and are committed to protecting any personal information you provide. We collect information through our inquiry forms to better serve your real estate needs.</p>
          </section>

          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">2. Use of Information</h2>
            <p>The information collected is used solely for the purpose of responding to your inquiries, providing updates on our projects, and improving our services. We do not sell or share your data with third parties for marketing purposes.</p>
          </section>

          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">3. Security</h2>
            <p>We implement industry-standard security measures to safeguard your information from unauthorized access, disclosure, or alteration.</p>
          </section>

          <section className="fade-up">
            <h2 className="text-2xl font-luxury text-black mb-4">4. Cookies</h2>
            <p>Our website uses session-based cookies to enhance your experience and ensure high-fidelity animations run smoothly across your visit.</p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
