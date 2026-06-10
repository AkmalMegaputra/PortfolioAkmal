import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const projectsData = [
  {
    title: 'NBDS Banking QA — Bank Mandiri',
    role: 'Software QA Tester',
    period: 'Mar 2026 — Present',
    desc: 'End-to-end QA for the New Branch Delivery System (NBDS), covering functional testing, UAT, regression, BVT, TVT, and production validation for Closing Epic modules.',
    images: [
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80'
    ],
    tech: ['JIRA', 'Postman', 'UAT', 'Regression Testing'],
  },
  {
    title: 'SplitGo: AI-Powered Split Bill App',
    role: 'Mobile App Developer',
    period: 'Jun 2026 — Present',
    desc: 'An intelligent mobile application built with Flutter and Firebase. Features AI-powered receipt scanning using Google Generative AI (Gemini OCR) for automatic item extraction, secure authentication, real-time database with Firestore, and QR code integration for seamless payment sharing.',
    images: [
      '/splitgo1.png',
      '/splitgo2.png',
      '/splitgo3.png'
    ],
    tech: ['Flutter', 'Firebase', 'Gemini AI OCR', 'Dart'],
  },
  {
    title: 'Web-Based Geographic Information System',
    role: 'Full-Stack Developer',
    period: 'Feb 2025 — Jul 2025',
    desc: 'Developed a GIS platform to visualize green open space distribution across 30 districts in Bandung City. Applied K-Means clustering with KNIME and built with MERN stack using Extreme Programming methodology.',
    images: [
      'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518281361980-b26bfd556770?auto=format&fit=crop&w=800&q=80'
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'KNIME'],
  },
  {
    title: 'Zero Waste Market',
    role: 'Frontend Developer',
    period: 'Mar 2025 — Jun 2025',
    desc: 'Sustainability-focused e-commerce platform supporting buying, selling, donating, and bartering of items. Built with MERN stack, with a focus on API integration and UI consistency.',
    images: [
      '/zerowaste.png',
      '/zerowaste2.png',
      '/zerowaste3.png'
    ],
    tech: ['React.js', 'MongoDB', 'Express.js', 'Node.js'],
  }
];

// --- Komponen Lightbox (Popup Gambar Besar) ---
function ImageLightbox({ images, initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showAnim, setShowAnim] = useState(false);

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  
  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    // Memberikan sedikit delay agar transisi CSS bisa terbaca oleh browser
    const timer = setTimeout(() => setShowAnim(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % images.length);
      if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [images.length, onClose]);

  return createPortal(
    <div 
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-[#0F172A]/90 backdrop-blur-md p-2 sm:p-6 transition-opacity duration-300 ${showAnim ? 'opacity-100' : 'opacity-0'}`}
      onClick={onClose}
    >
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white p-3 bg-black/40 hover:bg-black/70 rounded-full transition-colors z-50 shadow-lg"
      >
        <FiX size={28} />
      </button>

      {/* Prev Button */}
      {images.length > 1 && (
        <button 
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 text-white p-3 sm:p-4 rounded-full bg-black/40 hover:bg-black/70 transition-colors z-50 shadow-lg"
        >
          <FiChevronLeft size={36} />
        </button>
      )}

      {/* Image Container - Diubah ukurannya jadi 3/4 layar (75vw / 75vh) ditambah animasi zoom-in */}
      <div 
        className={`w-[75vw] h-[75vh] flex items-center justify-center transition-transform duration-500 ease-out ${showAnim ? 'scale-100' : 'scale-90'}`}
      >
        <img 
          src={images[currentIndex]} 
          alt="Enlarged project" 
          className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
          onClick={(e) => e.stopPropagation()} 
        />
      </div>

      {/* Next Button */}
      {images.length > 1 && (
        <button 
          onClick={handleNext}
          className="absolute right-2 sm:right-6 text-white p-3 sm:p-4 rounded-full bg-black/40 hover:bg-black/70 transition-colors z-50 shadow-lg"
        >
          <FiChevronRight size={36} />
        </button>
      )}
      
      {/* Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm tracking-widest font-bold bg-black/60 px-5 py-2 rounded-full shadow-lg">
        {currentIndex + 1} / {images.length}
      </div>
    </div>,
    document.body
  );
}

// --- Komponen Carousel Utama ---
function ImageCarousel({ images, title, onImageClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <div 
      className="relative w-full h-[220px] sm:h-[280px] shrink-0 overflow-hidden rounded-xl bg-[#0F172A]/5 group/carousel cursor-pointer shadow-md ring-1 ring-[#0F172A]/5"
      onClick={() => onImageClick(currentIndex)}
    >
      {images.map((img, i) => (
        <img 
          key={i}
          src={img} 
          alt={`${title} - ${i + 1}`} 
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            i === currentIndex ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105'
          }`}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0F172A]/50 to-transparent z-10 pointer-events-none opacity-90" />
      
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, i) => (
            <button 
              key={i} 
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(i);
              }}
              className={`block rounded-full transition-all ${
                i === currentIndex ? 'w-2.5 h-2 bg-white shadow-sm' : 'w-2 h-2 bg-white/40 hover:bg-white/80'
              }`} 
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}

      <div className="absolute inset-0 bg-[#0F172A]/0 group-hover/carousel:bg-[#0F172A]/10 transition-colors z-20 pointer-events-none flex items-center justify-center">
        <span className="opacity-0 group-hover/carousel:opacity-100 text-white text-xs font-semibold tracking-wider bg-[#0F172A]/80 px-4 py-2 rounded-full transition-all duration-300 backdrop-blur-sm shadow-lg transform scale-95 group-hover/carousel:scale-100">
          VIEW GALLERY
        </span>
      </div>
    </div>
  );
}

// --- Komponen Utama Projects ---
export default function Projects() {
  const [lightboxData, setLightboxData] = useState(null);

  return (
    <section id="projects">
      <p className="section-label mb-8">Featured Projects</p>

      <div className="space-y-16">
        {projectsData.map((proj, idx) => (
          <div key={idx} className="flex flex-col gap-5 group">
            
            {/* Image Carousel (Top Side - Large) */}
            <ImageCarousel 
              images={proj.images} 
              title={proj.title} 
              onImageClick={(index) => setLightboxData({ images: proj.images, index })}
            />

            {/* Content (Bottom Side) */}
            <div className="flex flex-col justify-center w-full px-1">
              <div className="mb-2">
                <h3 className="text-[1.2rem] font-bold text-[#0F172A] leading-snug group-hover:text-[#0284C7] transition-colors mb-1">{proj.title}</h3>
                <div className="flex items-center gap-3">
                  <p className="text-[0.85rem] text-[#0F172A] font-bold uppercase tracking-wide">{proj.role}</p>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F172A]/20"></span>
                  <p className="text-[0.8rem] text-[#0F172A]/50 font-medium">{proj.period}</p>
                </div>
              </div>
              
              <p className="text-[0.9rem] text-[#0F172A]/70 leading-relaxed mb-5">{proj.desc}</p>
              
              <div className="flex flex-wrap gap-2">
                {proj.tech.map((t, i) => (
                  <span key={i} className="inline-flex items-center px-3 py-1 rounded-md bg-[#0F172A]/5 text-[0.7rem] font-bold tracking-widest text-[#0F172A]/60 uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Lightbox Popup */}
      {lightboxData && (
        <ImageLightbox 
          images={lightboxData.images} 
          initialIndex={lightboxData.index} 
          onClose={() => setLightboxData(null)}
        />
      )}
    </section>
  );
}
