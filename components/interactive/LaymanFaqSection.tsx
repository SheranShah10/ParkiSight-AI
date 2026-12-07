'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

const FAQS = [
  {
    q: 'Can this website diagnose Parkinson’s disease on its own?',
    a: 'No. ParkiSight-AI is an experimental research decision-support aid built to help movement disorder specialists organize clinical scores, biofluid tests, and scans. It is not FDA or CE-IVD approved for autonomous diagnosis, and any symptoms should always be evaluated in person by a neurologist.',
  },
  {
    q: 'What if a clinic or patient does not have a DaTSCAN brain scan?',
    a: 'That is the exact problem our project solves. Over 80.9% of real longitudinal follow-up visits in the PPMI study happen without brain imaging because SPECT scans are costly and use radioactive tracers. Instead of failing or fabricating fake brain images, ParkiSight-AI switches automatically to clinical-led routing via a learnable Prior Token (M), retaining 69.80% balanced staging accuracy even at 100% missing scans.',
  },
  {
    q: 'What do Hoehn & Yahr Stages 0, 1, 2, and 3 mean in everyday terms?',
    a: 'Stage 0 means no manifest Parkinson’s motor signs (healthy controls or early prodromal risk). Stage 1 means mild symptoms appearing on only one side of the body. Stage 2 means symptoms involve both sides of the body, while balance remains stable. Stage 3 means balance/postural reflexes begin to be affected, increasing fall risk (which doctors always double-check using an in-person pull test).',
  },
  {
    q: 'Why do many papers claim 95% accuracy while yours reports 71.11%?',
    a: 'Many papers randomly split individual checkup visits between training and testing, meaning the same patient appears in both sets and the model memorizes patient identity—or they leave the physical exam sub-scores inside the input features when predicting the total physical score. We enforce strict patient-level isolation (GroupShuffleSplit by PATNO), remove all 33 physical motor exam items from inputs, and validate zero-shot on an external cohort (PDBP). Honest science yields 71.11% balanced accuracy.',
  },
  {
    q: 'What does the NeuroFlow-PD Levodopa medication simulator show?',
    a: 'Doctors face a real timing dilemma with Levodopa medication: starting aggressive doses early protects against severe stiffness/postural instability (dropping 5-year Stage 3 risk from 2.63% to 1.78%), but increases the 5-year risk of involuntary jerky movements called dyskinesia (rising from 12.46% to 22.73%). NeuroFlow-PD models these continuous-time trade-offs across 4,757 irregular patient visits to help researchers study delayed-start treatment timing.',
  },
];

export default function LaymanFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="scene-editorial light-editorial faq-section" id="faq">
      <div className="editorial-container">
        <div className="section-chapter-tag">
          <span>PLAIN-ENGLISH FAQ</span>
          <span className="tag-line" />
          <span>COMMON QUESTIONS ANSWERED</span>
        </div>

        <div className="editorial-split-header">
          <h2 className="editorial-heading">
            Clear answers, <span className="serif-highlight">without the jargon.</span>
          </h2>
          <p className="editorial-copy">
            Whether you are a patient, caregiver, student, or external reviewer, here is a plain-language guide to what ParkiSight-AI does, how it protects clinical honesty, and what its limits are.
          </p>
        </div>

        <div className="faq-accordion-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={`faq-item-card ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                </button>
                {isOpen && <div className="faq-answer-body">{item.a}</div>}
              </div>
            );
          })}
        </div>

        <div className="faq-safety-footer">
          <ShieldCheck size={15} />
          <span>
            <strong>Clinical Safety Commitment:</strong> Never rely on automated scores alone for medication changes or diagnosis. Always consult a certified movement disorders neurologist.
          </span>
        </div>
      </div>
    </section>
  );
}
