'use client';

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    gsap: any;
  }
}

export default function Hero() {
  const [isGsapReady, setIsGsapReady] = useState(false);

  // Check and wait for GSAP to load
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const checkGSAP = () => {
      if (window.gsap) {
        setIsGsapReady(true);
        clearInterval(interval);
      }
    };
    interval = setInterval(checkGSAP, 50);
    checkGSAP();
    return () => clearInterval(interval);
  }, []);

  // Run Hero GSAP Animations on load
  useEffect(() => {
    if (!isGsapReady) return;
    const gsap = window.gsap;

    const tl = gsap.timeline();
    tl.fromTo('.hero-badge', 
      { opacity: 0, y: -20, scale: 0.8 }, 
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
    )
    .fromTo('.hero-title', 
      { opacity: 0, y: 40 }, 
      { opacity: 1, y: 0, duration: 1, ease: 'power4.out' },
      '-=0.5'
    )
    .fromTo('.hero-subtitle', 
      { opacity: 0, letterSpacing: '0.1em' }, 
      { opacity: 1, letterSpacing: '0.2em', duration: 0.8, ease: 'power2.out' },
      '-=0.6'
    )
    .fromTo('.hero-desc', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-btn', 
      { opacity: 0, y: 15 }, 
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo('.hero-info', 
      { opacity: 0 }, 
      { opacity: 1, duration: 1, ease: 'power1.inOut' },
      '-=0.3'
    );
  }, [isGsapReady]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden grid-bg"
    >
      {/* Radial Gradient Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[150px] animate-pulse-slow pointer-events-none" />

      {/* Grid overlay shading */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 md:px-12 z-10 flex flex-col items-center text-center">
        {/* Animated Badge */}
        <div className="hero-badge opacity-0 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:border-white/20 transition-all duration-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold text-zinc-300">Open to new projects</span>
        </div>

        {/* Heading name */}
        <h1 className="hero-title opacity-0 text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight mb-4">
          <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            RAJIPH IQBAL GHANDI
          </span>
        </h1>

        {/* Animated Subheading */}
        <h2 className="hero-subtitle opacity-0 text-lg sm:text-2xl md:text-3xl font-medium mb-8 text-indigo-400 uppercase tracking-widest font-mono text-glow">
          Fullstack Developer
        </h2>

        {/* Description */}
        <p className="hero-desc opacity-0 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-12">
          Dedicated to building high-performance digital products by bridging complex backend logic with fluid, user-centric interfaces. Experienced in designing distributed architectures, optimizing system reliability, and delivering polished e-commerce and management solutions.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center">
          <a
            href="#projects"
            className="hero-btn opacity-0 w-full sm:w-auto px-8 py-4 text-sm font-semibold text-black bg-white rounded-full hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5 font-mono"
          >
            View Projects
          </a>
          <a
            href="/cv.pdf"
            download
            className="hero-btn opacity-0 w-full sm:w-auto px-8 py-4 text-sm font-semibold text-white bg-white/5 rounded-full border border-white/15 backdrop-blur-md hover:bg-white/10 transition-colors font-mono"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="hero-btn opacity-0 w-full sm:w-auto px-8 py-4 text-sm font-semibold text-zinc-400 hover:text-white transition-colors font-mono"
          >
            Contact Me &rarr;
          </a>
        </div>

        {/* Quick Contact Bar */}
        <div className="hero-info opacity-0 mt-20 flex flex-wrap justify-center gap-8 text-xs text-zinc-500 font-mono">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+62 857 7301 0823</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>felixarajiph@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Bandung, Indonesia</span>
          </div>
        </div>
      </div>

      {/* Down arrow scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-float pointer-events-none">
        <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">Scroll Down</span>
        <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
