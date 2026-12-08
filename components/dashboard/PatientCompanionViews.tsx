'use client';

import { useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Download,
  HeartPulse,
  Info,
  Pill,
  Plus,
  Trash2,
} from 'lucide-react';
import SpiralBiomarkerTest from '@/components/interactive/SpiralBiomarkerTest';
import {
  getFirstName,
  type DailyCheckinEntry,
  type MedicationItem,
  type PrepQuestion,
} from '@/lib/user-store';

/* -------------------------------------------------------------------------- */
/* 1. Daily Check-In View (Persistent History + ON/OFF + LEDD + Notes)        */
/* -------------------------------------------------------------------------- */
export function PatientDailyCheckinView({
  userName,
  entries,
  totalLeddMg,
  onAddEntry,
  onNavigate,
}: {
  userName: string;
  entries: DailyCheckinEntry[];
  totalLeddMg: number;
  onAddEntry: (entry: Omit<DailyCheckinEntry, 'id' | 'date' | 'timestamp'>) => void;
  onNavigate: (tab: string) => void;
}) {
  const [movement, setMovement] = useState(7);
  const [tremor, setTremor] = useState(3);
  const [stiffness, setStiffness] = useState(3);
  const [sleep, setSleep] = useState(6);
  const [mood, setMood] = useState(7);
  const [energy, setEnergy] = useState(6);
  const [medState, setMedState] = useState<'ON' | 'OFF' | 'Wearing-Off'>('ON');
  const [leddMg, setLeddMg] = useState(totalLeddMg || 400);
  const [dyskinesiaNoted, setDyskinesiaNoted] = useState(false);
  const [includeInDoctorNote, setIncludeInDoctorNote] = useState(true);
  const [note, setNote] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);

  const avgMovement = entries.length
    ? (entries.reduce((s, e) => s + e.movement, 0) / entries.length).toFixed(1)
    : '—';
  const onRatio = entries.length
    ? Math.round((entries.filter((e) => e.medState === 'ON').length / entries.length) * 100)
    : 0;

  function handleSave(e: FormEvent) {
    e.preventDefault();
    onAddEntry({
      movement,
      tremor,
      stiffness,
      sleep,
      mood,
      energy,
      medState,
      leddMg,
      dyskinesiaNoted,
      includeInDoctorNote,
      note: note.trim() || 'Routine daily check-in logged.',
    });
    setNote('');
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 3000);
  }

  return (
    <div className="ws-subview patient-subview">
      {/* Personalized Greeting Banner */}
      <div className="patient-hero-banner">
        <div>
          <span className="patient-welcome-tag">DAILY CHECK-IN · PERSONALIZED FOR {userName.toUpperCase()}</span>
          <h3>How are you feeling today, {getFirstName(userName)}?</h3>
          <p>
            Log your movement, tremor, sleep, and Levodopa ON/OFF timing in under a minute. Every entry is saved to
            your personal profile and summarized automatically for your next neurologist visit.
          </p>
        </div>
      </div>

      {/* Patient Wellness Summary KPIs */}
      <div className="research-summary-tiles" style={{ marginTop: '14px' }}>
        <div className="summary-tile">
          <span className="tile-label">CHECK-INS LOGGED</span>
          <strong className="tile-val">{entries.length}</strong>
          <small>Saved to {getFirstName(userName)}&apos;s account</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">AVG MOBILITY</span>
          <strong className="tile-val">{avgMovement}/10</strong>
          <small>Movement &amp; balance stability</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">MEDICATION ON RATE</span>
          <strong className="tile-val">{onRatio}%</strong>
          <small>Check-ins in optimal ON state</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">DAILY LEDD LOGGED</span>
          <strong className="tile-val">{totalLeddMg} mg</strong>
          <small>Tracked across 4 drug classes</small>
        </div>
      </div>

      {/* Interactive Daily Check-In Form */}
      <form className="daily-sliders-box" onSubmit={handleSave} style={{ marginTop: '16px' }}>
        <div className="sliders-dual-grid">
          <label className="patient-slider-row">
            <div className="slider-text-row">
              <span>Movement &amp; Balance Stability</span>
              <strong>{movement}/10</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={movement}
              onChange={(e) => setMovement(Number(e.target.value))}
              className="ws-slider"
            />
            <div className="patient-endpoints">
              <span>0 (Challenging)</span>
              <span>10 (Steady)</span>
            </div>
          </label>

          <label className="patient-slider-row">
            <div className="slider-text-row">
              <span>Tremor Intensity</span>
              <strong>{tremor}/10</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={tremor}
              onChange={(e) => setTremor(Number(e.target.value))}
              className="ws-slider"
            />
            <div className="patient-endpoints">
              <span>0 (None)</span>
              <span>10 (Pronounced)</span>
            </div>
          </label>

          <label className="patient-slider-row">
            <div className="slider-text-row">
              <span>Muscle Stiffness / Rigidity</span>
              <strong>{stiffness}/10</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={stiffness}
              onChange={(e) => setStiffness(Number(e.target.value))}
              className="ws-slider"
            />
            <div className="patient-endpoints">
              <span>0 (Relaxed)</span>
              <span>10 (Very Stiff)</span>
            </div>
          </label>

          <label className="patient-slider-row">
            <div className="slider-text-row">
              <span>Sleep Quality &amp; Restfulness</span>
              <strong>{sleep}/10</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={sleep}
              onChange={(e) => setSleep(Number(e.target.value))}
              className="ws-slider"
            />
            <div className="patient-endpoints">
              <span>0 (Restless)</span>
              <span>10 (Restorative)</span>
            </div>
          </label>

          <label className="patient-slider-row">
            <div className="slider-text-row">
              <span>Mood &amp; Mental Clarity</span>
              <strong>{mood}/10</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={mood}
              onChange={(e) => setMood(Number(e.target.value))}
              className="ws-slider"
            />
            <div className="patient-endpoints">
              <span>0 (Low)</span>
              <span>10 (Clear &amp; Positive)</span>
            </div>
          </label>

          <label className="patient-slider-row">
            <div className="slider-text-row">
              <span>Daily Physical Energy</span>
              <strong>{energy}/10</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="ws-slider"
            />
            <div className="patient-endpoints">
              <span>0 (Fatigued)</span>
              <span>10 (Energetic)</span>
            </div>
          </label>
        </div>

        {/* Medication ON/OFF State & LEDD Row */}
        <div className="biomarker-row" style={{ marginTop: '14px' }}>
          <div className="bio-field">
            <span>Current Medication State (SDR)</span>
            <div className="benchmark-tabs-row" style={{ marginTop: '6px', marginBottom: 0 }}>
              {(['ON', 'Wearing-Off', 'OFF'] as const).map((state) => (
                <button
                  key={state}
                  type="button"
                  className={`bm-tab-btn ${medState === state ? 'active' : ''}`}
                  onClick={() => setMedState(state)}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          <label className="bio-field">
            <span>Today&apos;s Levodopa Equivalent Dose (LEDD)</span>
            <div className="input-unit-wrap">
              <input
                type="number"
                min="0"
                max="2000"
                step="25"
                value={leddMg}
                onChange={(e) => setLeddMg(Number(e.target.value))}
              />
              <small>mg/day</small>
            </div>
          </label>
        </div>

        {/* Journal Note */}
        <label className="field-row" style={{ marginTop: '12px' }}>
          <span>Personal Note for Today (Optional)</span>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Felt steady after morning dose; mild stiffness before 6 PM pill..."
          />
        </label>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginTop: '10px' }}>
          <label className="checkbox-row med-timing-row" style={{ margin: 0 }}>
            <input
              type="checkbox"
              checked={dyskinesiaNoted}
              onChange={(e) => setDyskinesiaNoted(e.target.checked)}
            />
            <span>Noticed involuntary movements (dyskinesia) today</span>
          </label>
          <label className="checkbox-row med-timing-row" style={{ margin: 0 }}>
            <input
              type="checkbox"
              checked={includeInDoctorNote}
              onChange={(e) => setIncludeInDoctorNote(e.target.checked)}
            />
            <span>Include this entry in my neurologist visit summary</span>
          </label>
        </div>

        <div className="patient-save-bar" style={{ marginTop: '16px' }}>
          <button type="submit" className="ws-action-btn">
            {savedBanner ? 'Check-In Saved!' : 'Save Today’s Check-In'}{' '}
            {savedBanner ? <Check size={14} /> : <ArrowUpRight size={14} />}
          </button>
          <button type="button" className="text-prep-btn" onClick={() => onNavigate('NeuroFlow-PD Outlook')}>
            View NeuroFlow-PD 5-Year Outlook →
          </button>
          <button type="button" className="text-prep-btn" onClick={() => onNavigate('Visit Preparation')}>
            Prepare for Doctor Visit →
          </button>
        </div>
      </form>

      {/* Recent Check-In History */}
      <section className="ws-panel full-width" style={{ marginTop: '16px' }}>
        <div className="panel-header">
          <div>
            <span className="panel-tag">PERSONAL LOGBOOK</span>
            <h3 className="panel-title">Recent Daily Check-Ins ({entries.length})</h3>
          </div>
          <span className="panel-chip">Saved Locally</span>
        </div>

        <div className="journal-table" style={{ marginTop: '8px' }}>
          <div className="table-row table-head">
            <span>DATE</span>
            <span>MOBILITY / TREMOR</span>
            <span>MED STATE &amp; LEDD</span>
            <span>NOTES</span>
          </div>
          {entries.slice(0, 8).map((entry) => (
            <div key={entry.id} className="table-row">
              <strong>{entry.date}</strong>
              <b>
                Mob {entry.movement}/10 · Trem {entry.tremor}/10 · Sleep {entry.sleep}/10
              </b>
              <b>
                {entry.medState} ({entry.leddMg} mg){entry.dyskinesiaNoted ? ' · Dysk.' : ''}
              </b>
              <small>{entry.note}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Medication & 4-Channel LEDD Tracker (Aligned with Paper 2 Pharmacology) */
/* -------------------------------------------------------------------------- */
export function PatientMedicationView({
  userName,
  meds,
  onToggleTaken,
  onAddMed,
  onDeleteMed,
}: {
  userName: string;
  meds: MedicationItem[];
  onToggleTaken: (id: string) => void;
  onAddMed: (med: Omit<MedicationItem, 'id' | 'takenToday'>) => void;
  onDeleteMed: (id: string) => void;
}) {
  const [name, setName] = useState('');
  const [drugClass, setDrugClass] = useState<MedicationItem['drugClass']>('L-Dopa IR');
  const [doseMg, setDoseMg] = useState(100);
  const [scheduleTime, setScheduleTime] = useState('09:00 PM');

  const totalLedd = meds.reduce((s, m) => s + m.leddEquivalent, 0);
  const takenLedd = meds.filter((m) => m.takenToday).reduce((s, m) => s + m.leddEquivalent, 0);
  const takenCount = meds.filter((m) => m.takenToday).length;

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const factor =
      drugClass === 'L-Dopa IR'
        ? 1.0
        : drugClass === 'L-Dopa CR'
        ? 0.75
        : drugClass === 'Dopamine Agonist'
        ? 100
        : 100;
    const computedLedd =
      drugClass === 'L-Dopa IR' || drugClass === 'L-Dopa CR'
        ? Math.round(doseMg * factor)
        : Math.round(doseMg * factor);

    onAddMed({
      name: name.trim(),
      drugClass,
      doseMg,
      leddEquivalent: Math.min(computedLedd, 1000),
      scheduleTime: scheduleTime.trim() || '08:00 AM',
    });
    setName('');
  }

  return (
    <div className="ws-subview">
      <div className="subview-header">
        <div>
          <span className="scientific-tag">4-CHANNEL DOPAMINERGIC TRACKER · PAPER 2 ALIGNED</span>
          <h3>{getFirstName(userName)}&apos;s Medication &amp; ON/OFF Schedule</h3>
          <p>
            Track daily doses across Levodopa IR, Levodopa CR, Dopamine Agonists, and MAO-B/COMT inhibitors to compute
            your Levodopa Equivalent Daily Dose (LEDD).
          </p>
        </div>
      </div>

      <div className="research-summary-tiles">
        <div className="summary-tile">
          <span className="tile-label">DOSES TAKEN TODAY</span>
          <strong className="tile-val">
            {takenCount} / {meds.length}
          </strong>
          <small>Tap any dose below to mark taken</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">TAKEN LEDD TODAY</span>
          <strong className="tile-val">{takenLedd} mg</strong>
          <small>Of {totalLedd} mg scheduled daily LEDD</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">ACUTE RELIEF (SDR)</span>
          <strong className="tile-val">3–4 hrs</strong>
          <small>Typical L-Dopa IR ON-window</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">SUSTAINED PRIMING (LDR)</span>
          <strong className="tile-val">Active</strong>
          <small>Consistent daily dosing builds stability</small>
        </div>
      </div>

      {/* Schedule List */}
      <section className="ws-panel full-width" style={{ marginTop: '16px' }}>
        <div className="panel-header">
          <div>
            <span className="panel-tag">TODAY&apos;S DOSING LOG</span>
            <h3 className="panel-title">Scheduled Medications</h3>
          </div>
          <span className="panel-chip">Total {totalLedd} mg LEDD</span>
        </div>

        <div className="journal-table" style={{ marginTop: '8px' }}>
          <div className="table-row table-head">
            <span>MEDICATION</span>
            <span>DRUG CLASS</span>
            <span>TIME &amp; LEDD</span>
            <span>STATUS</span>
          </div>
          {meds.map((m) => (
            <div key={m.id} className={`table-row ${m.takenToday ? 'row-highlight' : ''}`}>
              <strong>{m.name}</strong>
              <b>{m.drugClass}</b>
              <b>
                <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
                {m.scheduleTime} · {m.doseMg} mg (LEDD {m.leddEquivalent})
              </b>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  className="ws-action-btn"
                  style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                  onClick={() => onToggleTaken(m.id)}
                >
                  {m.takenToday ? (
                    <>
                      <CheckCircle2 size={13} /> Taken
                    </>
                  ) : (
                    <>Mark Taken</>
                  )}
                </button>
                <button
                  type="button"
                  className="icon-action-btn"
                  onClick={() => onDeleteMed(m.id)}
                  title="Remove medication"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add Medication Form */}
      <form className="ws-panel full-width" onSubmit={handleAdd} style={{ marginTop: '16px' }}>
        <div className="panel-header">
          <div>
            <span className="panel-tag">ADD PRESCRIPTION</span>
            <h3 className="panel-title">Add Medication to Your Schedule</h3>
          </div>
        </div>
        <div className="biomarker-row">
          <label className="bio-field">
            <span>Medication Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sinemet 25/100 or Pramipexole"
            />
          </label>
          <label className="bio-field">
            <span>Pharmacological Class</span>
            <select
              value={drugClass}
              onChange={(e) => setDrugClass(e.target.value as MedicationItem['drugClass'])}
            >
              <option value="L-Dopa IR">L-Dopa Immediate-Release (IR)</option>
              <option value="L-Dopa CR">L-Dopa Controlled-Release (CR)</option>
              <option value="Dopamine Agonist">Dopamine Agonist</option>
              <option value="MAO-B / COMT">MAO-B / COMT Inhibitor</option>
            </select>
          </label>
        </div>
        <div className="biomarker-row" style={{ marginTop: '10px' }}>
          <label className="bio-field">
            <span>Dose (mg)</span>
            <input
              type="number"
              min="0.5"
              max="1000"
              step="0.5"
              value={doseMg}
              onChange={(e) => setDoseMg(Number(e.target.value))}
            />
          </label>
          <label className="bio-field">
            <span>Scheduled Time</span>
            <input
              type="text"
              value={scheduleTime}
              onChange={(e) => setScheduleTime(e.target.value)}
              placeholder="e.g. 08:00 AM"
            />
          </label>
        </div>
        <div style={{ marginTop: '12px' }}>
          <button type="submit" className="ws-action-btn">
            <Plus size={14} /> Add to Schedule
          </button>
        </div>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Dynamic Timeline + Embedded Interactive Spiral Motor Self-Test          */
/* -------------------------------------------------------------------------- */
export function PatientTimelineAndTestsView({
  userName,
  entries,
}: {
  userName: string;
  entries: DailyCheckinEntry[];
}) {
  const ordered = [...entries].reverse().slice(-10);
  const width = 620;
  const height = 160;
  const padX = 24;
  const stepX = ordered.length > 1 ? (width - padX * 2) / (ordered.length - 1) : 0;

  const toY = (val: number) => height - 22 - (val / 10) * (height - 46);
  const mobilityPoints = ordered
    .map((e, i) => `${padX + i * stepX},${toY(e.movement)}`)
    .join(' ');
  const tremorPoints = ordered
    .map((e, i) => `${padX + i * stepX},${toY(e.tremor)}`)
    .join(' ');

  return (
    <div className="ws-subview">
      <div className="subview-header">
        <div>
          <span className="scientific-tag">LONGITUDINAL PERSONAL TRENDS</span>
          <h3>{getFirstName(userName)}&apos;s Stability Timeline &amp; Motor Self-Test</h3>
          <p>
            Automatically plotted from your saved daily check-ins, paired with an interactive Archimedes spiral tremor
            self-check.
          </p>
        </div>
      </div>

      {/* Dynamic Chart from Real Saved Check-Ins */}
      <div className="patient-chart-card">
        <div className="chart-svg-wrap">
          <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Personal check-in trends">
            {[2, 5, 8].map((tick) => (
              <line
                key={tick}
                x1={padX}
                y1={toY(tick)}
                x2={width - padX}
                y2={toY(tick)}
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeDasharray="4 4"
              />
            ))}
            {ordered.length > 1 && (
              <>
                <polyline fill="none" stroke="#2C6E63" strokeWidth="3" points={mobilityPoints} />
                <polyline fill="none" stroke="#D85C42" strokeWidth="2.5" strokeDasharray="5 4" points={tremorPoints} />
              </>
            )}
            {ordered.map((e, i) => (
              <g key={e.id}>
                <circle cx={padX + i * stepX} cy={toY(e.movement)} r="4" fill="#2C6E63" />
                <circle cx={padX + i * stepX} cy={toY(e.tremor)} r="3.5" fill="#D85C42" />
              </g>
            ))}
            <text x="24" y="16" fontSize="11" fill="#2C6E63" fontWeight="600">
              ─── Mobility &amp; Balance (0–10)
            </text>
            <text x="210" y="16" fontSize="11" fill="#D85C42" fontWeight="600">
              --- Tremor Intensity (0–10)
            </text>
          </svg>
        </div>
        <div className="chart-timeline-labels">
          {ordered.map((e) => (
            <span key={e.id}>{e.date.slice(5)}</span>
          ))}
        </div>
      </div>

      {/* Interactive Archimedes Spiral Tremor Self-Check */}
      <section className="ws-panel full-width" style={{ marginTop: '18px' }}>
        <div className="panel-header">
          <div>
            <span className="panel-tag">INTERACTIVE MOTOR SELF-CHECK</span>
            <h3 className="panel-title">Archimedes Spiral Tremor Assessment</h3>
          </div>
          <span className="panel-chip">Home Kinematic Check</span>
        </div>
        <p style={{ fontSize: '0.86rem', opacity: 0.85, marginBottom: '12px' }}>
          Draw a spiral from the center outward to observe smoothness and tremor frequency. Useful before and 45
          minutes after taking Levodopa to visualize ON vs. OFF differences.
        </p>
        <SpiralBiomarkerTest />
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Interactive Visit Preparation & Personalized Doctor Export              */
/* -------------------------------------------------------------------------- */
export function PatientVisitPreparationView({
  userName,
  entries,
  meds,
  questions,
  onToggleQuestion,
  onAddQuestion,
  onDeleteQuestion,
  onExportSummary,
}: {
  userName: string;
  entries: DailyCheckinEntry[];
  meds: MedicationItem[];
  questions: PrepQuestion[];
  onToggleQuestion: (id: string) => void;
  onAddQuestion: (text: string) => void;
  onDeleteQuestion: (id: string) => void;
  onExportSummary: () => void;
}) {
  const [newQuestion, setNewQuestion] = useState('');

  const totalLedd = meds.reduce((s, m) => s + m.leddEquivalent, 0);
  const wearingOffDays = entries.filter((e) => e.medState === 'Wearing-Off' || e.medState === 'OFF').length;
  const dyskDays = entries.filter((e) => e.dyskinesiaNoted).length;

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    onAddQuestion(newQuestion.trim());
    setNewQuestion('');
  }

  return (
    <div className="ws-subview">
      <div className="subview-header">
        <div>
          <span className="scientific-tag">APPOINTMENT PREPARATION · {userName.toUpperCase()}</span>
          <h3>Neurologist Visit Checklist &amp; Summary</h3>
          <p>
            Automatically compiles your saved daily check-ins, ON/OFF medication patterns, and personal questions into
            a doctor-ready summary.
          </p>
        </div>
      </div>

      {/* Auto-Compiled Clinical Snapshot */}
      <div className="research-summary-tiles">
        <div className="summary-tile">
          <span className="tile-label">PATIENT NAME</span>
          <strong className="tile-val" style={{ fontSize: '1.1rem' }}>
            {userName}
          </strong>
          <small>Stamped on exported summary</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">DAILY LEDD</span>
          <strong className="tile-val">{totalLedd} mg</strong>
          <small>{meds.length} scheduled doses</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">OFF / WEARING-OFF</span>
          <strong className="tile-val">{wearingOffDays}</strong>
          <small>Logged across {entries.length} check-ins</small>
        </div>
        <div className="summary-tile">
          <span className="tile-label">DYSKINESIA FLAGS</span>
          <strong className="tile-val">{dyskDays}</strong>
          <small>Days with involuntary movements</small>
        </div>
      </div>

      {/* Interactive Checklist */}
      <div className="prep-checklist-card" style={{ marginTop: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
          {questions.map((q) => (
            <div
              key={q.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(128,128,128,0.2)',
              }}
            >
              <label className="checkbox-row" style={{ margin: 0, flex: 1 }}>
                <input
                  type="checkbox"
                  checked={q.checked}
                  onChange={() => onToggleQuestion(q.id)}
                />
                <span style={{ textDecoration: q.checked ? 'line-through' : 'none', opacity: q.checked ? 0.65 : 1 }}>
                  {q.text}
                </span>
              </label>
              <button
                type="button"
                className="icon-action-btn"
                onClick={() => onDeleteQuestion(q.id)}
                title="Remove item"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Add your own question for your neurologist..."
            style={{
              flex: 1,
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid rgba(128,128,128,0.28)',
              background: 'transparent',
              color: 'inherit',
            }}
          />
          <button type="submit" className="ws-action-btn outline-btn">
            <Plus size={14} /> Add Question
          </button>
        </form>

        <button type="button" className="ws-action-btn" onClick={onExportSummary}>
          <Download size={14} /> Download {getFirstName(userName)}&apos;s Doctor Visit Summary (.txt)
        </button>
      </div>
    </div>
  );
}
