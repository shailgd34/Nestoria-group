'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface PreloaderContextValue {
  isHeroReady: boolean;
  shouldAnimateHeroEntrance: boolean;
  markHeroReady: (animateEntrance: boolean) => void;
}

const PreloaderContext = createContext<PreloaderContextValue>({
  isHeroReady: true,
  shouldAnimateHeroEntrance: false,
  markHeroReady: () => {},
});

export function usePreloader(): PreloaderContextValue {
  return useContext(PreloaderContext);
}

interface PreloaderProviderProps {
  children: ReactNode;
}

/**
 * Coordinates preloader exit completion with hero text entrance animations.
 */
export function PreloaderProvider({ children }: PreloaderProviderProps) {
  const [isHeroReady, setIsHeroReady] = useState(false);
  const [shouldAnimateHeroEntrance, setShouldAnimateHeroEntrance] = useState(false);

  const markHeroReady = useCallback((animateEntrance: boolean) => {
    setShouldAnimateHeroEntrance(animateEntrance);
    setIsHeroReady(true);
  }, []);

  const value = useMemo(
    () => ({
      isHeroReady,
      shouldAnimateHeroEntrance,
      markHeroReady,
    }),
    [isHeroReady, shouldAnimateHeroEntrance, markHeroReady]
  );

  return (
    <PreloaderContext.Provider value={value}>
      {children}
    </PreloaderContext.Provider>
  );
}
