import ThemeProvider from '@/components/ThemeProvider';
import Loader from '@/components/Loader';
import AnimatedBackground from '@/components/AnimatedBackground';
import ThreeDBackground from '@/components/ThreeDBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import MobileDock from '@/components/MobileDock';

export default function Home() {
  return (
    <ThemeProvider>
      <Loader />
      <main className="min-h-screen overflow-hidden bg-slate-950 text-white light:bg-slate-50 light:text-slate-950">
        <div className="fixed inset-0 -z-30 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,.18),transparent_32%),linear-gradient(135deg,#020617,#07111f_48%,#030712)] light:bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,.14),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(20,184,166,.12),transparent_32%),linear-gradient(135deg,#f8fafc,#eef6ff_48%,#ffffff)]" />
        <ThreeDBackground />
        <AnimatedBackground />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <MobileDock />
      </main>
    </ThemeProvider>
  );
}
