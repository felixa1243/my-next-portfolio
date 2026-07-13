'use client';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-black/40 dot-bg border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-4 mb-2">
            <span className="font-mono text-indigo-400 text-sm tracking-wider">01.</span>
            <span className="w-12 h-[1px] bg-indigo-500/50"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Story Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-300">
            <p className="leading-relaxed text-lg">
              Hello! I'm Rajiph, a Fullstack Developer who thrives at the intersection of complex backend architecture and responsive, fluid user interfaces. My journey is driven by a deep curiosity about system design and a passion for engineering solid, high-performance web products.
            </p>
            <p className="leading-relaxed">
              Throughout my career, I've worked across the full software life cycle—designing distributed microservices, building secure e-commerce integrations, and tailoring internal administration tools. I enjoy taking on technical challenges that require both creative problem solving and rigorous attention to performance and security.
            </p>
            <p className="leading-relaxed">
              When I'm not writing code or configuring CI/CD pipelines, I focus on expanding my knowledge in Data Science to better understand how data patterns can drive intelligent system designs and elevate product user experiences.
            </p>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="text-2xl font-bold text-white mb-1">3+</div>
                <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Years Professional Experience</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="text-2xl font-bold text-white mb-1">150+</div>
                <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Happy Clients Served</div>
              </div>
            </div>
          </div>

          {/* Education & Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-6">Education</h3>
              
              <div className="flex flex-col gap-6">
                {/* Education Item 1 */}
                <div className="relative pl-6 border-l border-indigo-500/30">
                  {/* Timeline bullet */}
                  <span className="absolute top-1 left-0 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-black border-2 border-indigo-500 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-white"></span>
                  </span>
                  
                  <span className="text-xs font-mono text-indigo-400">2025 - Present</span>
                  <h4 className="text-base font-semibold text-white mt-1">Bachelor of Data Science</h4>
                  <p className="text-sm text-zinc-400">Universitas Terbuka</p>
                </div>

                {/* Education Item 2 */}
                <div className="relative pl-6 border-l border-zinc-500/20">
                  {/* Timeline bullet */}
                  <span className="absolute top-1 left-0 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-black border-2 border-zinc-600 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-zinc-600"></span>
                  </span>
                  
                  <span className="text-xs font-mono text-zinc-500">2016 - 2019</span>
                  <h4 className="text-base font-semibold text-white mt-1">Computer and Networking Major</h4>
                  <p className="text-sm text-zinc-400">SMK Negeri 1 Garut</p>
                </div>
              </div>
            </div>

            {/* Quick Profile Info */}
            <div className="p-6 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-4 font-mono text-sm">
              <h3 className="text-xs text-zinc-400 uppercase tracking-widest">Personal Details</h3>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-500">Location:</span>
                <span className="text-zinc-300">Bandung, ID</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-500">Employment:</span>
                <span className="text-indigo-400">Full-Time / Contract</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-zinc-500">Availability:</span>
                <span className="text-emerald-400">Immediate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
