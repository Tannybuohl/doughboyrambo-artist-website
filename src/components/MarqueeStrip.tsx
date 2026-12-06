import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MarqueeStripProps {
  items: string[];
  className?: string;
}

export const MarqueeStrip: React.FC<MarqueeStripProps> = ({ items, className = '' }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
      });
    }, track);

    return () => {
      ctx.revert();
      tweenRef.current = null;
    };
  }, []);

  const handleMouseEnter = () => {
    tweenRef.current?.timeScale(0.35);
  };

  const handleMouseLeave = () => {
    tweenRef.current?.timeScale(1);
  };

  const renderSegment = (prefix: string) =>
    items.map((item, idx) => (
      <span key={`${prefix}-${idx}`} className="inline-flex items-center gap-6 pr-6">
        <span className="font-display text-xs sm:text-sm font-semibold tracking-wider text-white/90 whitespace-nowrap">
          {item}
        </span>
        <span className="text-[#FB4D9A] text-sm" aria-hidden="true">
          ·
        </span>
      </span>
    ));

  return (
    <div
      className={`w-full overflow-hidden border-y border-[#A078FF]/20 bg-[#13101C] py-3.5 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="flex w-max select-none">
        <div className="flex items-center">{renderSegment('a')}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderSegment('b')}
        </div>
      </div>
    </div>
  );
};
