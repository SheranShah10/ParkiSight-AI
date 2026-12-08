'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  Users,
  UserPlus,
  LogIn,
} from 'lucide-react';
import {
  createOrUpdateAccount,
  getInitials,
  loadAccounts,
  setActiveUser,
  signInAccount,
  type UserAccount,
  type UserRole,
} from '@/lib/user-store';

const ROLES: {
  id: UserRole;
  title: string;
  description: string;
  badge: string;
  icon: typeof Stethoscope;
}[] = [
  {
    id: 'Clinician / Neurologist',
    title: 'Clinician / Neurologist',
    description:
      'Access the complete CDSS copilot: patient inputs, 4-stage predictions, 3D Grad-CAM slices, NeuroFlow-PD survival, and FHIR export.',
    badge: 'DIAGNOSTIC COPILOT',
    icon: Stethoscope,
  },
  {
    id: 'Patient / Caregiver',
    title: 'Patient / Caregiver',
    description:
      'A personal daily companion: symptom & ON/OFF check-ins, Levodopa medication log, spiral motor test, NeuroFlow-PD care outlook, and doctor visit prep.',
    badge: 'PATIENT COMPANION',
    icon: HeartPulse,
  },
  {
    id: 'Researcher / Trial Lead',
    title: 'Researcher / Trial Lead',
    description:
      'Audit cohort partitions, explore ParkiSight-AI & NeuroFlow-PD benchmarks, and simulate clinical trial sample-size enrichment.',
    badge: 'RESEARCH SUITE',
    icon: Users,
  },
];

