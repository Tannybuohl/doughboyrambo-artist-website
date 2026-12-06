import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UsePageGsapOptions {
  containerRef: RefObject<HTMLElement | null>;
  parallaxRef?: RefObject<HTMLElement | null>;
  deps?: unknown[];
}

export function usePageGsap({
  containerRef,
  parallaxRef,
  deps = [],
}: UsePageGsapOptions) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero split-text words
      const heroWords = container.querySelectorAll('[data-hero-word]');
      if (heroWords.length > 0) {
        gsap.from(heroWords, {
          yPercent: 105,
          opacity: 0,
          duration: 0.75,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Hero secondary elements
      const heroFades = container.querySelectorAll('[data-hero-fade]');
      if (heroFades.length > 0) {
        gsap.from(heroFades, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          delay: 0.16,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Hero image parallax
      if (parallaxRef?.current) {
        gsap.to(parallaxRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Section scroll reveals
      const reveals = container.querySelectorAll<HTMLElement>('[data-reveal]');
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Staggered card grids
      const grids = container.querySelectorAll<HTMLElement>('[data-stagger-grid]');
      grids.forEach((grid) => {
        const items = grid.querySelectorAll<HTMLElement>('[data-stagger-item]');
        if (items.length === 0) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, container);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
