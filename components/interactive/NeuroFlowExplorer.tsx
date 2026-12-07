'use client';

import { useState } from 'react';
import {
  NEUROFLOW_COHORT,
  NEUROFLOW_POLICY_DETAILS,
  NEUROFLOW_SURVIVAL_MODELS,
  NEUROFLOW_LONGITUDINAL_BENCHMARKS,
  LITERATURE_BASELINE_GAPS,
} from '@/lib/research-data';
import { Activity, GitBranch, Pill, ShieldCheck, Info, BookOpen } from 'lucide-react';

export default function NeuroFlowExplorer() {
  const [activeTab, setActiveTab] = useState<'counterfactual' | 'survival' | 'literature'>('counterfactual');
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>('p3');

  const activePolicy =
    NEUROFLOW_POLICY_DETAILS.find((p) => p.id === selectedPolicyId) ||
    NEUROFLOW_POLICY_DETAILS[1];

  return (
    <div className="neuroflow-explorer-card">
      {/* Header Strip */}
      <div className="neuroflow-header">
        <div>
          <span className="scientific-tag">
            CONTINUOUS-TIME NEURAL ODE EXTENSION · {NEUROFLOW_COHORT.totalParticipants.toLocaleString()} PARTICIPANTS · {NEUROFLOW_COHORT.totalVisits.toLocaleString()} DECIMAL VISITS
          </span>
          <h3 className="neuroflow-title">NeuroFlow-PD: Irregular Timelines, Survival &amp; Levodopa Trade-Off</h3>
        </div>

        <div className="neuroflow-tabs" role="tablist" aria-label="Select NeuroFlow-PD module">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'counterfactual'}
            className={activeTab === 'counterfactual' ? 'active' : ''}
            onClick={() => setActiveTab('counterfactual')}
          >
            <Pill size={14} /> 5-Yr Levodopa Policies
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'survival'}
            className={activeTab === 'survival' ? 'active' : ''}
            onClick={() => setActiveTab('survival')}
          >
            <Activity size={14} /> Milestone Survival (C=0.815)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'literature'}
            className={activeTab === 'literature' ? 'active' : ''}
            onClick={() => setActiveTab('literature')}
          >
            <BookOpen size={14} /> Base Literature Gaps
          </button>
        </div>
      </div>

      {/* Architecture Spec Pill Strip */}
      <div className="neuroflow-spec-strip">
        <span><strong>Solver:</strong> {NEUROFLOW_COHORT.solver} (γ = {NEUROFLOW_COHORT.lipschitzGamma})</span>
        <span><strong>Latent State:</strong> ℝ^{NEUROFLOW_COHORT.latentDim} + Gated Jump Updater</span>
        <span><strong>Medication Logs:</strong> {NEUROFLOW_COHORT.medicationRecords.toLocaleString()} PPMI LEDD Records</span>
        <span><strong>Test Partition:</strong> N={NEUROFLOW_COHORT.testParticipants} ({NEUROFLOW_COHORT.testVisits} visits)</span>
      </div>

      {/* TAB 1: COUNTERFACTUAL LEVODOPA SIMULATOR */}
      {activeTab === 'counterfactual' && (
        <div className="neuroflow-tab-body">
          <p className="neuroflow-lead">
            Replicating the delayed-start <strong>LEAP clinical trial paradigm</strong> across all {NEUROFLOW_COHORT.testParticipants} held-out test patients.
            Select a 5-year dopaminergic regimen below to quantify the trade-off between delaying Milestone 1 postural instability and triggering Levodopa-induced dyskinesia.
          </p>

          <div className="policy-selector-grid">
            {NEUROFLOW_POLICY_DETAILS.map((pol) => (
              <button
                key={pol.id}
                type="button"
                className={`policy-card-btn ${selectedPolicyId === pol.id ? 'active' : ''}`}
                onClick={() => setSelectedPolicyId(pol.id)}
              >
                <span className="pol-regimen">{pol.regimen}</span>
                <strong className="pol-name">{pol.name}</strong>
                <div className="pol-mini-stats">
                  <span>M1: <b>{pol.m1Risk}%</b></span>
                  <span>Dyskinesia: <b>{pol.m2Dyskinesia}%</b></span>
                </div>
              </button>
            ))}
          </div>

          <div className="policy-detail-panel">
            <div className="policy-metrics-grid">
              <div className="nf-metric-box">
                <span className="nf-label">M1: 5-YR POSTURAL INSTABILITY (H&amp;Y ≥ 3)</span>
                <strong className="nf-val">{activePolicy.m1Risk.toFixed(2)}%</strong>
                <div className="nf-bar-track">
                  <div className="nf-bar-fill postural" style={{ width: `${(activePolicy.m1Risk / 4) * 100}%` }} />
                </div>
                <small>Natural History: 2.63% → Aggressive: 1.78%</small>
              </div>

              <div className="nf-metric-box">
                <span className="nf-label">M2: 5-YR DYSKINESIA HAZARD</span>
                <strong className="nf-val warn">{activePolicy.m2Dyskinesia.toFixed(2)}%</strong>
                <div className="nf-bar-track">
                  <div className="nf-bar-fill dyskinesia" style={{ width: `${(activePolicy.m2Dyskinesia / 26) * 100}%` }} />
                </div>
                <small>Restricted Mean Survival ΔRMST: {activePolicy.rmstDelta}</small>
              </div>

              <div className="nf-metric-box">
                <span className="nf-label">M3: 5-YR COGNITIVE IMPAIRMENT RISK</span>
                <strong className="nf-val">{activePolicy.m3Cognitive.toFixed(2)}%</strong>
                <div className="nf-bar-track">
                  <div className="nf-bar-fill cognitive" style={{ width: `${(activePolicy.m3Cognitive / 6) * 100}%` }} />
                </div>
                <small>Multi-task competing risk hazard head</small>
              </div>
            </div>

            <div className="policy-clinical-callout">
              <GitBranch size={15} />
              <div>
                <strong>{activePolicy.name} ({activePolicy.regimen}):</strong> {activePolicy.clinicalTakeaway}
              </div>
            </div>

            <div className="nf-caveat-note">
              <Info size={13} />
              <span>
                <strong>Methodological Limitation (Report Section 7.3):</strong> Counterfactual simulation reflects observational PPMI treatment patterns where residual confounding by indication can elevate unconditioned drift, and uniform Relief(u) masking applies across subgroups.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMPETING MILESTONE SURVIVAL & LONGITUDINAL METRICS */}
      {activeTab === 'survival' && (
        <div className="neuroflow-tab-body">
          <p className="neuroflow-lead">
            Evaluated on exact continuous decimal timestamps without binning onto fixed visit grids.
            On Milestone 1 (postural instability, H&amp;Y ≥ 3), NeuroFlow-PD attains <strong>Harrell&apos;s C-Index = 0.8150</strong>—surpassing Cox-PH (0.6707) and DeepSurv (0.6393) by +13.9 to +17.6 percentage points.
          </p>

          <div className="nf-tables-split">
            <div className="nf-table-block">
              <span className="nf-table-title">TABLE 6.11 · COMPETING MILESTONE SURVIVAL (HARRELL&apos;S C-INDEX, N=267)</span>
              <div className="nf-scroll-wrap">
                <table className="nf-data-table">
                  <thead>
                    <tr>
                      <th>Survival Architecture</th>
                      <th>M1 (H&amp;Y ≥ 3)</th>
                      <th>M2 (Dyskinesia)</th>
                      <th>M3 (Cognitive)</th>
                      <th>Mean C</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NEUROFLOW_SURVIVAL_MODELS.map((row) => (
                      <tr key={row.name} className={row.highlight ? 'nf-row-highlight' : ''}>
                        <td><strong>{row.name}</strong></td>
                        <td className="c-strong">{row.m1}</td>
                        <td>{row.m2}</td>
                        <td>{row.m3}</td>
                        <td>{row.meanC}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="nf-table-block">
              <span className="nf-table-title">TABLE 6.10 · IRREGULAR LONGITUDINAL STAGING &amp; SEVERITY (947 VISITS)</span>
              <div className="nf-scroll-wrap">
                <table className="nf-data-table">
                  <thead>
                    <tr>
                      <th>Model Architecture</th>
                      <th>UPDRS-III R²</th>
                      <th>RMSE</th>
                      <th>H&amp;Y R²</th>
                      <th>H&amp;Y RMSE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NEUROFLOW_LONGITUDINAL_BENCHMARKS.map((row, idx) => (
                      <tr key={row.model} className={idx === 0 ? 'nf-row-highlight' : ''}>
                        <td><strong>{row.model}</strong></td>
                        <td>{row.updrsR2}</td>
                        <td>{row.updrsRmse}</td>
                        <td className="c-strong">{row.hyR2}</td>
                        <td>{row.hyRmse}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LITERATURE COMPARISON & GAPS */}
      {activeTab === 'literature' && (
        <div className="neuroflow-tab-body">
          <p className="neuroflow-lead">
            Comparison against our primary Scientific Reports base benchmarks (<strong>Sar et al., 2025</strong> and <strong>Dentamaro et al., 2024</strong>) demonstrating the five clinical and methodological gaps addressed in this thesis.
          </p>

          <div className="nf-scroll-wrap">
            <table className="nf-data-table lit-table">
              <thead>
                <tr>
                  <th>Framework / Reference</th>
                  <th>Diagnostic Scope</th>
                  <th>Missing Neuroimaging</th>
                  <th>Anti-Leakage &amp; Validation</th>
                  <th>Longitudinal &amp; Survival</th>
                </tr>
              </thead>
              <tbody>
                {LITERATURE_BASELINE_GAPS.map((item, idx) => (
                  <tr key={item.study} className={idx === 2 ? 'nf-row-highlight' : ''}>
                    <td><strong>{item.study}</strong></td>
                    <td>{item.scope}</td>
                    <td>{item.missingSpectHandling}</td>
                    <td>{item.antiLeakage}</td>
                    <td>{item.longitudinalSurvival}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="policy-clinical-callout">
            <ShieldCheck size={15} />
            <div>
              <strong>Clinician Usability Validation (UAT, Section 6.9):</strong> Evaluated across 20 simulated scenarios with 3 movement disorder neurologists and 2 clinical research scientists, achieving <strong>&gt;95% unassisted task completion</strong> with sub-second response times and HL7/FHIR ClinicalImpression export.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
