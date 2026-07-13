'use client';

import { useState } from 'react';

type Skill = {
  name: string;
  level: string; // e.g. 'Advanced', 'Intermediate'
};

type SkillCategory = {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories: SkillCategory[] = [
    {
      id: 'backend',
      title: 'Backend & Architecture',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      skills: [
        { name: 'Go Fiber / GORM', level: 'Advanced' },
        { name: 'Go Concurrency', level: 'Advanced' },
        { name: 'Microservices Design', level: 'Advanced' },
        { name: 'gRPC & REST APIs', level: 'Advanced' },
        { name: 'BFF (Backend for Frontend)', level: 'Advanced' },
        { name: 'Asymmetric Authentication', level: 'Advanced' },
        { name: 'Centralized Auth systems', level: 'Advanced' }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend & Styling',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      skills: [
        { name: 'Tailwind CSS', level: 'Expert' },
        { name: 'PostCSS & SCSS / LESS', level: 'Advanced' },
        { name: 'React / Next.js', level: 'Advanced' },
        { name: 'Livewire', level: 'Advanced' },
        { name: 'WordPress / Elementor', level: 'Expert' }
      ]
    },
    {
      id: 'databases',
      title: 'Databases & Caching',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      skills: [
        { name: 'PostgreSQL', level: 'Advanced' },
        { name: 'MySQL', level: 'Advanced' },
        { name: 'Redis (Caching)', level: 'Advanced' },
        { name: 'Redis Pub/Sub', level: 'Intermediate' }
      ]
    },
    {
      id: 'frameworks',
      title: 'Frameworks & CMS',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      skills: [
        { name: 'Laravel', level: 'Expert' },
        { name: 'Filament Admin', level: 'Expert' },
        { name: 'CodeIgniter', level: 'Intermediate' }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps & Tools',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      skills: [
        { name: 'GitHub Actions', level: 'Advanced' },
        { name: 'Git & Version Control', level: 'Expert' },
        { name: 'Docker', level: 'Intermediate' }
      ]
    }
  ];

  const filteredCategories = activeCategory === 'all' 
    ? categories 
    : categories.filter(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="relative py-24 bg-black/20 dot-bg border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-4 mb-2">
            <span className="font-mono text-indigo-400 text-sm tracking-wider">02.</span>
            <span className="w-12 h-[1px] bg-indigo-500/50"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Skills & Expertise
          </h2>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-white/5 pb-6">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                : 'text-zinc-400 hover:text-white border border-transparent'
            }`}
          >
            All Skills
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-zinc-400 hover:text-white border border-transparent'
              }`}
            >
              {cat.icon}
              {cat.title.split(' ')[0]} {/* First word for mobile brevity */}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col glow-card"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="px-3 py-2 rounded-xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-300 flex items-center gap-2 text-xs group"
                  >
                    <span className="text-zinc-300 group-hover:text-white transition-colors font-medium">
                      {skill.name}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-500 group-hover:text-indigo-400 transition-colors uppercase tracking-widest border-l border-white/10 pl-2">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
