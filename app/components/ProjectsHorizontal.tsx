'use client';

import { useRef, useEffect, useState } from 'react';

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

type Project = {
  id: string;
  title: string;
  role: string;
  tags: string[];
  description: string;
  link?: string;
  gradient: string;
  glow: string;
  visual: React.ReactNode;
};

export default function ProjectsHorizontal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isGsapReady, setIsGsapReady] = useState(false);

  // Check and wait for GSAP to load from CDN
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    const checkGSAP = () => {
      if (window.gsap && window.ScrollTrigger) {
        setIsGsapReady(true);
        clearInterval(interval);
      }
    };
    
    interval = setInterval(checkGSAP, 50);
    checkGSAP();
    
    return () => clearInterval(interval);
  }, []);

  // GSAP ScrollTrigger Pinned Horizontal Scroll Animation
  useEffect(() => {
    if (!isGsapReady) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const inner = innerRef.current;
    const scrollWrapper = scrollRef.current;
    if (!container || !inner || !scrollWrapper) return;

    // Use gsap.context for bulletproof React StrictMode mounting and cleanup
    const ctx = gsap.context((self: any) => {
      const getScrollAmount = () => {
        let scrollWidth = scrollWrapper.scrollWidth;
        // Calculate needed scroll. We add a 150px buffer so the last card has padding at the end of the screen
        let amount = scrollWidth - window.innerWidth + 150;
        return amount > 0 ? amount : 0;
      };

      if (getScrollAmount() <= 0) return;

      // Pin the inner container inside the outer section trigger
      const scrollTween = gsap.to(scrollWrapper, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: inner, // Pin the inner element so spacing behaves correctly in block flows
          scrub: 1, // Smooth scrub linking scrollbar with animation
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
          onUpdate: (self: any) => {
            setScrollProgress(self.progress);
          }
        }
      });

      // Add entry fade-in scale animation for project cards
      const cards = self.selector?.('.project-card') || [];
      cards.forEach((card: HTMLElement) => {
        gsap.fromTo(card,
          { opacity: 0.8, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween, // Link card entry trigger to parent scroll
              start: 'left right-=10%',
              end: 'right left+=10%',
              scrub: true,
            }
          }
        );
      });
    }, containerRef); // Scope selections and elements to the containerRef

    // Refresh triggers to ensure correct measurement calculations
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      ctx.revert(); // Safely reverts all animations and kills ScrollTriggers, removing DOM spacers
    };
  }, [isGsapReady]);

  // Fallback React Pinned Scroll (only runs if GSAP is offline/blocked)
  useEffect(() => {
    if (isGsapReady) return;

    const container = containerRef.current;
    const scrollWrapper = scrollRef.current;
    if (!container || !scrollWrapper) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollHeight = rect.height - window.innerHeight;
      const maxScrollX = scrollWrapper.scrollWidth - window.innerWidth;

      if (scrollHeight <= 0 || maxScrollX <= 0) return;

      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const progress = -rect.top / scrollHeight;
        setScrollProgress(progress);
        scrollWrapper.style.transform = `translateX(-${progress * maxScrollX}px)`;
      } else if (rect.top > 0) {
        setScrollProgress(0);
        scrollWrapper.style.transform = `translateX(0px)`;
      } else if (rect.bottom < window.innerHeight) {
        setScrollProgress(1);
        scrollWrapper.style.transform = `translateX(-${maxScrollX}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isGsapReady]);



  const projects: Project[] = [
    {
      id: 'safiro-jewelry',
      title: 'Safiro Jewelry',
      role: 'Fullstack Developer',
      tags: ['WordPress', 'WooCommerce', 'Alpine.js', 'GSAP', 'Swiper'],
      description: 'Built a sleek, responsive WooCommerce site using WordPress, Alpine.js, GSAP, and Swiper for seamless shopping.',
      link: 'https://safirojewelry.com',
      gradient: 'from-amber-400 to-orange-600',
      glow: 'shadow-orange-500/10 hover:shadow-orange-500/20',
      visual: (
        <div className="w-full h-full flex flex-col p-4 bg-zinc-950/90 rounded-xl border border-white/5 font-sans">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-4">
            <span className="text-amber-500 font-serif font-bold tracking-widest text-[10px]">SAFIRO</span>
            <div className="flex gap-2">
              <span className="w-4 h-1 bg-white/10 rounded-full"></span>
              <span className="w-4 h-1 bg-white/10 rounded-full"></span>
              <span className="w-4 h-1 bg-amber-500/50 rounded-full"></span>
            </div>
          </div>
          {/* Hero Banner Skeleton */}
          <div className="w-full h-20 bg-gradient-to-tr from-amber-900/20 to-orange-900/10 rounded-lg border border-amber-500/10 flex items-center justify-center mb-4 relative overflow-hidden">
             <div className="absolute inset-0 bg-white/5 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
             <span className="text-amber-500/40 font-serif text-xs tracking-widest relative z-10">ELEGANCE</span>
          </div>
          {/* Products Grid */}
          <div className="grid grid-cols-3 gap-2">
            <div className="aspect-square bg-white/5 rounded-md border border-white/5"></div>
            <div className="aspect-square bg-white/5 rounded-md border border-white/5"></div>
            <div className="aspect-square bg-amber-500/10 rounded-md border border-amber-500/20"></div>
          </div>
        </div>
      )
    },
    {
      id: 'hiqua',
      title: 'HiQua',
      role: 'Fullstack Developer',
      tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
      description: 'Developed a sports center product catalog and company profile website with an integrated article publishing system.',
      link: 'https://hiqua.id',
      gradient: 'from-cyan-400 to-blue-600',
      glow: 'shadow-blue-500/10 hover:shadow-blue-500/20',
      visual: (
        <div className="w-full h-full flex flex-col p-4 bg-zinc-950/90 rounded-xl border border-white/5 font-sans">
          {/* Navbar */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-blue-400 font-bold text-xs italic">HIQUA</span>
            <div className="flex gap-1.5">
              <span className="w-6 h-1 bg-white/20 rounded-full"></span>
              <span className="w-6 h-1 bg-white/10 rounded-full"></span>
            </div>
          </div>
          {/* Content Area */}
          <div className="flex gap-3 h-full">
            {/* Sidebar Filter */}
            <div className="w-1/3 flex flex-col gap-2">
              <div className="w-full h-2 bg-white/10 rounded-full"></div>
              <div className="w-3/4 h-2 bg-white/5 rounded-full"></div>
              <div className="w-5/6 h-2 bg-white/5 rounded-full"></div>
              <div className="mt-2 w-full h-12 bg-blue-500/10 border border-blue-500/20 rounded flex items-center justify-center text-[8px] text-blue-400">Promo</div>
            </div>
            {/* Grid */}
            <div className="w-2/3 grid grid-cols-2 gap-2 h-full">
              <div className="bg-white/5 rounded border border-white/5 h-16"></div>
              <div className="bg-white/5 rounded border border-white/5 h-16"></div>
              <div className="bg-blue-500/20 rounded border border-blue-500/30 h-16 relative overflow-hidden">
                <div className="absolute bottom-0 w-full h-4 bg-blue-500/40"></div>
              </div>
              <div className="bg-white/5 rounded border border-white/5 h-16"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'olaundry',
      title: 'OLaundry',
      role: 'Frontend Developer',
      tags: ['HTML/CSS', 'JavaScript', 'Tailwind CSS'],
      description: 'Created a promotional website for a laundry service in Yogyakarta, allowing customers to easily find and contact them.',
      link: 'https://kitatechnology.com/preview/dev/iqbal/olaundry',
      gradient: 'from-sky-400 to-indigo-500',
      glow: 'shadow-sky-500/10 hover:shadow-sky-500/20',
      visual: (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-zinc-950/90 rounded-xl border border-white/5 font-sans relative overflow-hidden">
          {/* Decorative Bubbles */}
          <div className="absolute top-2 left-4 w-6 h-6 rounded-full border border-sky-400/30"></div>
          <div className="absolute top-6 right-8 w-4 h-4 rounded-full border border-sky-400/20"></div>
          <div className="absolute bottom-4 left-1/2 w-8 h-8 rounded-full border border-sky-400/10"></div>
          
          <div className="text-sky-400 font-black text-sm tracking-wider mb-2 z-10">OLAUNDRY</div>
          <div className="w-3/4 h-1 bg-white/20 rounded-full mb-1 z-10"></div>
          <div className="w-1/2 h-1 bg-white/10 rounded-full mb-4 z-10"></div>
          
          <div className="px-4 py-1.5 bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-full text-[8px] font-bold z-10">
            ORDER SEKARANG
          </div>
        </div>
      )
    },
    {
      id: 'discord-bot',
      title: 'Discord Bot Task System',
      role: 'Backend Developer',
      tags: ['Node.js', 'Discord.js', 'Notion API', 'Telegram API'],
      description: 'Built a bot integrated with Notion for Discord and Telegram to create, update, and manage tasks seamlessly.',
      gradient: 'from-violet-500 to-fuchsia-600',
      glow: 'shadow-violet-500/10 hover:shadow-violet-500/20',
      visual: (
        <div className="w-full h-full flex flex-col p-4 bg-zinc-950/90 rounded-xl border border-white/5 font-mono text-[9px]">
          {/* Discord/Terminal mock */}
          <div className="flex gap-2 items-center mb-3 border-b border-white/10 pb-2">
            <div className="w-4 h-4 rounded-full bg-violet-500/30 flex items-center justify-center text-[6px] text-violet-300">#</div>
            <span className="text-zinc-400">task-management</span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <div className="w-4 h-4 rounded-full bg-zinc-800 shrink-0"></div>
              <div>
                <span className="text-violet-400 font-bold">@User</span>
                <div className="text-zinc-300 mt-0.5">/task new "Fix payment gateway API"</div>
              </div>
            </div>
            <div className="flex gap-2 pl-2 border-l-2 border-violet-500/50">
              <div className="w-4 h-4 rounded-full bg-fuchsia-500/20 shrink-0 flex items-center justify-center border border-fuchsia-500/30">🤖</div>
              <div>
                <span className="text-fuchsia-400 font-bold">Notion Bot</span>
                <div className="bg-white/5 border border-white/5 rounded p-1.5 mt-1">
                  <div className="text-emerald-400 mb-1">✅ Task created successfully</div>
                  <div className="text-zinc-500">ID: NOTION-482</div>
                  <div className="text-zinc-500">Status: To Do</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'dksh',
      title: 'DKSH Snack Pairs',
      role: 'Frontend Developer',
      tags: ['React', 'Next.js', 'Tailwind CSS'],
      description: 'Developed a promotional microsite for a snack brand by DKSH, enhancing product visibility and driving customer engagement.',
      link: 'https://kitatechnology.com/preview/dev/iqbal/microsite/dksh-june-2025',
      gradient: 'from-rose-500 to-pink-600',
      glow: 'shadow-rose-500/10 hover:shadow-rose-500/20',
      visual: (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-rose-950/20 rounded-xl border border-rose-500/10 font-sans relative overflow-hidden">
          {/* Dynamic BG elements */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 bg-pink-500/20 rounded-full blur-lg"></div>
          
          <div className="w-full h-1/2 bg-gradient-to-b from-rose-500/20 to-transparent rounded-t-lg border-t border-x border-rose-500/20 flex items-center justify-center flex-col gap-1 z-10">
            <div className="text-rose-400 font-black text-xs">SNACK PAIRS</div>
            <div className="text-[7px] text-pink-300">Discover your perfect combo</div>
          </div>
          <div className="w-full flex justify-center gap-2 mt-[-10px] z-20">
            <div className="w-10 h-12 bg-rose-500/30 rounded border border-rose-500/40 shadow-lg backdrop-blur-sm -rotate-6"></div>
            <div className="w-10 h-12 bg-pink-500/30 rounded border border-pink-500/40 shadow-lg backdrop-blur-sm rotate-6"></div>
          </div>
        </div>
      )
    },
    {
      id: 'vanilla-ui',
      title: 'Vanilla Unstyled UI',
      role: 'Creator & Maintainer',
      tags: ['Alpine.js', 'Tailwind CSS', 'UI Library', 'Open Source'],
      description: 'Created a flexible, unstyled UI component library for Tailwind CSS and Alpine.js to build fully custom interfaces.',
      link: 'https://felixa1243.github.io/vanilla-classic-ui/',
      gradient: 'from-emerald-400 to-teal-500',
      glow: 'shadow-emerald-500/10 hover:shadow-emerald-500/20',
      visual: (
        <div className="w-full h-full flex flex-col p-4 bg-zinc-950/90 rounded-xl border border-white/5 font-mono text-[8px]">
          {/* Component Mockups */}
          <div className="text-emerald-400 mb-2 font-bold text-[10px]">{'<UI.Components />'}</div>
          <div className="grid grid-cols-2 gap-2 h-full">
            <div className="bg-white/5 border border-white/10 rounded p-2 flex flex-col gap-1.5">
              <span className="text-zinc-500">Toggle</span>
              <div className="w-6 h-3 bg-emerald-500/40 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-emerald-400 rounded-full"></div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded p-2 flex flex-col gap-1.5">
              <span className="text-zinc-500">Button</span>
              <div className="w-full h-4 bg-zinc-800 rounded flex items-center justify-center text-zinc-400">Hover</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded p-2 flex flex-col gap-1 col-span-2">
              <span className="text-zinc-500">Dropdown Menu</span>
              <div className="w-full bg-zinc-900 border border-zinc-800 rounded p-1">
                <div className="w-full h-2 bg-white/10 rounded mb-0.5"></div>
                <div className="w-full h-2 bg-emerald-500/20 rounded mb-0.5 border border-emerald-500/30"></div>
                <div className="w-full h-2 bg-white/5 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'grenadier',
      title: 'Grenadier',
      role: 'Frontend Developer',
      tags: ['Next.js', 'Tailwind CSS', 'WordPress', 'Elementor'],
      description: 'Spearheaded the comprehensive revamp of the Grenadier corporate website. Engineered a high-performance frontend using Next.js and Tailwind CSS, seamlessly integrated with a headless WordPress backend.',
      link: 'https://grenadierinternational.com.sg/',
      gradient: 'from-slate-500 to-blue-700',
      glow: 'shadow-blue-500/10 hover:shadow-blue-500/20',
      visual: (
        <div className="w-full h-full flex flex-col p-4 bg-zinc-950/90 rounded-xl border border-white/5 font-sans">
          {/* Corporate Header */}
          <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
            <span className="text-slate-300 font-bold tracking-widest text-[10px] uppercase">GRENADIER</span>
            <div className="flex gap-1.5">
              <span className="w-3 h-0.5 bg-slate-500/50 rounded-full"></span>
              <span className="w-3 h-0.5 bg-slate-500/50 rounded-full"></span>
              <span className="w-3 h-0.5 bg-blue-500/80 rounded-full"></span>
            </div>
          </div>
          {/* Hero Image frame */}
          <div className="w-full h-24 bg-gradient-to-b from-slate-800/40 to-transparent border border-slate-700/30 rounded flex items-end p-2 relative overflow-hidden mb-3">
             <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 blur-xl"></div>
             <div className="w-2/3 h-2 bg-white/20 rounded-full"></div>
          </div>
          {/* Text content bars */}
          <div className="flex flex-col gap-1.5">
             <div className="w-full h-1 bg-white/10 rounded-full"></div>
             <div className="w-4/5 h-1 bg-white/10 rounded-full"></div>
             <div className="w-1/2 h-1 bg-white/5 rounded-full"></div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative w-full bg-black z-20"
      style={!isGsapReady ? { height: `calc(100vh + ${(projects.length * 550) + 500}px)` } : undefined}
    >
      {/* Pinned Viewport Container */}
      <div 
        ref={innerRef}
        className={isGsapReady 
          ? "w-full h-screen overflow-hidden flex items-center relative bg-black z-20" 
          : "sticky top-0 h-screen w-full overflow-hidden flex items-center bg-black z-20"
        }
      >
        {/* Subtle Background Header Text */}
        <div className="absolute top-24 left-16 select-none pointer-events-none z-0">
          <span className="text-7xl sm:text-9xl font-black text-white/[0.02] tracking-tighter uppercase font-mono block">
            Portfolio
          </span>
          <span className="text-3xl sm:text-5xl font-bold text-white/[0.04] tracking-tight uppercase font-mono block -mt-4">
            Recent Work
          </span>
        </div>

        {/* Horizontal Moving Elements Track */}
        <div
          ref={scrollRef}
          className="absolute left-0 top-0 bottom-0 flex gap-12 items-center px-16 md:px-24 will-change-transform w-max"
        >
          {/* Card 0: Welcome Section Header */}
          <div className="w-[300px] sm:w-[450px] shrink-0 flex flex-col justify-center h-auto z-10">
            <div className="flex items-center gap-4 mb-2">
              <span className="font-mono text-indigo-400 text-sm tracking-wider">03.</span>
              <span className="w-12 h-[1px] bg-indigo-500/50"></span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-6">
              Featured Projects
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed mb-8">
              A gallery of web builders, transaction gateways, microservice architectures, and database orchestrations built for production usage.
            </p>
            <div className="flex items-center gap-3 text-zinc-500 text-sm font-mono animate-float">
              <span>{isGsapReady ? 'Scroll down to explore' : 'Scroll down or swipe left'}</span>
              <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>

            {/* Scroll Progress Bar Indicator */}
            <div className="w-full bg-white/5 h-1 rounded-full mt-10 overflow-hidden relative">
              <div
                className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-75"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>

          {/* Map Project Cards */}
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-card w-[320px] sm:w-[500px] md:w-[550px] shrink-0 rounded-2xl bg-white/[0.02] border border-white/5 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-stretch justify-between shadow-2xl transition-all duration-300 hover:border-white/10 ${project.glow} backdrop-blur-md`}
            >
              {/* Info Column */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  {/* Role Badge */}
                  <span className="text-[10px] font-mono text-indigo-400 tracking-widest uppercase border border-indigo-500/30 px-2 py-0.5 rounded bg-indigo-500/10 w-fit mb-4 block">
                    {project.role}
                  </span>
                  
                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* External Link */}
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-mono text-white transition-colors mb-6 group"
                    >
                      Visit Project
                      <svg className="w-3 h-3 text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-zinc-500 bg-zinc-900 border border-white/5 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Graphic Mockup Column */}
              <div className="w-full md:w-[200px] shrink-0 aspect-[4/3] md:aspect-auto md:h-full flex items-center justify-center">
                <div className="w-full h-full relative rounded-xl overflow-hidden bg-gradient-to-br from-zinc-900 to-black p-1 shadow-inner border border-white/5">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5 blur-xl`} />
                  {project.visual}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
