import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ProjectsHorizontal from './components/ProjectsHorizontal';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function Home() {
  return (
    <>
      {/* Floating Header */}
      <Navbar />

      {/* Main Container - Standard block flow to prevent flex-basis conflicts with GSAP pinning */}
      <main className="flex-1 w-full bg-black">
        {/* Sections */}
        <Hero />
        <About />
        <Skills />
        <ProjectsHorizontal />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-white/5 bg-[#030303] text-center font-mono text-[10px] text-zinc-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} Rajiph Iqbal Ghandi. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="mailto:felixarajiph@gmail.com" className="hover:text-white transition-colors">
              Email
            </a>
            <a href="tel:+6285773010823" className="hover:text-white transition-colors">
              Phone
            </a>
            <span className="text-zinc-600">Bandung, Indonesia</span>
          </div>
        </div>
      </footer>
    </>
  );
}
