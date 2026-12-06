import React, { useEffect, useRef } from 'react';
import { usePlayerContext } from '../context/PlayerContext';

interface BandLabPlayerProps {
  playerKey: string;
  embedType: 'track' | 'collection';
  embedId: string;
  title: string;
  className?: string;
}

export const BandLabPlayer: React.FC<BandLabPlayerProps> = ({
  playerKey,
  embedType,
  embedId,
  title,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { hasInteracted, activePlayerId, reportVisibility, unregisterPlayer } =
    usePlayerContext();

  const isPlaying = hasInteracted && activePlayerId === playerKey;

  const baseUrl =
    embedType === 'collection'
      ? `https://www.bandlab.com/embed/collection/?id=${embedId}`
      : `https://www.bandlab.com/embed/?id=${embedId}`;

  const iframeSrc = isPlaying ? `${baseUrl}&autoplay=1` : baseUrl;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const rect = entry.boundingClientRect;
          const viewportCenter = window.innerHeight / 2;
          const elementCenter = rect.top + rect.height / 2;
          const centerDistance = Math.abs(viewportCenter - elementCenter);
          reportVisibility(playerKey, entry.intersectionRatio, centerDistance);
        }
      },
      {
        threshold: [0, 0.2, 0.45, 0.6, 0.8, 1],
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      unregisterPlayer(playerKey);
    };
  }, [playerKey, reportVisibility, unregisterPlayer]);

  const heightClass = embedType === 'collection' ? 'h-[440px]' : 'h-[202px]';

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-xl border transition-colors duration-200 ${
        isPlaying
          ? 'border-[#FB4D9A]/60 bg-[#13101C]'
          : 'border-[#A078FF]/20 bg-[#13101C]'
      } ${className}`}
    >
      <iframe
        src={iframeSrc}
        title={`BandLab player for ${title}`}
        aria-label={`BandLab audio player for ${title}`}
        allow="autoplay"
        className={`block w-full border-0 ${heightClass}`}
      />
    </div>
  );
};
