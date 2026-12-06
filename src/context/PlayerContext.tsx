import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface VisibilityEntry {
  ratio: number;
  centerDistance: number;
}

interface PlayerContextValue {
  hasInteracted: boolean;
  activePlayerId: string | null;
  reportVisibility: (id: string, ratio: number, centerDistance: number) => void;
  unregisterPlayer: (id: string) => void;
  requestActivate: (id: string) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null);
  const visibilityRef = useRef<Map<string, VisibilityEntry>>(new Map());
  const activeRef = useRef<string | null>(null);
  const interactedRef = useRef(false);
  const { pathname } = useLocation();

  activeRef.current = activePlayerId;
  interactedRef.current = hasInteracted;

  const evaluateBestPlayer = useCallback(() => {
    if (!interactedRef.current) return;

    const entries = Array.from(visibilityRef.current.entries()).filter(
      ([, entry]) => entry.ratio >= 0.45
    );

    if (entries.length === 0) {
      // Stop active player if it scrolled far out of view
      if (activeRef.current) {
        const currentEntry = visibilityRef.current.get(activeRef.current);
        if (!currentEntry || currentEntry.ratio < 0.2) {
          setActivePlayerId(null);
        }
      }
      return;
    }

    // Sort by highest visibility ratio, then closest to viewport center
    entries.sort((a, b) => {
      const ratioDiff = b[1].ratio - a[1].ratio;
      if (Math.abs(ratioDiff) > 0.12) return ratioDiff;
      return a[1].centerDistance - b[1].centerDistance;
    });

    const [bestId, bestEntry] = entries[0];

    // Keep current active player stable if still strongly visible and best isn't clearly centered ahead of it
    if (activeRef.current && activeRef.current !== bestId) {
      const currentEntry = visibilityRef.current.get(activeRef.current);
      if (
        currentEntry &&
        currentEntry.ratio >= 0.6 &&
        bestEntry.centerDistance > currentEntry.centerDistance - 40
      ) {
        return;
      }
    }

    if (activeRef.current !== bestId) {
      setActivePlayerId(bestId);
    }
  }, []);

  useEffect(() => {
    const onFirstPointerDown = () => {
      if (!interactedRef.current) {
        interactedRef.current = true;
        setHasInteracted(true);
        // Activate whichever player is currently in view
        requestAnimationFrame(() => {
          evaluateBestPlayer();
        });
      }
    };

    window.addEventListener('pointerdown', onFirstPointerDown, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener('pointerdown', onFirstPointerDown, {
        capture: true,
      });
    };
  }, [evaluateBestPlayer]);

  // Reset active player on route change so the new page starts clean
  useEffect(() => {
    visibilityRef.current.clear();
    setActivePlayerId(null);
  }, [pathname]);

  const reportVisibility = useCallback(
    (id: string, ratio: number, centerDistance: number) => {
      if (ratio <= 0.05) {
        visibilityRef.current.delete(id);
      } else {
        visibilityRef.current.set(id, { ratio, centerDistance });
      }
      evaluateBestPlayer();
    },
    [evaluateBestPlayer]
  );

  const unregisterPlayer = useCallback(
    (id: string) => {
      visibilityRef.current.delete(id);
      if (activeRef.current === id) {
        setActivePlayerId(null);
      }
    },
    []
  );

  const requestActivate = useCallback((id: string) => {
    if (!interactedRef.current) {
      interactedRef.current = true;
      setHasInteracted(true);
    }
    setActivePlayerId(id);
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        hasInteracted,
        activePlayerId,
        reportVisibility,
        unregisterPlayer,
        requestActivate,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export function usePlayerContext(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error('usePlayerContext must be used inside PlayerProvider');
  }
  return ctx;
}
