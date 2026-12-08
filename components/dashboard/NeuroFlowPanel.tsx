'use client';

import { useState } from 'react';
import { Activity, AlertTriangle, Brain, Info, Pill, ShieldCheck, TrendingUp } from 'lucide-react';
import { NEUROFLOW_COUNTERFACTUAL_POLICIES, NEUROFLOW_SURVIVAL_MODELS } from '@/lib/research-data';

type PolicyKey = 0 | 1 | 2 | 3;

const POLICY_DETAILS: Record<
  PolicyKey,
  {
    shortName: string;
    leddSchedule: string;
    reliefStrength: number; // visual symptomatic masking offset
    latentPath: string;
    observedPath: string;
    summary: string;
    patientTakeaway: string;
  }
> = {
  0: {
    shortName: 'P1 · Natural History',
    leddSchedule: '0 mg/day (Unmedicated Reference)',
    reliefStrength: 0,
    latentPath: 'M 20 135 C 140 120, 280 95, 420 68 C 500 54, 560 44, 600 36',
    observedPath: 'M 20 135 C 140 120, 280 95, 420 68 C 500 54, 560 44, 600 36',
    summary:
      'Baseline unmedicated disease trajectory. Observed motor severity equals latent biological progression with zero acute Levodopa symptomatic relief.',
    patientTakeaway:
      'Without Levodopa, involuntary movement (dyskinesia) risk stays lowest (12.46% over 5 years), while everyday movement symptoms remain unmasked.',
  },
  1: {
    shortName: 'P3 · Delayed-Start',
    leddSchedule: '400 mg/day initiated at Year 2.5',
    reliefStrength: 18,
    latentPath: 'M 20 135 C 140 120, 280 95, 420 68 C 500 54, 560 44, 600 36',
    observedPath: 'M 20 135 C 140 120, 250 100, 310 92 C 380 104, 480 86, 600 66',
    summary:
      'Balances motor relief with low cumulative dyskinesia burden: 5-year dyskinesia risk increases modestly from 12.46% to 15.30% (ΔRMST −0.029 yr) while postural risk falls to 2.48%.',
    patientTakeaway:
      'Starting Levodopa later keeps 5-year dyskinesia risk close to baseline (15.30%) while stepping in to support mobility when symptoms grow.',
  },
  2: {
    shortName: 'P2 · Early-Start',
    leddSchedule: '400 mg/day initiated at Year 1.0',
    reliefStrength: 28,
    latentPath: 'M 20 135 C 140 120, 280 95, 420 68 C 500 54, 560 44, 600 36',
    observedPath: 'M 20 135 C 100 126, 140 124, 210 116 C 340 102, 480 86, 600 72',
    summary:
      'Earlier dopaminergic symptomatic suppression reduces 5-year postural instability risk to 2.18% and cognitive risk to 3.83%, at the trade-off of 19.93% 5-year dyskinesia risk.',
    patientTakeaway:
      'Starting medication at Year 1 gives stronger day-to-day symptom relief earlier, with a moderate rise in 5-year dyskinesia risk (19.93%).',
  },
  3: {
    shortName: 'P4 · Aggressive Escalation',
    leddSchedule: '600 mg/day initiated at Day 0',
    reliefStrength: 38,
    latentPath: 'M 20 135 C 140 120, 280 95, 420 68 C 500 54, 560 44, 600 36',
    observedPath: 'M 20 144 C 140 134, 280 118, 420 100 C 500 90, 560 82, 600 78',
    summary:
      'Strongest acute symptomatic relief and lowest 5-year postural instability risk (1.78%), but nearly doubles 5-year dyskinesia hazard to 22.73% (ΔRMST −0.237 yr).',
    patientTakeaway:
      'High-dose early therapy gives maximum immediate symptom relief, but carries the highest 5-year dyskinesia trade-off (22.73%). Always discuss dosing with your neurologist.',
  },
};

