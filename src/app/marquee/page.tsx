"use client";

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function MarqueePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasContainerRef.current) return;

    let scene: THREE.Scene;
    let camera: THREE.OrthographicCamera;
    let renderer: THREE.WebGLRenderer;
    let material: THREE.ShaderMaterial;
    let requestId: number;

    const mouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    const drag = new THREE.Vector2(0, 0);

    const init = async () => {
      const loader = new THREE.TextureLoader();
      const texture = await new Promise<THREE.Texture>((resolve) => {
        loader.load('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000', (t) => {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.userData = { width: t.image.width, height: t.image.height };
          resolve(t);
        });
      });

      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      scene = new THREE.Scene();

      const uniforms = {
        uTexture: { value: texture },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uImageSize: { value: new THREE.Vector2(texture.userData.width, texture.userData.height) },
        uTime: { value: 0 },
        uVelocity: { value: 0 },
        uDrag: { value: new THREE.Vector2(0, 0) }
      };

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        uniform sampler2D uTexture;
        uniform vec2 uMouse;
        uniform vec2 uResolution;
        uniform vec2 uImageSize;
        uniform float uTime;
        uniform float uVelocity;
        uniform vec2 uDrag;
        varying vec2 vUv;

        vec2 getCoverUv(vec2 uv, vec2 resolution, vec2 imageSize) {
          vec2 ratio = vec2(
            min((resolution.x / resolution.y) / (imageSize.x / imageSize.y), 1.0),
            min((resolution.y / resolution.x) / (imageSize.y / imageSize.x), 1.0)
          );
          return vec2(
            uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            uv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
        }

        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

        float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy));
          vec2 x0 = v -   i + dot(i, C.xx);
          vec2 i1;
          i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m*m;
          m = m*m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 a0 = x - floor(x + 0.5);
          float m0 = 1.0 - 0.5 * (a0.x*a0.x + h.x*h.x);
          float m1 = 1.0 - 0.5 * (a0.y*a0.y + h.y*h.y);
          float m2 = 1.0 - 0.5 * (a0.z*a0.z + h.z*h.z);
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        void main() {
          vec2 uv = getCoverUv(vUv, uResolution, uImageSize);
          float dist = distance(uMouse, uv);
          float strength = smoothstep(0.35, 0.0, dist);
          float noise = snoise(uv * 3.0 + uTime * 0.2) * 0.02;
          vec2 displacement = uDrag * strength * 0.4;
          displacement += noise * strength;
          float r = texture2D(uTexture, uv - displacement * 1.05).r;
          float g = texture2D(uTexture, uv - displacement * 1.0).g;
          float b = texture2D(uTexture, uv - displacement * 0.95).b;
          gl_FragColor = vec4(r, g, b, 1.0);
        }
      `;

      material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      scene.add(mesh);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      canvasContainerRef.current?.appendChild(renderer.domElement);

      const animate = () => {
        requestId = requestAnimationFrame(animate);
        const dist = currentMouse.distanceTo(mouse);
        const targetDragX = (mouse.x - currentMouse.x);
        const targetDragY = (mouse.y - currentMouse.y);
        drag.x += (targetDragX - drag.x) * 0.1;
        drag.y += (targetDragY - drag.y) * 0.1;
        uniforms.uDrag.value.copy(drag);
        currentMouse.lerp(mouse, 0.08);
        uniforms.uMouse.value.copy(currentMouse);
        uniforms.uVelocity.value = dist;
        uniforms.uTime.value += 0.01;
        renderer.render(scene, camera);
      };
      animate();
    };

    init();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.set(e.clientX / window.innerWidth, 1.0 - (e.clientY / window.innerHeight));
    };

    const handleResize = () => {
      if (!renderer || !material) return;
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(requestId);
      renderer?.dispose();
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 80,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "expo.out",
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
    <main ref={containerRef} className="min-h-screen bg-[#F4F7FA] overflow-hidden w-full antialiased">
      <Header />
      <div className="relative h-[100dvh] flex items-center justify-center bg-black">
        <div ref={canvasContainerRef} className="absolute inset-0 z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#F4F7FA] z-1 pointer-events-none"></div>
        <div className="hero-content relative z-10 text-center space-y-8 md:space-y-12 px-6 w-full pointer-events-none">
          <span className="text-white tracking-[0.4em] md:tracking-[0.8em] uppercase text-[10px] md:text-xs font-bold block mb-4 px-4 md:px-6 py-2 bg-black/80 backdrop-blur-md rounded-full inline-block shadow-lg pointer-events-auto">BY INVITATION ONLY</span>
          <h1 className="text-6xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-luxury italic leading-none text-white drop-shadow-2xl">Marquee</h1>
          <div className="max-w-4xl mx-auto space-y-6 text-white">
            <p className="text-lg md:text-2xl font-luxury leading-relaxed italic opacity-90 drop-shadow-md">"Abhisarga was ideated to be the most niche real estate player in the country, towards which we strive with every project."</p>
            <p className="text-white/70 tracking-[0.4em] text-[10px] uppercase font-bold drop-shadow-md">EXCLUSIVE CONCEPT DEVELOPMENTS</p>
          </div>
          <div className="pt-6 md:pt-12 pointer-events-auto">
            <button className="px-10 md:px-16 py-4 md:py-6 bg-black text-white border border-white/20 font-bold tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-2xl rounded-lg uppercase text-sm md:text-base">Participate</button>
          </div>
        </div>
      </div>

      <section className="py-20 md:py-40 px-6 bg-white relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
            <div className="space-y-12 md:space-y-16 scroll-fade">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-luxury leading-tight text-[#1A1A1A]">Participation Profile</h2>
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="h-[1px] w-8 md:w-12 bg-black"></div>
                  <p className="text-black font-bold text-xl md:text-3xl tracking-tighter uppercase">Starting at 100M USD</p>
                </div>
              </div>
              <p className="text-[#4A4F55] text-lg md:text-xl leading-relaxed font-light">Abhisarga brings marquee properties from around the Globe (London, Paris, Los Angeles, Hyderabad and Delhi). These developments are available only through the Company.</p>
              <p className="text-[#1A1A1A] text-base md:text-lg leading-relaxed font-bold italic border-l-4 border-black pl-6 md:pl-8">With ticket sizes starting at 100 Million USD, Abhisarga is the chosen partner for market leaders.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 md:gap-y-12 gap-x-8 border-t border-[#E6ECF2] pt-12 md:pt-16">
                {[
                  { cat: 'Historic Estates', city: 'London' },
                  { cat: 'Luxury Penthouse', city: 'Paris' },
                  { cat: 'Elite Enclaves', city: 'Los Angeles' },
                  { cat: 'Concept Residences', city: 'Hyderabad' },
                  { cat: 'Prime Diplomatic', city: 'Delhi' },
                  { cat: 'Commercial Landmarks', city: 'Gurgaon' },
                ].map((item, i) => (
                  <div key={i} className="space-y-1 group cursor-default">
                    <span className="text-[10px] tracking-[0.3em] text-black uppercase font-bold opacity-60">{item.cat}</span>
                    <h3 className="text-2xl md:text-3xl font-luxury text-[#1A1A1A] group-hover:translate-x-2 transition-transform">{item.city}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mt-12 lg:mt-0 scroll-fade">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-[#E6ECF2] shadow-2xl">
                <img src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b307f871dd0d014c6219_marquee-properties.jpg" className="w-full h-full object-cover" alt="Global Property" />
              </div>
              <div className="absolute -bottom-6 -left-6 md:-bottom-12 md:-left-12 w-48 sm:w-64 md:w-80 aspect-square bg-[#1A1A1A] border border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 md:p-12 text-center rotate-2 shadow-2xl text-white">
                <p className="text-white font-luxury text-xl md:text-3xl italic mb-4">"Niche."</p>
                <p className="text-[9px] md:text-[10px] tracking-widest text-white/70 leading-relaxed uppercase font-bold">The world-class selection of high stature assets.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
