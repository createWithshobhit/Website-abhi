"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

interface WebGLSliderProps {
  slides: string[];
}

const WebGLSlider: React.FC<WebGLSliderProps> = ({ slides }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState<number[]>(slides.map(() => 0));
  
  const stateRef = useRef({ currentIndex: 0, isTransitioning: false });
  const texturesRef = useRef<THREE.Texture[]>([]);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: false, alpha: false });
    rendererRef.current = renderer;

    const w = containerRef.current.clientWidth;
    const h = containerRef.current.clientHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const vertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
    const fragmentShader = `
      uniform sampler2D uTexture1, uTexture2;
      uniform float uProgress;
      uniform vec2 uResolution, uTexture1Size, uTexture2Size;
      varying vec2 vUv;

      vec2 getCoverUV(vec2 uv, vec2 textureSize) {
          vec2 s = uResolution / textureSize;
          float scale = max(s.x, s.y);
          vec2 scaledSize = textureSize * scale;
          vec2 offset = (uResolution - scaledSize) * 0.5;
          return (uv * uResolution - offset) / scaledSize;
      }
      
      vec4 glassEffect(vec2 uv, float progress) {
          float time = progress * 5.0;
          vec2 uv1 = getCoverUV(uv, uTexture1Size); 
          vec2 uv2 = getCoverUV(uv, uTexture2Size);
          
          float maxR = length(uResolution) * 0.85; 
          float br = progress * maxR;
          vec2 p = uv * uResolution; 
          vec2 c = uResolution * 0.5;
          float d = length(p - c); 
          float nd = d / max(br, 0.001);
          float param = smoothstep(br + 3.0, br - 3.0, d);
          
          vec4 img;
          if (param > 0.0) {
               float ro = 0.08 * pow(smoothstep(0.3, 1.0, nd), 1.5);
               vec2 dir = (d > 0.0) ? (p - c) / d : vec2(0.0);
               vec2 distUV = uv2 - dir * ro;
               distUV += vec2(sin(time + nd * 10.0), cos(time * 0.8 + nd * 8.0)) * 0.015 * nd * param;
               
               float ca = 0.02 * pow(smoothstep(0.3, 1.0, nd), 1.2);
               img = vec4(texture2D(uTexture2, distUV + dir * ca * 1.2).r, texture2D(uTexture2, distUV + dir * ca * 0.2).g, texture2D(uTexture2, distUV - dir * ca * 0.8).b, 1.0);
               
               float rim = smoothstep(0.95, 1.0, nd) * (1.0 - smoothstep(1.0, 1.01, nd));
               img.rgb += rim * 0.08;
          } else { 
              img = texture2D(uTexture2, uv2); 
          }
          
          vec4 oldImg = texture2D(uTexture1, uv1);
          if (progress > 0.95) img = mix(img, texture2D(uTexture2, uv2), (progress - 0.95) / 0.05);
          
          return mix(oldImg, img, param);
      }

      void main() {
          gl_FragColor = glassEffect(vUv, uProgress);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture1: { value: null }, uTexture2: { value: null }, uProgress: { value: 0 },
        uResolution: { value: new THREE.Vector2(w, h) },
        uTexture1Size: { value: new THREE.Vector2(1, 1) }, uTexture2Size: { value: new THREE.Vector2(1, 1) }
      },
      vertexShader, fragmentShader
    });
    materialRef.current = material;

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

    const loadTextures = async () => {
      const loader = new THREE.TextureLoader();
      const loadedTextures = await Promise.all(slides.map(src => 
        new Promise<THREE.Texture>((resolve) => {
          loader.load(src, t => {
            t.minFilter = THREE.LinearFilter;
            t.magFilter = THREE.LinearFilter;
            t.userData = { size: new THREE.Vector2(t.image.width, t.image.height) };
            resolve(t);
          });
        })
      ));
      texturesRef.current = loadedTextures;

      if (loadedTextures.length >= 2) {
        material.uniforms.uTexture1.value = loadedTextures[0];
        material.uniforms.uTexture2.value = loadedTextures[1];
        material.uniforms.uTexture1Size.value = loadedTextures[0].userData.size;
        material.uniforms.uTexture2Size.value = loadedTextures[1].userData.size;
        startAutoSlide();
      }
    };

    loadTextures();

    const animate = () => {
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      renderer.setSize(w, h);
      material.uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      renderer.dispose();
      scene.clear();
    };
  }, [slides]);

  const startAutoSlide = () => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    const speed = 5000;
    const interval = 50;
    const inc = (100 / speed) * interval;
    
    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        const next = [...prev];
        next[stateRef.current.currentIndex] += inc;
        if (next[stateRef.current.currentIndex] >= 100) {
          next[stateRef.current.currentIndex] = 0;
          handleNext();
        }
        return next;
      });
    }, interval);
  };

  const goto = (nextIndex: number) => {
    if (stateRef.current.isTransitioning || nextIndex === stateRef.current.currentIndex || !materialRef.current) return;
    
    setIsTransitioning(true);
    stateRef.current.isTransitioning = true;
    
    // Reset progress of old slide
    setProgress(prev => {
      const next = [...prev];
      next[stateRef.current.currentIndex] = 0;
      return next;
    });

    const textures = texturesRef.current;
    materialRef.current.uniforms.uTexture1.value = textures[stateRef.current.currentIndex];
    materialRef.current.uniforms.uTexture2.value = textures[nextIndex];
    materialRef.current.uniforms.uTexture1Size.value = textures[stateRef.current.currentIndex].userData.size;
    materialRef.current.uniforms.uTexture2Size.value = textures[nextIndex].userData.size;
    materialRef.current.uniforms.uProgress.value = 0;

    gsap.to(materialRef.current.uniforms.uProgress, {
      value: 1,
      duration: 2.5,
      ease: "power2.inOut",
      onComplete: () => {
        if (materialRef.current) {
          materialRef.current.uniforms.uProgress.value = 0;
          materialRef.current.uniforms.uTexture1.value = textures[nextIndex];
          materialRef.current.uniforms.uTexture1Size.value = textures[nextIndex].userData.size;
        }
        setIsTransitioning(false);
        stateRef.current.isTransitioning = false;
        setCurrentIndex(nextIndex);
        stateRef.current.currentIndex = nextIndex;
      }
    });
  };

  const handlePrev = () => {
    goto((stateRef.current.currentIndex - 1 + slides.length) % slides.length);
    startAutoSlide();
  };
  
  const handleNext = () => {
    goto((stateRef.current.currentIndex + 1) % slides.length);
    startAutoSlide();
  };

  return (
    <div ref={containerRef} className="relative w-full h-[60vh] md:h-screen overflow-hidden bg-black rounded-3xl group">
      <canvas ref={canvasRef} className="w-full h-full"></canvas>
      <button onClick={handlePrev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 z-20">←</button>
      <button onClick={handleNext} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 z-20">→</button>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <div 
            key={i} 
            onClick={() => {
              goto(i);
              startAutoSlide();
            }}
            className="w-12 h-1 rounded-full cursor-pointer bg-white/20 overflow-hidden relative"
          >
            <div 
              className="absolute top-0 left-0 h-full bg-white transition-all duration-75"
              style={{ width: `${progress[i]}%` }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WebGLSlider;
