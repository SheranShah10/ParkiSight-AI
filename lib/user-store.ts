export type UserRole =
  | 'Clinician / Neurologist'
  | 'Patient / Caregiver'
  | 'Researcher / Trial Lead';

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  institution?: string;
  symptomFocus?: string;
  trackOnOff?: boolean;
  createdAt: string;
}

export interface DailyCheckinEntry {
  id: string;
  date: string; // YYYY-MM-DD
  timestamp: string;
  movement: number; // 0-10 (higher = better)
  tremor: number; // 0-10 (higher = more tremor)
  stiffness: number; // 0-10 (higher = more stiffness)
  sleep: number; // 0-10 (higher = better)
  mood: number; // 0-10 (higher = better)
  energy: number; // 0-10 (higher = better)
  medState: 'ON' | 'OFF' | 'Wearing-Off';
  leddMg: number;
  dyskinesiaNoted: boolean;
  includeInDoctorNote: boolean;
  note: string;
}

export interface MedicationItem {
  id: string;
  name: string;
  drugClass: 'L-Dopa IR' | 'L-Dopa CR' | 'Dopamine Agonist' | 'MAO-B / COMT';
  doseMg: number;
  leddEquivalent: number;
  scheduleTime: string;
  takenToday: boolean;
}

export interface PrepQuestion {
  id: string;
  text: string;
  checked: boolean;
}

