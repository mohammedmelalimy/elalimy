'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function PortfolioReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = root.querySelectorAll<HTMLElement>('[data-portfolio-reveal]');
      targets.forEach((target) => {
        // Above-fold content stays readable while entering; no essential content is hidden without JS.
        gsap.from(target, {
          y: 22, opacity: 0.35, duration: 0.72, ease: 'power3.out',
          scrollTrigger: { trigger: target, start: 'top 94%', once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
