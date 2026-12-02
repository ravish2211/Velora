'use client';

import { useEffect, type ReactNode } from 'react';

export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    void Promise.all([
      import('lenis'),
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([lenisMod, gsapMod, stMod]) => {
      if (cancelled || mediaQuery.matches) return;

      const Lenis = lenisMod.default;
      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      const onLenisScroll = () => {
        ScrollTrigger.update();
      };
      lenis.on('scroll', onLenisScroll);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
        if (event.matches) {
          gsap.ticker.remove(onTick);
          lenis.off('scroll', onLenisScroll);
          lenis.destroy();
        }
      };
      mediaQuery.addEventListener('change', onMotionPreferenceChange);

      cleanupFn = () => {
        mediaQuery.removeEventListener('change', onMotionPreferenceChange);
        gsap.ticker.remove(onTick);
        lenis.off('scroll', onLenisScroll);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, []);

  return <>{children}</>;
}
