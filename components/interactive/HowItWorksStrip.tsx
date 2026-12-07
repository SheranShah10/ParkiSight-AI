'use client';

import Link from 'next/link';
import { ClipboardList, ScanLine, Cpu, FileCheck2, ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguageMode } from '@/components/theme/LanguageModeContext';

const STEPS = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Enter Daily Symptoms',
    plainDesc: 'Answer simple questions about sleep, movement, and daily tasks—or draw a spiral right on screen.',
    researchDesc: 'Input non-motor clinimetric scales (UPDRS I/II, MoCA, ADL, SCOPA-AUT) & Archimedes spiral kinematics.',
  },
  {
    num: '02',
    icon: ScanLine,
    title: 'Add Brain Scan (Optional)',
    plainDesc: 'Have a DaTSCAN image? Upload it here. No brain scan? Skip it—most real clinic checkups do not have one.',
    researchDesc: 'Optionally supply 3D ¹²³I-DaTSCAN SPECT (128³); missing scans (80.9% of PPMI visits) trigger Prior Token M.',
  },
  {
    num: '03',
    icon: Cpu,
    title: 'Smart AI Balances Evidence',
    plainDesc: 'Our AI never guesses or invents fake brain scans. It automatically adjusts how much weight to give each source.',
    researchDesc: 'AMGU dynamically routes cross-attention between 328 TabResNet features and 448 striatal visual tokens.',
  },
  {
    num: '04',
    icon: FileCheck2,
    title: 'Clear Stage & Doctor Report',
    plainDesc: 'See easy-to-read movement scores, 5-year medication trade-offs, and a ready-to-print doctor summary.',
    researchDesc: 'Outputs 4-class H&Y staging, NP3TOT severity, Grad-CAM/SHAP, NeuroFlow-PD risks & HL7 FHIR export.',
  },
];

export default function HowItWorksStrip() {
  const { isPlain, toggleMode } = useLanguageMode();

  return (
    <section className="how-it-works-band" aria-label="How ParkiSight-AI Works in Four Simple Steps">
      <div className="editorial-container">
        <div className="how-band-header">
          <div>
            <span className="scientific-tag">START HERE · PLAIN-ENGLISH OVERVIEW</span>
            <h2 className="how-band-title">
              How ParkiSight-AI works in <span className="serif-highlight">four steps.</span>
            </h2>
          </div>

          <div className="how-band-actions">
            <button
              type="button"
              className={`how-mode-btn ${isPlain ? 'is-plain' : ''}`}
              onClick={toggleMode}
            >
              <Sparkles size={14} />
              <span>{isPlain ? 'Plain English Active (Switch to Research)' : 'Switch Site to Plain English'}</span>
            </button>
            <Link href="/dashboard" className="how-try-btn">
              <span>Try Interactive Demo</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="how-steps-grid">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="how-step-card">
                <div className="how-step-top">
                  <span className="how-step-num">STEP {step.num}</span>
                  <span className="how-step-icon">
                    <Icon size={16} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{isPlain ? step.plainDesc : step.researchDesc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