const ACCOUNTS_KEY = 'parkisight_accounts_v1';
const ACTIVE_USER_KEY = 'parkisight_active_user_v1';

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getFirstName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Friend';
  if (/^(dr|mr|ms|mrs|prof)\.?$/i.test(parts[0]) && parts.length > 1) {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

export function loadAccounts(): UserAccount[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAccounts(accounts: UserAccount[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function loadActiveUser(): UserAccount | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserAccount;
  } catch {
    return null;
  }
}

export function setActiveUser(user: UserAccount | null): void {
  if (typeof window === 'undefined') return;
  if (!user) {
    window.localStorage.removeItem(ACTIVE_USER_KEY);
    return;
  }
  window.localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(user));
}

export function createOrUpdateAccount(input: {
  fullName: string;
  email: string;
  role: UserRole;
  institution?: string;
  symptomFocus?: string;
  trackOnOff?: boolean;
}): UserAccount {
  const accounts = loadAccounts();
  const normalizedEmail = input.email.trim().toLowerCase();
  const existingIndex = normalizedEmail
    ? accounts.findIndex((a) => a.email.toLowerCase() === normalizedEmail)
    : -1;

  const account: UserAccount =
    existingIndex >= 0
      ? {
          ...accounts[existingIndex],
          fullName: input.fullName.trim(),
          role: input.role,
          institution: input.institution?.trim() || accounts[existingIndex].institution,
          symptomFocus: input.symptomFocus || accounts[existingIndex].symptomFocus,
          trackOnOff: input.trackOnOff ?? accounts[existingIndex].trackOnOff,
        }
      : {
          id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          fullName: input.fullName.trim(),
          email: normalizedEmail || `${input.fullName.trim().toLowerCase().replace(/\s+/g, '.')}@parkisight.local`,
          role: input.role,
          institution: input.institution?.trim() || '',
          symptomFocus: input.symptomFocus || 'Movement & Balance Stability',
          trackOnOff: input.trackOnOff ?? true,
          createdAt: new Date().toISOString(),
        };

  if (existingIndex >= 0) {
    accounts[existingIndex] = account;
  } else {
    accounts.unshift(account);
  }
  saveAccounts(accounts);
  setActiveUser(account);
  return account;
}

export function signInAccount(identifier: string): UserAccount | null {
  const accounts = loadAccounts();
  const q = identifier.trim().toLowerCase();
  if (!q) return null;
  const found = accounts.find(
    (a) => a.email.toLowerCase() === q || a.fullName.toLowerCase() === q
  );
  if (found) {
    setActiveUser(found);
    return found;
  }
  return null;
}

/* -------------------------------------------------------------------------- */
/* Per-User Patient Check-In, Medication & Visit Prep Persistence             */
/* -------------------------------------------------------------------------- */

function getCheckinsKey(userId: string) {
  return `parkisight_checkins_${userId}`;
}

function getMedsKey(userId: string) {
  return `parkisight_meds_${userId}`;
}

function getPrepKey(userId: string) {
  return `parkisight_prep_${userId}`;
}

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export const DEFAULT_PATIENT_CHECKINS: DailyCheckinEntry[] = [
  {
    id: 'seed-1',
    date: daysAgoIso(4),
    timestamp: new Date(Date.now() - 4 * 86400000).toISOString(),
    movement: 7,
    tremor: 3,
    stiffness: 3,
    sleep: 6,
    mood: 7,
    energy: 7,
    medState: 'ON',
    leddMg: 300,
    dyskinesiaNoted: false,
    includeInDoctorNote: true,
    note: 'Morning walk went smoothly about 45 minutes after Levodopa dose.',
  },
  {
    id: 'seed-2',
    date: daysAgoIso(3),
    timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
    movement: 6,
    tremor: 4,
    stiffness: 4,
    sleep: 5,
    mood: 6,
    energy: 6,
    medState: 'Wearing-Off',
    leddMg: 300,
    dyskinesiaNoted: false,
    includeInDoctorNote: true,
    note: 'Mild right-hand tremor returned 30 minutes before afternoon pill.',
  },
  {
    id: 'seed-3',
    date: daysAgoIso(2),
    timestamp: new Date(Date.now() - 2 * 86400000).toISOString(),
    movement: 7,
    tremor: 2,
    stiffness: 3,
    sleep: 7,
    mood: 8,
    energy: 7,
    medState: 'ON',
    leddMg: 400,
    dyskinesiaNoted: false,
    includeInDoctorNote: true,
    note: 'Good sleep and steady balance after stretching routine.',
  },
  {
    id: 'seed-4',
    date: daysAgoIso(1),
    timestamp: new Date(Date.now() - 1 * 86400000).toISOString(),
    movement: 6,
    tremor: 3,
    stiffness: 4,
    sleep: 6,
    mood: 7,
    energy: 6,
    medState: 'ON',
    leddMg: 400,
    dyskinesiaNoted: false,
    includeInDoctorNote: true,
    note: 'Slightly stiff in the morning before first dose; improved quickly.',
  },
];

export const DEFAULT_MEDICATIONS: MedicationItem[] = [
  {
    id: 'med-1',
    name: 'Carbidopa / Levodopa (IR)',
    drugClass: 'L-Dopa IR',
    doseMg: 100,
    leddEquivalent: 100,
    scheduleTime: '08:00 AM',
    takenToday: true,
  },
  {
    id: 'med-2',
    name: 'Carbidopa / Levodopa (IR)',
    drugClass: 'L-Dopa IR',
    doseMg: 100,
    leddEquivalent: 100,
    scheduleTime: '01:00 PM',
    takenToday: true,
  },
  {
    id: 'med-3',
    name: 'Carbidopa / Levodopa (IR)',
    drugClass: 'L-Dopa IR',
    doseMg: 100,
    leddEquivalent: 100,
    scheduleTime: '06:00 PM',
    takenToday: false,
  },
  {
    id: 'med-4',
    name: 'Rasagiline (MAO-B Inhibitor)',
    drugClass: 'MAO-B / COMT',
    doseMg: 1,
    leddEquivalent: 100,
    scheduleTime: '08:00 AM',
    takenToday: true,
  },
];

export const DEFAULT_PREP_QUESTIONS: PrepQuestion[] = [
  { id: 'q1', text: 'Note any times when tremors or stiffness felt more pronounced before the next pill (wearing-off).', checked: true },
  { id: 'q2', text: 'Share daily Levodopa (LEDD) dosing schedule and ON/OFF timing log from ParkiSight-AI.', checked: true },
  { id: 'q3', text: 'Discuss sleep disruptions, vivid dreams, or daytime fatigue noticed this month.', checked: false },
  { id: 'q4', text: 'Ask whether postural stability or balance exercises should be adjusted based on NeuroFlow-PD 5-year risk outlook.', checked: false },
];

export function loadCheckins(userId: string): DailyCheckinEntry[] {
  if (typeof window === 'undefined') return DEFAULT_PATIENT_CHECKINS;
  try {
    const raw = window.localStorage.getItem(getCheckinsKey(userId));
    if (!raw) return DEFAULT_PATIENT_CHECKINS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PATIENT_CHECKINS;
  } catch {
    return DEFAULT_PATIENT_CHECKINS;
  }
}

export function saveCheckins(userId: string, entries: DailyCheckinEntry[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getCheckinsKey(userId), JSON.stringify(entries));
}

export function loadMedications(userId: string): MedicationItem[] {
  if (typeof window === 'undefined') return DEFAULT_MEDICATIONS;
  try {
    const raw = window.localStorage.getItem(getMedsKey(userId));
    if (!raw) return DEFAULT_MEDICATIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_MEDICATIONS;
  } catch {
    return DEFAULT_MEDICATIONS;
  }
}

export function saveMedications(userId: string, meds: MedicationItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getMedsKey(userId), JSON.stringify(meds));
}

export function loadPrepQuestions(userId: string): PrepQuestion[] {
  if (typeof window === 'undefined') return DEFAULT_PREP_QUESTIONS;
  try {
    const raw = window.localStorage.getItem(getPrepKey(userId));
    if (!raw) return DEFAULT_PREP_QUESTIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_PREP_QUESTIONS;
  } catch {
    return DEFAULT_PREP_QUESTIONS;
  }
}

export function savePrepQuestions(userId: string, items: PrepQuestion[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getPrepKey(userId), JSON.stringify(items));
}
