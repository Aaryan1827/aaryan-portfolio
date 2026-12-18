import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const LenisContext = createContext({
  lenis: null,
  scrollToTarget: () => {},
});

const NAVBAR_OFFSET = -96;

export function LenisProvider({ children }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLenisInstance(null);
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  const scrollToTarget = useCallback(
    (target, options = {}) => {
      const offset = options.offset ?? NAVBAR_OFFSET;

      if (lenisInstance && !prefersReducedMotion) {
        lenisInstance.scrollTo(target, {
          offset,
          duration: 1.1,
          ...options,
        });
        return;
      }

      if (target === 0 || target === 'top') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const element =
        typeof target === 'string'
          ? document.querySelector(target)
          : target;

      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      }
    },
    [lenisInstance, prefersReducedMotion]
  );

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance, scrollToTarget }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
