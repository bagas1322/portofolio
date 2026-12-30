import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';

export function useLenis(active = true) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!active || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function onFrame(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(onFrame);
    }

    rafId = window.requestAnimationFrame(onFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [active]);

  const scrollTo = useCallback((target, options = {}) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration: 1.05,
        ...options,
      });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: options.immediate ? 'instant' : 'smooth' });
      return;
    }

    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (element) {
      element.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
    document.body.style.overflow = 'hidden';
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
    document.body.style.overflow = '';
  }, []);

  return { lenisRef, scrollTo, stop, start };
}
