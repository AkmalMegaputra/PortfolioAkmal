import { useEffect, useRef, useState } from 'react';

export default function FadeInSection({ children }) {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const currentRef = domRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If the element is visible, trigger the animation
          if (entry.isIntersecting) {
            setVisible(true);
            // Once visible, we don't need to observe it anymore (so it stays visible)
            observer.unobserve(currentRef);
          }
        });
      },
      { 
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before the bottom
        threshold: 0.1 
      }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-[1200ms] ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {children}
    </div>
  );
}
