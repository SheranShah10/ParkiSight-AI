'use client';

import { useState, useRef, useEffect } from 'react';
import { HelpCircle } from 'lucide-react';

type GlossaryTermProps = {
  term: string;
  plainDefinition: string;
};

export default function GlossaryTerm({ term, plainDefinition }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <span ref={wrapRef} className="glossary-term-wrap">
      <button
        type="button"
        className={`glossary-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        title={`What does ${term} mean?`}
      >
        <span>{term}</span>
        <HelpCircle size={12} />
      </button>
      {open && (
        <span className="glossary-popover" role="tooltip">
          <strong>In Plain English:</strong> {plainDefinition}
        </span>
      )}
    </span>
  );
}