export default function AuthPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>(ROLES[0].id);
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [symptomFocus, setSymptomFocus] = useState('Movement & Balance Stability');
  const [trackOnOff, setTrackOnOff] = useState(true);
  const [signInIdentifier, setSignInIdentifier] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedAccounts, setSavedAccounts] = useState<UserAccount[]>([]);

  useEffect(() => {
    setSavedAccounts(loadAccounts());
  }, []);

  function handleCreateAccount(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name to create your personal account.');
      return;
    }
    const created = createOrUpdateAccount({
      fullName: fullName.trim(),
      email: email.trim(),
      role: selectedRole,
      institution: institution.trim(),
      symptomFocus,
      trackOnOff,
    });
    setSavedAccounts(loadAccounts());
    router.push(`/dashboard?role=${encodeURIComponent(created.role)}`);
  }

  function handleSignInSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    const found = signInAccount(signInIdentifier);
    if (!found) {
      setErrorMsg(
        'No saved account matched that name or email. Switch to "Create Account" to register your name.'
      );
      return;
    }
    router.push(`/dashboard?role=${encodeURIComponent(found.role)}`);
  }

  function handleQuickAccountLogin(account: UserAccount) {
    setActiveUser(account);
    router.push(`/dashboard?role=${encodeURIComponent(account.role)}`);
  }

  function handleInstantDemo(roleId: UserRole) {
    const demoName =
      roleId === 'Patient / Caregiver'
        ? 'Demo Patient'
        : roleId === 'Researcher / Trial Lead'
        ? 'Demo Researcher'
        : 'Dr. Demo Neurologist';
    const demoAccount = createOrUpdateAccount({
      fullName: demoName,
      email: `${roleId.split(' ')[0].toLowerCase()}.demo@parkisight.local`,
      role: roleId,
      institution: 'ParkiSight-AI Demonstration Workspace',
    });
    router.push(`/dashboard?role=${encodeURIComponent(demoAccount.role)}`);
  }

  return (
    <main className="neural-auth-page" suppressHydrationWarning>
      {/* Left Column: Restrained Editorial Scientific Artwork */}
      <div className="auth-editorial-col">
        <div className="auth-brand-strip">
          <Link href="/" className="auth-brand" aria-label="Back to Homepage">
            <span className="brand-icon">
              <Activity size={17} />
            </span>
            <strong>ParkiSight</strong>
            <small>AI</small>
          </Link>
          <Link href="/" className="back-home-link">
            <ArrowLeft size={14} /> Back to Overview
          </Link>
        </div>

        <div className="auth-editorial-center">
          <div className="scientific-sigil">
            <div className="sigil-ring-outer" />
            <div className="sigil-ring-inner" />
            <div className="sigil-center-orb">
              <Activity size={38} />
            </div>
            <span className="sigil-tag">PARKISIGHT-AI + NEUROFLOW-PD · 2026</span>
          </div>

          <h2 className="auth-editorial-headline">
            Insight grounded in evidence, shaped to the <span className="serif-highlight">person.</span>
          </h2>
          <p className="auth-editorial-sub">
            Create your personalized workspace under your own name: multimodal clinical copilot for neurologists,
            daily symptom &amp; medication companion for patients, and NeuroFlow-PD benchmark explorer for researchers.
          </p>
        </div>

        <div className="auth-editorial-foot">
          <div className="foot-shield">
            <ShieldCheck size={16} />
            <div>
              <strong>Local Privacy-First Account Storage</strong>
              <small>Your account profile, daily check-ins, and medication logs stay privately on your device.</small>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Account Creation & Role Selector */}
      <div className="auth-form-col">
        <div className="auth-card-wrap">
          {/* Mode Tabs */}
          <div className="auth-mode-switch" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'signup'}
              className={authMode === 'signup' ? 'active' : ''}
              onClick={() => {
                setAuthMode('signup');
                setErrorMsg('');
              }}
            >
              Create Account
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'signin'}
              className={authMode === 'signin' ? 'active' : ''}
              onClick={() => {
                setAuthMode('signin');
                setErrorMsg('');
              }}
            >
              Sign In ({savedAccounts.length})
            </button>
          </div>

          {authMode === 'signup' ? (
            <form onSubmit={handleCreateAccount}>
              <div className="auth-card-heading">
                <span className="scientific-tag">CREATE PERSONAL ACCOUNT</span>
                <h3>Choose Your Role &amp; Enter Your Name</h3>
                <p>Your account will be saved under your name with a workspace tailored to your role.</p>
              </div>

              {/* Role Cards Selector */}
              <div className="role-cards-list" role="radiogroup" aria-label="Choose your role">
                {ROLES.map((role, idx) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedRole(role.id)}
                      className={`role-choice-card ${isSelected ? 'is-selected' : ''}`}
                    >
                      <div className="role-choice-top">
                        <span className="role-num">0{idx + 1}</span>
                        <span className="role-badge">{role.badge}</span>
                        {isSelected && (
                          <span className="role-check">
                            <Check size={14} />
                          </span>
                        )}
                      </div>
                      <div className="role-choice-body">
                        <strong className="role-title">
                          <Icon size={15} /> {role.title}
                        </strong>
                        <p className="role-desc">{role.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Form Fields Tailored to Role */}
              <div className="role-fields-container">
                <label className="field-row">
                  <span>Your Full Name *</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name (e.g. Sami Ur Rehman Raja)"
                  />
                </label>

                <label className="field-row">
                  <span>Email Address (for signing back in)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. your.name@example.com"
                  />
                </label>

                {selectedRole.startsWith('Clinician') && (
                  <>
                    <label className="field-row">
                      <span>Movement Disorder Center / Hospital</span>
                      <input
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g. PIMS / Shifa International Hospital"
                      />
                    </label>
                    <div className="field-row select-row">
                      <span>Clinical Integration Protocol</span>
                      <select defaultValue="fhir">
                        <option value="fhir">HL7 FHIR v4.0.1 (ClinicalImpression Export)</option>
                        <option value="manual">Manual Workstation Entry</option>
                      </select>
                    </div>
                  </>
                )}

                {selectedRole.startsWith('Patient') && (
                  <>
                    <div className="field-row select-row">
                      <span>Primary Symptom Focus</span>
                      <select value={symptomFocus} onChange={(e) => setSymptomFocus(e.target.value)}>
                        <option value="Movement & Balance Stability">Movement &amp; Balance Stability</option>
                        <option value="Sleep Quality & Fatigue">Sleep Quality &amp; Fatigue</option>
                        <option value="Daily Activities & Motor Independence">Daily Activities &amp; Motor Independence</option>
                        <option value="Levodopa ON/OFF & Wearing-Off">Levodopa ON/OFF &amp; Wearing-Off</option>
                      </select>
                    </div>
                    <label className="checkbox-row">
                      <input
                        type="checkbox"
                        checked={trackOnOff}
                        onChange={(e) => setTrackOnOff(e.target.checked)}
                      />
                      <span>Track Levodopa ON/OFF timing &amp; daily LEDD during check-ins</span>
                    </label>
                  </>
                )}

                {selectedRole.startsWith('Researcher') && (
                  <>
                    <label className="field-row">
                      <span>Research Institution / University</span>
                      <input
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g. Bahria University Islamabad"
                      />
                    </label>
                    <div className="field-row select-row">
                      <span>Primary Evaluation Cohort</span>
                      <select defaultValue="ppmi">
                        <option value="ppmi">PPMI Held-Out Test (N=221, 728 Visits)</option>
                        <option value="neuroflow">NeuroFlow-PD Continuous Cohort (N=1,332, 4,757 Visits)</option>
                        <option value="pdbp">PDBP Zero-Shot External (N=1,120 Participants)</option>
                      </select>
                    </div>
                  </>
                )}
              </div>

              {errorMsg && (
                <p style={{ color: '#D85C42', fontSize: '0.84rem', margin: '8px 0 12px', fontWeight: 500 }}>
                  {errorMsg}
                </p>
              )}

              <button type="submit" className="auth-enter-btn" style={{ width: '100%', cursor: 'pointer' }}>
                <UserPlus size={16} />
                <span>
                  Create {selectedRole.split(' / ')[0]} Account
                  {fullName.trim() ? ` as ${fullName.trim()}` : ''}
                </span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <div>
              <div className="auth-card-heading">
                <span className="scientific-tag">SAVED ACCOUNTS</span>
                <h3>Welcome Back</h3>
                <p>Select your saved account below or sign in using your registered name or email.</p>
              </div>

              {savedAccounts.length > 0 && (
                <div className="role-cards-list" style={{ marginBottom: '16px' }}>
                  {savedAccounts.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => handleQuickAccountLogin(acc)}
                      className="role-choice-card"
                    >
                      <div className="role-choice-top">
                        <span className="role-num">{getInitials(acc.fullName)}</span>
                        <span className="role-badge">{acc.role.split(' / ')[0].toUpperCase()}</span>
                      </div>
                      <div className="role-choice-body">
                        <strong className="role-title">{acc.fullName}</strong>
                        <p className="role-desc">
                          {acc.email} {acc.institution ? `· ${acc.institution}` : ''}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={handleSignInSubmit}>
                <div className="role-fields-container">
                  <label className="field-row">
                    <span>Registered Name or Email</span>
                    <input
                      type="text"
                      value={signInIdentifier}
                      onChange={(e) => setSignInIdentifier(e.target.value)}
                      placeholder="Enter your name or email"
                    />
                  </label>
                </div>

                {errorMsg && (
                  <p style={{ color: '#D85C42', fontSize: '0.84rem', margin: '8px 0 12px', fontWeight: 500 }}>
                    {errorMsg}
                  </p>
                )}

                <button type="submit" className="auth-enter-btn" style={{ width: '100%', cursor: 'pointer' }}>
                  <LogIn size={16} />
                  <span>Sign In to Workspace</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          )}

          {/* Instant 1-Click Demo Access Bar */}
          <div className="instant-demo-bar">
            <span className="demo-divider-text">OR TRY INSTANT DEMO</span>
            <div className="quick-access-chips">
              {ROLES.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleInstantDemo(r.id)}
                  className="quick-chip"
                  style={{ cursor: 'pointer' }}
                >
                  Demo <strong>{i === 0 ? 'Clinician' : i === 1 ? 'Patient' : 'Researcher'}</strong>
                  <ArrowRight size={12} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
