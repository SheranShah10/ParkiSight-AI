'use client';

import { BookOpen, Sparkles } from 'lucide-react';
import { useLanguageMode } from './LanguageModeContext';

export default function LanguageModeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useLanguageMode();

  return (
    <div
      className={`audience-mode-switch ${compact ? 'is-compact' : ''}`}
      role="group"
      aria-label="Switch between Simple Guide and Research terminology"
    >
      <button
        type="button"
        className={`audience-opt ${mode === 'plain' ? 'active' : ''}`}
        onClick={() => setMode('plain')}
        title="Switch headings and explanations into everyday plain English"
      >
        <Sparkles size={12} />
        <span>Simple Guide</span>
      </button>
      <button
        type="button"
        className={`audience-opt ${mode === 'research' ? 'active' : ''}`}
        onClick={() => setMode('research')}
        title="Show full clinical and machine learning terminology"
      >
        <BookOpen size={12} />
        <span>Research</span>
      </button>
    </div>
  );
}
