import { useState, useEffect } from 'react';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function NavDots() {
  const [active, setActive] = useState('about');
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    // Observe sections inside the scrollable left panel
    const observers = sections.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        {
          root: document.getElementById('scroll-container'),
          threshold: 0.4,
        }
      );
      observer.observe(el);
      return observer;
    });

    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const container = document.getElementById('scroll-container');
    if (el && container) {
      container.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed left-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-5 hidden lg:flex">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          onMouseEnter={() => setHovered(id)}
          onMouseLeave={() => setHovered(null)}
          className="group relative flex items-center gap-3"
          aria-label={label}
        >
          {/* Label tooltip */}
          <span
            className={`absolute left-5 text-[0.7rem] font-semibold uppercase tracking-widest text-[#0284C7] whitespace-nowrap transition-all duration-200 ${
              hovered === id ? 'opacity-100 translate-x-1' : 'opacity-0 translate-x-0'
            }`}
          >
            {label}
          </span>

          {/* Dot */}
          <span
            className={`block rounded-full transition-all duration-300 ${
              active === id
                ? 'w-2 h-2 bg-[#0284C7]'
                : 'w-1.5 h-1.5 bg-[#0284C7]/30 group-hover:bg-[#0284C7]/60'
            }`}
          />
        </button>
      ))}
    </nav>
  );
}
