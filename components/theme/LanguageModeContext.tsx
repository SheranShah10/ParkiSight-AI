'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type AudienceMode = 'plain' | 'research';

interface LanguageModeContextValue {
  mode: AudienceMode;
  isPlain: boolean;
  setMode: (mode: AudienceMode) => void;
  toggleMode: () => void;
}

const LanguageModeContext = createContext<LanguageModeContextValue>({
  mode: 'research',
  isPlain: false,
  setMode: () => {},
  toggleMode: () => {},
});

export function LanguageModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<AudienceMode>('research');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('parkisight-audience-mode');
      if (saved === 'plain' || saved === 'research') {
        setModeState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setMode = (next: AudienceMode) => {
    setModeState(next);
    try {
      localStorage.setItem('parkisight-audience-mode', next);
      document.documentElement.setAttribute('data-audience', next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleMode = () => {
    setMode(mode === 'research' ? 'plain' : 'research');
  };

  return (
    <LanguageModeContext.Provider
      value={{
        mode,
        isPlain: mode === 'plain',
        setMode,
        toggleMode,
      }}
    >
      {children}
    </LanguageModeContext.Provider>
  );
}

export function useLanguageMode() {
  return useContext(LanguageModeContext);
}
