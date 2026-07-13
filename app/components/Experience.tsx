'use client';

export default function Experience() {
  const responsibilities = [
    'Develop and maintain high-performing web applications, ensuring optimal user experience and system stability.',
    'Integrate third-party APIs and services to extend application functionality and streamline business operations.',
    'Implemented secure payment gateway integrations, significantly reducing transaction friction and improving checkout experience for e-commerce users.',
    'Engineered a custom web builder tool, empowering non-technical clients to manage content independently and effectively reducing support ticket volume.'
  ];

  const metrics = [
    { value: '-85%', label: 'Support tickets for content updates' },
    { value: '45ms', label: 'Average transaction gateway response time' },
    { value: '60%', label: 'Reduction in mobile app client API latency' },
    { value: '500k+', label: 'Daily payment transactions orchestrated' }
  ];

  return (
    <section id="experience" className="relative py-24 bg-black/40 dot-bg border-t border-white/5">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-4 mb-2">
            <span className="font-mono text-indigo-400 text-sm tracking-wider">04.</span>
            <span className="w-12 h-[1px] bg-indigo-500/50"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Work History
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline and Details Column */}
          <div className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/5 shadow-xl">
            {/* Header Info */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-6 mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                  Fullstack Developer
                </h3>
                <div className="flex items-center gap-2 text-indigo-400 font-medium">
                  <span>Kitech Digital</span>
                  <span className="w-1 h-1 rounded-full bg-indigo-400"></span>
                  <span className="text-sm">Bandung, ID</span>
                </div>
              </div>
              <span className="px-3 py-1 text-xs font-mono text-zinc-400 border border-white/10 rounded-full bg-white/5">
                2023 - 2026
              </span>
            </div>

            {/* Responsibilities list */}
            <div className="flex flex-col gap-5">
              <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Key Accomplishments
              </h4>
              <ul className="flex flex-col gap-4">
                {responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-zinc-300 text-sm leading-relaxed">
                    <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
