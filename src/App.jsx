import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import NavDots from './components/NavDots';
import FadeInSection from './components/FadeInSection';

function App() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen font-sans selection:bg-[#0284C7] selection:text-white">

      {/* Navigation dots (desktop only, fixed left side) */}
      <NavDots />

      {/* ── KIRI: Konten scrollable ── */}
      <main
        id="scroll-container"
        className="order-2 lg:order-1 w-full lg:w-[52%] bg-[#F4F7FA] text-[#0F172A] lg:h-screen lg:overflow-y-auto"
      >
        <div className="max-w-[520px] mx-auto px-10 py-20 lg:py-28 space-y-24">
          <FadeInSection><About /></FadeInSection>
          <FadeInSection><Experience /></FadeInSection>
          <FadeInSection><Education /></FadeInSection>
          <FadeInSection><Skills /></FadeInSection>
          <FadeInSection><Projects /></FadeInSection>
          <FadeInSection><Contact /></FadeInSection>

          {/* Footer */}
          <FadeInSection>
            <div className="pt-24 pb-8 flex flex-col items-center justify-center text-center gap-1.5 text-[#0F172A]/40 hover:text-[#0F172A]/80 transition-colors">
              <p className="text-[0.7rem] font-semibold tracking-widest uppercase">Designed & Built by Akmal Azzary</p>
              <p className="text-[0.65rem] font-medium tracking-wide">© 2026 All Rights Reserved.</p>
            </div>
          </FadeInSection>
        </div>
      </main>

      {/* ── KANAN: Hero sticky ── */}
      <aside className="order-1 lg:order-2 w-full lg:w-[48%] lg:h-screen lg:sticky lg:top-0 bg-[#0F172A]">
        <Hero />
      </aside>

    </div>
  );
}

export default App;