export default function NeuroFlowPanel({
  patientFriendly = false,
  userLeddMg,
}: {
  patientFriendly?: boolean;
  userLeddMg?: number;
}) {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyKey>(1);
  const policyData = NEUROFLOW_COUNTERFACTUAL_POLICIES[selectedPolicy];
  const detail = POLICY_DETAILS[selectedPolicy];

  return (
    <div className="ws-subview">
      <div className="subview-header">
        <div>
          <span className="scientific-tag">
            PAPER 2 · NEUROFLOW-PD CONTINUOUS NEURAL ODE
          </span>
          <h3>
            {patientFriendly
              ? 'Medication Relief & 5-Year Care Outlook (NeuroFlow-PD)'
              : 'Continuous-Time Neural ODE, Competing Milestone Survival & Counterfactual Policy Simulator'}
          </h3>
          <p>
            {patientFriendly
              ? 'Explore how NeuroFlow-PD separates everyday medication relief from long-term progression and compares 5-year mobility vs. side-effect trade-offs.'
              : 'Lipschitz-bounded Neural ODE (RK4 integrator) with discrete jump updaters and causal Levodopa disentanglement trained on 1,332 PPMI participants (4,757 exact decimal-year visits, 9,937 medication logs).'}
          </p>
        </div>
      </div>

      {/* Headline KPI Strip */}
      <div className="research-summary-tiles">
        <div className="summary-tile">
          <span className="tile-label">M1 POSTURAL SURVIVAL</span>
          <strong className="tile-val">0.8150</strong>
          <small>C-Index (H&amp;Y ≥ 3) vs. 0.6707 Cox-PH</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">CONTINUOUS H&amp;Y R²</span>
          <strong className="tile-val">0.6354</strong>
          <small>RMSE 0.5157 · Zero Carry-Forward</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">MEAN MILESTONE C-INDEX</span>
          <strong className="tile-val">0.7342</strong>
          <small>M2 Dysk. 0.6439 · M3 Cog. 0.7437</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">
            {userLeddMg !== undefined ? 'YOUR LOGGED DAILY LEDD' : 'UPDRS-III TRAJECTORY'}
          </span>
          <strong className="tile-val">
            {userLeddMg !== undefined ? `${userLeddMg} mg` : '0.4290'}
          </strong>
          <small>
            {userLeddMg !== undefined
              ? 'Compared against PPMI 4-policy regimens'
              : 'Continuous R² (RMSE 11.41, MAE 8.14)'}
          </small>
        </div>
      </div>

      {/* Interactive Counterfactual Dosing Policy Simulator */}
      <section className="ws-panel full-width" style={{ marginTop: '16px' }}>
        <div className="panel-header">
          <div>
            <span className="panel-tag">IN-SILICO COUNTERFACTUAL TRIAL (4 POLICIES)</span>
            <h3 className="panel-title">
              Causal Symptomatic Masking vs. 5-Year Dyskinesia Trade-Off
            </h3>
          </div>
          <span className="panel-chip">
            <Pill size={13} style={{ display: 'inline', marginRight: 4 }} />
            {detail.leddSchedule}
          </span>
        </div>

        {/* Policy Selector Buttons */}
        <div className="benchmark-tabs-row" role="tablist" style={{ marginBottom: '16px' }}>
          {([0, 1, 2, 3] as PolicyKey[]).map((idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={selectedPolicy === idx}
              className={`bm-tab-btn ${selectedPolicy === idx ? 'active' : ''}`}
              onClick={() => setSelectedPolicy(idx)}
            >
              {POLICY_DETAILS[idx].shortName}
            </button>
          ))}
        </div>

        {/* Selected Policy Metrics + SVG Causal Disentanglement Curve */}
        <div className="xai-dual-columns">
          <div>
            <span className="shap-col-title">
              CAUSAL DECOMPOSITION: y_obs(t) = y_latent(t) − Relief(u(t)) · 𝟙(ON)
            </span>
            <div className="patient-chart-card" style={{ marginTop: '8px', padding: '16px' }}>
              <svg
                viewBox="0 0 620 170"
                style={{ width: '100%', height: '165px', display: 'block' }}
                role="img"
                aria-label="NeuroFlow-PD latent biological severity versus observed medicated severity"
              >
                {/* Horizontal grid */}
                {[40, 80, 120, 150].map((y) => (
                  <line
                    key={y}
                    x1="20"
                    y1={y}
                    x2="600"
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity="0.1"
                    strokeDasharray="4 4"
                  />
                ))}
                {/* Latent biological progression */}
                <path
                  d={detail.latentPath}
                  fill="none"
                  stroke="#D85C42"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
                {/* Observed medicated trajectory */}
                <path
                  d={detail.observedPath}
                  fill="none"
                  stroke="#2C6E63"
                  strokeWidth="3.2"
                />
                {/* Legend labels */}
                <text x="26" y="22" fontSize="11" fill="#D85C42" fontWeight="600">
                  --- Latent Biological Burden y_latent(t)
                </text>
                <text x="285" y="22" fontSize="11" fill="#2C6E63" fontWeight="600">
                  ─── Observed Medicated Score y_obs(t)
                </text>
              </svg>
              <div className="chart-timeline-labels">
                <span>Year 0</span>
                <span>Year 1</span>
                <span>Year 2.5</span>
                <span>Year 4</span>
                <span>Year 5</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, marginTop: '10px', lineHeight: 1.55 }}>
              {patientFriendly ? detail.patientTakeaway : detail.summary}
            </p>
          </div>

          <div>
            <span className="shap-col-title">5-YEAR COMPETING MILESTONE RISK ({detail.shortName})</span>
            <div className="trajectory-horizons-strip" style={{ marginTop: '8px', gridTemplateColumns: '1fr' }}>
              <div className="horizon-box">
                <strong>Milestone 1 · Postural Instability (H&amp;Y ≥ 3)</strong>
                <span>{policyData.m1Risk}</span>
                <small>5-Year Cumulative Risk · C-Index 0.8150</small>
              </div>
              <div className="horizon-box highlight-horizon">
                <strong>Milestone 2 · Dyskinesia (NP4TOT &gt; 0)</strong>
                <span className="positive">{policyData.m2Risk}</span>
                <small>ΔRMST vs. Natural History: {policyData.m2DeltaRmst}</small>
              </div>
              <div className="horizon-box">
                <strong>Milestone 3 · Cognitive Impairment (NP1COG ≥ 2)</strong>
                <span>{policyData.m3Risk}</span>
                <small>5-Year Cumulative Risk · C-Index 0.7437</small>
              </div>
            </div>
          </div>
        </div>

        <div className="trajectory-disclaimer" style={{ marginTop: '14px' }}>
          <AlertTriangle size={14} />
          <span>
            Observational Caveat: Counterfactual simulations are derived from longitudinal PPMI observational records
            (N=1,332; 87 motor items quarantined) and are for clinical research exploration—not autonomous prescription.
          </span>
        </div>
      </section>

      {/* Competing Survival Benchmark Table (Paper 2 Table 2) */}
      {!patientFriendly && (
        <section className="ws-panel full-width" style={{ marginTop: '16px' }}>
          <div className="panel-header">
            <div>
              <span className="panel-tag">PAPER 2 BENCHMARK · TABLE 2</span>
              <h3 className="panel-title">Competing Milestone Survival Discrimination (C-Index)</h3>
            </div>
            <span className="panel-chip">Test N = 267 · 947 Visits</span>
          </div>

          <div className="journal-table" style={{ marginTop: '8px' }}>
            <div className="table-row table-head">
              <span>SURVIVAL ARCHITECTURE</span>
              <span>M1 POSTURAL</span>
              <span>M2 DYSKINESIA</span>
              <span>M3 COGNITIVE / MEAN C</span>
            </div>
            {NEUROFLOW_SURVIVAL_MODELS.map((m) => (
              <div key={m.name} className={`table-row ${m.highlight ? 'row-highlight' : ''}`}>
                <strong>{m.name}</strong>
                <b>{m.m1}</b>
                <b>{m.m2}</b>
                <small>
                  M3: {m.m3} · Mean C: <b>{m.meanC}</b>
                </small>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '16px' }}>
            <span className="shap-col-title">VERIFIED PAPER 2 FIGURE · SYMPTOMATIC MASKING &amp; DYSKINESIA FRONTIER</span>
            <div style={{ marginTop: '10px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(128,128,128,0.2)' }}>
              <img
                src="/images/figures/Figure4_Symptomatic_Masking_Dyskinesia_Tradeoff.png"
                alt="NeuroFlow-PD Symptomatic Masking and 5-Year Dyskinesia Trade-Off Frontier"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>

          <div className="bm-footer-note" style={{ marginTop: '12px' }}>
            <ShieldCheck size={14} />
            <span>
              Continuous decimal timelines t ∈ ℝ⁺ (no fixed visit binning); 87 concurrent motor and outcome items
              strictly quarantined; GroupShuffleSplit by PATNO.
            </span>
          </div>
        </section>
      )}
    </div>
  );
}
