import { computePulse } from "@/lib/pulse";
export type RiskLevel = "On Track" | "Monitor" | "At Risk" | "Critical Support Needed";

export interface Student {
  id: string;
  name: string;
  gender: "M" | "F";
  admissionNo: string;
  pulseScore: number;
  riskLevel: RiskLevel;
  averageScore: number;
  trend: "improving" | "stable" | "declining";
  parentName: string;
  parentPhone: string;
}

export interface Assessment {
  id: string;
  title: string;
  subject: string;
  topic: string;
  date: string;
  term: string;
  maxScore: number;
}

export interface Score {
  studentId: string;
  assessmentId: string;
  score: number;
}

export interface Intervention {
  id: string;
  studentId: string;
  date: string;
  type: string;
  note: string;
  teacher: string;
  followUpDate?: string;
  outcome?: string;
}

export interface TopicPerformance {
  topic: string;
  subject: string;
  avgScore: number;
  maxScore: number;
}

export interface TermComparison {
  session: string;
  term: string;
  average: number;
  isCurrent: boolean;
}

export const schoolInfo = {
  name: "Bright Future College, Calabar",
  session: "2025/2026 Academic Session",
  term: "1st Term",
  className: "SS2 Science",
  classTeacher: "Mrs. Ekanem",
};

// Joshua's historical term averages anchor the parent demo in a believable year-over-year story.
const termComparisonsByStudent: Record<string, TermComparison[]> = {
  s1: [
    { session: "2024/2025", term: "1st Term", average: 63, isCurrent: false },
    { session: "2024/2025", term: "2nd Term", average: 58, isCurrent: false },
    { session: "2024/2025", term: "3rd Term", average: 55, isCurrent: false },
    { session: "2025/2026", term: "1st Term", average: 44, isCurrent: true },
  ],
};

export function getStudentTermComparison(studentId: string): TermComparison[] {
  return termComparisonsByStudent[studentId] ?? [];
}

export function getLatestTermChange(comparisons: TermComparison[]): number | null {
  if (comparisons.length < 2) return null;
  const current = comparisons[comparisons.length - 1];
  const previous = comparisons[comparisons.length - 2];
  if (!current || !previous) return null;
  return current.average - previous.average;
}

// ─────────────────────────────────────────────────────
// 12 STUDENTS — each with a distinct, demo-ready story
// ─────────────────────────────────────────────────────
//
// STAR STORIES (highlight during demo):
//   Joshua Ekanem  — "The Declining Student" — started strong, now At Risk
//   Peace Archibong — "The Comeback Kid"     — was failing, now On Track after intervention
//   Kelvin Essien   — "The Silent Crisis"    — persistently critical, minimal recovery
//   Miriam Bassey   — "Falling Through Cracks" — critical, peer support not enough
//
// SUPPORTING CAST:
//   Daniel Effiong  — class star, stable high performer
//   Sandra Asuquo   — strong and improving
//   Esther Duke     — solid On Track
//   David Otu       — borderline Monitor, could go either way
//   Anita Okon      — average Monitor, inconsistent
//   Michael Edet    — declining into At Risk
//   Emmanuel Ita    — At Risk, declining across subjects
//   Favour James    — Monitor, holding steady

const studentRecords: Student[] = [
  // ── DECLINING STAR ──
  { id: "s1", name: "Joshua Ekanem", gender: "M", admissionNo: "BFC/2024/001",
    pulseScore: 38, riskLevel: "At Risk", averageScore: 44, trend: "declining",
    parentName: "Mr. Ekanem Bassey", parentPhone: "0803-456-7890" },

  // ── CRITICAL — persistent low ──
  { id: "s2", name: "Miriam Bassey", gender: "F", admissionNo: "BFC/2024/002",
    pulseScore: 22, riskLevel: "Critical Support Needed", averageScore: 29, trend: "declining",
    parentName: "Mrs. Arit Bassey", parentPhone: "0806-321-4567" },

  // ── CLASS STAR — consistent excellence ──
  { id: "s3", name: "Daniel Effiong", gender: "M", admissionNo: "BFC/2024/003",
    pulseScore: 91, riskLevel: "On Track", averageScore: 87, trend: "stable",
    parentName: "Mr. Okon Effiong", parentPhone: "0805-111-2233" },

  // ── COMEBACK KID — improving dramatically after intervention ──
  { id: "s4", name: "Peace Archibong", gender: "F", admissionNo: "BFC/2024/004",
    pulseScore: 74, riskLevel: "On Track", averageScore: 68, trend: "improving",
    parentName: "Mrs. Eno Archibong", parentPhone: "0807-222-3344" },

  // ── ON TRACK — solid ──
  { id: "s5", name: "Esther Duke", gender: "F", admissionNo: "BFC/2024/005",
    pulseScore: 83, riskLevel: "On Track", averageScore: 78, trend: "stable",
    parentName: "Mr. Effiong Duke", parentPhone: "0802-333-4455" },

  // ── MONITOR — borderline, could slip ──
  { id: "s6", name: "David Otu", gender: "M", admissionNo: "BFC/2024/006",
    pulseScore: 55, riskLevel: "Monitor", averageScore: 53, trend: "stable",
    parentName: "Mrs. Grace Otu", parentPhone: "0809-444-5566" },

  // ── ON TRACK — strong and rising ──
  { id: "s7", name: "Sandra Asuquo", gender: "F", admissionNo: "BFC/2024/007",
    pulseScore: 86, riskLevel: "On Track", averageScore: 83, trend: "improving",
    parentName: "Mr. Ita Asuquo", parentPhone: "0814-555-6677" },

  // ── AT RISK — declining ──
  { id: "s8", name: "Michael Edet", gender: "M", admissionNo: "BFC/2024/008",
    pulseScore: 35, riskLevel: "At Risk", averageScore: 38, trend: "declining",
    parentName: "Mr. Okon Edet", parentPhone: "0810-666-7788" },

  // ── MONITOR — inconsistent ──
  { id: "s9", name: "Anita Okon", gender: "F", admissionNo: "BFC/2024/009",
    pulseScore: 60, riskLevel: "Monitor", averageScore: 57, trend: "stable",
    parentName: "Mrs. Emem Okon", parentPhone: "0808-777-8899" },

  // ── AT RISK — declining across subjects ──
  { id: "s10", name: "Emmanuel Ita", gender: "M", admissionNo: "BFC/2024/010",
    pulseScore: 40, riskLevel: "At Risk", averageScore: 41, trend: "declining",
    parentName: "Mr. Sunday Ita", parentPhone: "0813-888-9900" },

  // ── MONITOR — steady average ──
  { id: "s11", name: "Favour James", gender: "F", admissionNo: "BFC/2024/011",
    pulseScore: 61, riskLevel: "Monitor", averageScore: 58, trend: "stable",
    parentName: "Pastor Udo James", parentPhone: "0811-999-0011" },

  // ── CRITICAL — lowest in class ──
  { id: "s12", name: "Kelvin Essien", gender: "M", admissionNo: "BFC/2024/012",
    pulseScore: 18, riskLevel: "Critical Support Needed", averageScore: 24, trend: "declining",
    parentName: "Mr. Etim Essien", parentPhone: "0815-000-1122" },
];

// Risk distribution: On Track 4, Monitor 3, At Risk 3, Critical 2

// ─────────────────────────────────────────────────────
// 10 ASSESSMENTS — more data points = richer trend lines
// ─────────────────────────────────────────────────────
export const assessments: Assessment[] = [
  // Mathematics — 4 assessments showing progression
  { id: "a1", title: "Quiz 1", subject: "Mathematics", topic: "Algebraic Expressions", date: "2025-09-15", term: "1st Term", maxScore: 20 },
  { id: "a2", title: "Quiz 2", subject: "Mathematics", topic: "Word Problems", date: "2025-10-01", term: "1st Term", maxScore: 20 },
  { id: "a3", title: "Mid-Term Test", subject: "Mathematics", topic: "Quadratic Equations", date: "2025-10-20", term: "1st Term", maxScore: 40 },
  { id: "a8", title: "Quiz 3", subject: "Mathematics", topic: "Geometry", date: "2025-11-04", term: "1st Term", maxScore: 20 },

  // English Language — 3 assessments
  { id: "a4", title: "Class Test 1", subject: "English Language", topic: "Comprehension", date: "2025-09-18", term: "1st Term", maxScore: 20 },
  { id: "a5", title: "Quiz 1", subject: "English Language", topic: "Summary Writing", date: "2025-10-08", term: "1st Term", maxScore: 20 },
  { id: "a9", title: "Mid-Term Test", subject: "English Language", topic: "Lexis and Structure", date: "2025-10-22", term: "1st Term", maxScore: 40 },

  // Biology — 3 assessments
  { id: "a6", title: "Quiz 1", subject: "Biology", topic: "Cell Structure", date: "2025-09-22", term: "1st Term", maxScore: 20 },
  { id: "a7", title: "Class Test 1", subject: "Biology", topic: "Nutrition", date: "2025-10-14", term: "1st Term", maxScore: 20 },
  { id: "a10", title: "Quiz 2", subject: "Biology", topic: "Cell Division", date: "2025-11-01", term: "1st Term", maxScore: 20 },
];

// ─────────────────────────────────────────────────────
// SCORES — each student has 10 data points
// Percentages noted in comments for verification
// ─────────────────────────────────────────────────────
export const scores: Score[] = [
  // ────── s1 Joshua Ekanem — DECLINING: 75→65→50→40→55→40→38→45→35→30 ──────
  // Started well, steady fall. Clear story of a once-capable student losing ground.
  { studentId: "s1", assessmentId: "a1", score: 15 }, // 75%
  { studentId: "s1", assessmentId: "a2", score: 13 }, // 65%
  { studentId: "s1", assessmentId: "a3", score: 20 }, // 50%
  { studentId: "s1", assessmentId: "a8", score: 8 },  // 40%
  { studentId: "s1", assessmentId: "a4", score: 11 }, // 55%
  { studentId: "s1", assessmentId: "a5", score: 8 },  // 40%
  { studentId: "s1", assessmentId: "a9", score: 15 }, // 38%
  { studentId: "s1", assessmentId: "a6", score: 9 },  // 45%
  { studentId: "s1", assessmentId: "a7", score: 7 },  // 35%
  { studentId: "s1", assessmentId: "a10", score: 6 }, // 30%

  // ────── s2 Miriam Bassey — CRITICAL: 30→25→20→25→35→30→23→25→20→22 ──────
  // Persistently low across every subject. No recovery trend.
  { studentId: "s2", assessmentId: "a1", score: 6 },  // 30%
  { studentId: "s2", assessmentId: "a2", score: 5 },  // 25%
  { studentId: "s2", assessmentId: "a3", score: 8 },  // 20%
  { studentId: "s2", assessmentId: "a8", score: 5 },  // 25%
  { studentId: "s2", assessmentId: "a4", score: 7 },  // 35%
  { studentId: "s2", assessmentId: "a5", score: 6 },  // 30%
  { studentId: "s2", assessmentId: "a9", score: 9 },  // 23%
  { studentId: "s2", assessmentId: "a6", score: 5 },  // 25%
  { studentId: "s2", assessmentId: "a7", score: 4 },  // 20%
  { studentId: "s2", assessmentId: "a10", score: 4 }, // 20% (lowest in class, dropped further)

  // ────── s3 Daniel Effiong — STABLE STAR: 90→85→88→90→85→80→85→90→85→90 ──────
  // Consistently top of class. The benchmark.
  { studentId: "s3", assessmentId: "a1", score: 18 }, // 90%
  { studentId: "s3", assessmentId: "a2", score: 17 }, // 85%
  { studentId: "s3", assessmentId: "a3", score: 35 }, // 88%
  { studentId: "s3", assessmentId: "a8", score: 18 }, // 90%
  { studentId: "s3", assessmentId: "a4", score: 17 }, // 85%
  { studentId: "s3", assessmentId: "a5", score: 16 }, // 80%
  { studentId: "s3", assessmentId: "a9", score: 34 }, // 85%
  { studentId: "s3", assessmentId: "a6", score: 18 }, // 90%
  { studentId: "s3", assessmentId: "a7", score: 17 }, // 85%
  { studentId: "s3", assessmentId: "a10", score: 18 }, // 90%

  // ────── s4 Peace Archibong — IMPROVING: 35→40→45→55→50→55→60→55→65→75 ──────
  // Was At Risk early in term. After intervention (revision assignment + extra practice),
  // scores climbed steadily. The success story.
  { studentId: "s4", assessmentId: "a1", score: 7 },  // 35%
  { studentId: "s4", assessmentId: "a2", score: 8 },  // 40%
  { studentId: "s4", assessmentId: "a3", score: 18 }, // 45%
  { studentId: "s4", assessmentId: "a8", score: 11 }, // 55%
  { studentId: "s4", assessmentId: "a4", score: 10 }, // 50%
  { studentId: "s4", assessmentId: "a5", score: 11 }, // 55%
  { studentId: "s4", assessmentId: "a9", score: 24 }, // 60%
  { studentId: "s4", assessmentId: "a6", score: 11 }, // 55%
  { studentId: "s4", assessmentId: "a7", score: 13 }, // 65%
  { studentId: "s4", assessmentId: "a10", score: 15 }, // 75%

  // ────── s5 Esther Duke — ON TRACK: 80→75→80→80→75→75→78→80→80→78 ──────
  { studentId: "s5", assessmentId: "a1", score: 16 }, // 80%
  { studentId: "s5", assessmentId: "a2", score: 15 }, // 75%
  { studentId: "s5", assessmentId: "a3", score: 32 }, // 80%
  { studentId: "s5", assessmentId: "a8", score: 16 }, // 80%
  { studentId: "s5", assessmentId: "a4", score: 15 }, // 75%
  { studentId: "s5", assessmentId: "a5", score: 15 }, // 75%
  { studentId: "s5", assessmentId: "a9", score: 31 }, // 78%
  { studentId: "s5", assessmentId: "a6", score: 16 }, // 80%
  { studentId: "s5", assessmentId: "a7", score: 16 }, // 80%
  { studentId: "s5", assessmentId: "a10", score: 16 }, // 80% (dropped 2% in summary writing)

  // ────── s6 David Otu — MONITOR: 55→50→55→50→55→50→53→55→50→55 ──────
  // Borderline. Not failing, but not improving. Could go either way.
  { studentId: "s6", assessmentId: "a1", score: 11 }, // 55%
  { studentId: "s6", assessmentId: "a2", score: 10 }, // 50%
  { studentId: "s6", assessmentId: "a3", score: 22 }, // 55%
  { studentId: "s6", assessmentId: "a8", score: 10 }, // 50%
  { studentId: "s6", assessmentId: "a4", score: 11 }, // 55%
  { studentId: "s6", assessmentId: "a5", score: 10 }, // 50%
  { studentId: "s6", assessmentId: "a9", score: 21 }, // 53%
  { studentId: "s6", assessmentId: "a6", score: 11 }, // 55%
  { studentId: "s6", assessmentId: "a7", score: 10 }, // 50%
  { studentId: "s6", assessmentId: "a10", score: 11 }, // 55%

  // ────── s7 Sandra Asuquo — ON TRACK, IMPROVING: 75→80→80→85→80→85→83→80→85→90 ──────
  { studentId: "s7", assessmentId: "a1", score: 15 }, // 75%
  { studentId: "s7", assessmentId: "a2", score: 16 }, // 80%
  { studentId: "s7", assessmentId: "a3", score: 32 }, // 80%
  { studentId: "s7", assessmentId: "a8", score: 17 }, // 85%
  { studentId: "s7", assessmentId: "a4", score: 16 }, // 80%
  { studentId: "s7", assessmentId: "a5", score: 17 }, // 85%
  { studentId: "s7", assessmentId: "a9", score: 33 }, // 83%
  { studentId: "s7", assessmentId: "a6", score: 16 }, // 80%
  { studentId: "s7", assessmentId: "a7", score: 17 }, // 85%
  { studentId: "s7", assessmentId: "a10", score: 18 }, // 90%

  // ────── s8 Michael Edet — AT RISK, DECLINING: 55→50→45→35→45→40→35→40→35→30 ──────
  // Similar arc to Joshua but started lower. No intervention yet.
  { studentId: "s8", assessmentId: "a1", score: 11 }, // 55%
  { studentId: "s8", assessmentId: "a2", score: 10 }, // 50%
  { studentId: "s8", assessmentId: "a3", score: 18 }, // 45%
  { studentId: "s8", assessmentId: "a8", score: 7 },  // 35%
  { studentId: "s8", assessmentId: "a4", score: 9 },  // 45%
  { studentId: "s8", assessmentId: "a5", score: 8 },  // 40%
  { studentId: "s8", assessmentId: "a9", score: 14 }, // 35%
  { studentId: "s8", assessmentId: "a6", score: 8 },  // 40%
  { studentId: "s8", assessmentId: "a7", score: 7 },  // 35%
  { studentId: "s8", assessmentId: "a10", score: 6 }, // 30%

  // ────── s9 Anita Okon — MONITOR: 60→55→60→55→65→55→58→60→55→60 ──────
  // Inconsistent — bounces between 55-65. Needs focus.
  { studentId: "s9", assessmentId: "a1", score: 12 }, // 60%
  { studentId: "s9", assessmentId: "a2", score: 11 }, // 55%
  { studentId: "s9", assessmentId: "a3", score: 24 }, // 60%
  { studentId: "s9", assessmentId: "a8", score: 11 }, // 55%
  { studentId: "s9", assessmentId: "a4", score: 13 }, // 65%
  { studentId: "s9", assessmentId: "a5", score: 11 }, // 55%
  { studentId: "s9", assessmentId: "a9", score: 23 }, // 58%
  { studentId: "s9", assessmentId: "a6", score: 12 }, // 60%
  { studentId: "s9", assessmentId: "a7", score: 11 }, // 55%
  { studentId: "s9", assessmentId: "a10", score: 12 }, // 60%

  // ────── s10 Emmanuel Ita — AT RISK, DECLINING: 55→50→45→40→50→45→40→45→35→30 ──────
  { studentId: "s10", assessmentId: "a1", score: 11 }, // 55%
  { studentId: "s10", assessmentId: "a2", score: 10 }, // 50%
  { studentId: "s10", assessmentId: "a3", score: 18 }, // 45%
  { studentId: "s10", assessmentId: "a8", score: 8 },  // 40%
  { studentId: "s10", assessmentId: "a4", score: 10 }, // 50%
  { studentId: "s10", assessmentId: "a5", score: 9 },  // 45%
  { studentId: "s10", assessmentId: "a9", score: 16 }, // 40%
  { studentId: "s10", assessmentId: "a6", score: 9 },  // 45%
  { studentId: "s10", assessmentId: "a7", score: 7 },  // 35%
  { studentId: "s10", assessmentId: "a10", score: 6 }, // 30%

  // ────── s11 Favour James — MONITOR: 60→60→58→60→60→55→58→60→60→55 ──────
  { studentId: "s11", assessmentId: "a1", score: 12 }, // 60%
  { studentId: "s11", assessmentId: "a2", score: 12 }, // 60%
  { studentId: "s11", assessmentId: "a3", score: 23 }, // 58%
  { studentId: "s11", assessmentId: "a8", score: 12 }, // 60%
  { studentId: "s11", assessmentId: "a4", score: 12 }, // 60%
  { studentId: "s11", assessmentId: "a5", score: 11 }, // 55%
  { studentId: "s11", assessmentId: "a9", score: 23 }, // 58%
  { studentId: "s11", assessmentId: "a6", score: 12 }, // 60%
  { studentId: "s11", assessmentId: "a7", score: 12 }, // 60%
  { studentId: "s11", assessmentId: "a10", score: 11 }, // 55%

  // ────── s12 Kelvin Essien — CRITICAL: 30→25→20→15→25→20→18→25→20→15 ──────
  // Lowest in class. Scores never cross 30%. Urgent.
  { studentId: "s12", assessmentId: "a1", score: 6 },  // 30%
  { studentId: "s12", assessmentId: "a2", score: 5 },  // 25%
  { studentId: "s12", assessmentId: "a3", score: 8 },  // 20%
  { studentId: "s12", assessmentId: "a8", score: 3 },  // 15%
  { studentId: "s12", assessmentId: "a4", score: 5 },  // 25%
  { studentId: "s12", assessmentId: "a5", score: 4 },  // 20%
  { studentId: "s12", assessmentId: "a9", score: 7 },  // 18%
  { studentId: "s12", assessmentId: "a6", score: 5 },  // 25%
  { studentId: "s12", assessmentId: "a7", score: 4 },  // 20%
  { studentId: "s12", assessmentId: "a10", score: 3 }, // 15%
];

// ─────────────────────────────────────────────────────
// INTERVENTIONS — realistic, timestamped, with outcomes
// ─────────────────────────────────────────────────────
export const interventions: Intervention[] = [
  // ── Joshua Ekanem — 3 interventions showing escalation ──
  {
    id: "i1",
    studentId: "s1",
    date: "2025-10-02",
    type: "Remedial Class",
    note: "Enrolled Joshua in after-school Mathematics remedial sessions (Tuesdays & Thursdays) focusing on Algebraic Expressions and Word Problems. He missed 70% on Quiz 1 but dropped to 65% on Quiz 2.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-10-21",
    outcome: "Attended 3 of 6 sessions. Mid-Term score dropped to 50%. Remedial alone is not enough — escalating.",
  },
  {
    id: "i2",
    studentId: "s1",
    date: "2025-10-22",
    type: "Parent Follow-up",
    note: "Called Joshua's father to discuss the continued decline — from 75% in September to 50% at Mid-Term. Father confirmed Joshua spends evenings watching TV instead of studying. Agreed to enforce 1 hour of supervised revision daily.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-10",
    outcome: "Father reports Joshua now revises in the evenings, but most recent Quiz 3 score was 40%. Will continue monitoring.",
  },
  {
    id: "i3",
    studentId: "s1",
    date: "2025-11-05",
    type: "Counselling",
    note: "One-on-one session with Joshua. He admitted he finds Quadratic Equations very confusing and feels embarrassed to ask questions in class. Encouraged him to attend the remedial sessions consistently and ask questions during break.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-18",
  },

  // ── Peace Archibong — SUCCESS STORY ──
  {
    id: "i4",
    studentId: "s4",
    date: "2025-09-20",
    type: "Revision Assignment",
    note: "Peace scored only 35% on Mathematics Quiz 1. Gave her additional practice worksheets on Algebraic Expressions with worked examples. Scheduled weekly check-in every Friday after school.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-10-04",
    outcome: "Peace completed all worksheets. Quiz 2 score improved to 40%. Small progress — continuing support.",
  },
  {
    id: "i5",
    studentId: "s4",
    date: "2025-10-05",
    type: "Peer Support",
    note: "Paired Peace with Sandra Asuquo for peer-assisted learning during break time, 3 times per week. Sandra helps Peace with Mathematics and Biology topics she finds difficult.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-10-25",
    outcome: "Excellent progress. Peace's Mid-Term Mathematics score rose to 45%, then Quiz 3 hit 55%. Biology improved from 55% to 65%. Peer support is working well — Peace is more confident in class.",
  },
  {
    id: "i6",
    studentId: "s4",
    date: "2025-10-26",
    type: "Parent Follow-up",
    note: "Called Mrs. Archibong to share the good news about Peace's improvement. Mother was relieved and agreed to continue providing a quiet study space at home. Discussed maintaining momentum through the rest of term.",
    teacher: "Mrs. Ekanem",
    outcome: "Mother confirmed Peace now studies for 45 minutes each evening voluntarily. Latest Biology quiz: 75%.",
  },

  // ── Miriam Bassey — CRITICAL, intervention attempted ──
  {
    id: "i7",
    studentId: "s2",
    date: "2025-10-10",
    type: "Extra Tutoring",
    note: "Paired Miriam with Daniel Effiong for peer-assisted learning in Mathematics and English during break time, 3 sessions per week. Miriam's scores are consistently below 35% across all subjects.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-01",
    outcome: "Miriam's confidence has slightly improved but scores remain very low (20-30% range). Peer support is not sufficient — formal external tutoring recommended.",
  },
  {
    id: "i8",
    studentId: "s2",
    date: "2025-11-02",
    type: "Parent Follow-up",
    note: "Invited Mrs. Bassey for a face-to-face meeting. Showed her Miriam's Pulse Score (22) and declining trend chart. Discussed the urgency of getting Miriam a professional tutor, especially for Mathematics and English Comprehension.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-15",
  },

  // ── Kelvin Essien — CRITICAL, minimal support so far ──
  {
    id: "i9",
    studentId: "s12",
    date: "2025-10-21",
    type: "Parent Follow-up",
    note: "Invited Kelvin's parents for a meeting. Showed them his Pulse Score (18) and explained that his scores have never exceeded 30% in any subject this term. Parents seemed surprised by the severity. They agreed to engage a private tutor starting next week.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-10",
    outcome: "Parents hired a tutor but Kelvin has only attended 2 sessions so far. Latest scores still at 15%. Situation remains critical.",
  },

  // ── Michael Edet — AT RISK, no intervention yet (gap for demo) ──
  // No interventions logged — demonstrates the gap ClassPulse is designed to close.
  // Teacher can demo logging a new intervention for Michael during the presentation.
];

// ─────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────────────────────────────────

export function getRiskColor(risk: RiskLevel): string {
  switch (risk) {
    case "On Track": return "hsl(142, 60%, 45%)";
    case "Monitor": return "hsl(45, 90%, 50%)";
    case "At Risk": return "hsl(25, 90%, 55%)";
    case "Critical Support Needed": return "hsl(0, 72%, 51%)";
  }
}

export function getRiskBadgeClass(risk: RiskLevel): string {
  switch (risk) {
    case "On Track": return "risk-on-track";
    case "Monitor": return "risk-monitor";
    case "At Risk": return "risk-at-risk";
    case "Critical Support Needed": return "risk-critical";
  }
}

export function getStudentTrendData(studentId: string) {
  const studentScores = scores.filter(s => s.studentId === studentId);
  // Sort by assessment date for proper chronological trend
  const sortedAssessments = [...assessments].sort((a, b) => a.date.localeCompare(b.date));
  return sortedAssessments.map(a => {
    const sc = studentScores.find(s => s.assessmentId === a.id);
    return {
      name: a.title.length > 12 ? a.title.substring(0, 12) + "…" : a.title,
      fullName: `${a.title} — ${a.subject}: ${a.topic}`,
      score: sc ? Math.round((sc.score / a.maxScore) * 100) : null,
      subject: a.subject,
      date: a.date,
    };
  }).filter(d => d.score !== null);
}

export function getStudentRecentScores(studentId: string) {
  const studentScores = scores.filter(s => s.studentId === studentId);
  const sortedAssessments = [...assessments].sort((a, b) => b.date.localeCompare(a.date));
  return sortedAssessments.map(a => {
    const sc = studentScores.find(s => s.assessmentId === a.id);
    if (!sc) return null;
    return {
      assessment: a.title,
      subject: a.subject,
      topic: a.topic,
      date: a.date,
      score: sc.score,
      maxScore: a.maxScore,
      percentage: Math.round((sc.score / a.maxScore) * 100),
    };
  }).filter(Boolean) as Array<{
    assessment: string; subject: string; topic: string; date: string;
    score: number; maxScore: number; percentage: number;
  }>;
}

export function getWeakTopics(studentId: string): TopicPerformance[] {
  const studentScores = scores.filter(s => s.studentId === studentId);
  const topicMap = new Map<string, { total: number; max: number; subject: string }>();

  studentScores.forEach(sc => {
    const assessment = assessments.find(a => a.id === sc.assessmentId);
    if (!assessment) return;
    const key = assessment.topic;
    const existing = topicMap.get(key) || { total: 0, max: 0, subject: assessment.subject };
    existing.total += sc.score;
    existing.max += assessment.maxScore;
    topicMap.set(key, existing);
  });

  return Array.from(topicMap.entries())
    .map(([topic, data]) => ({
      topic,
      subject: data.subject,
      avgScore: Math.round((data.total / data.max) * 100),
      maxScore: 100,
    }))
    .sort((a, b) => a.avgScore - b.avgScore);
}

export function getClassAverage(): number {
  const totalPct = students.reduce((sum, s) => sum + s.averageScore, 0);
  return Math.round(totalPct / students.length);
}

export function getRiskDistribution() {
  const dist = { "On Track": 0, "Monitor": 0, "At Risk": 0, "Critical Support Needed": 0 };
  students.forEach(s => dist[s.riskLevel]++);
  return Object.entries(dist).map(([name, value]) => ({ name, value, color: getRiskColor(name as RiskLevel) }));
}

export function getClassTrendData() {
  const sortedAssessments = [...assessments].sort((a, b) => a.date.localeCompare(b.date));
  return sortedAssessments.map(a => {
    const assScores = scores.filter(s => s.assessmentId === a.id);
    const avg = assScores.reduce((sum, s) => sum + (s.score / a.maxScore) * 100, 0) / assScores.length;
    return {
      name: `${a.title}`,
      fullName: `${a.title} — ${a.subject}: ${a.topic}`,
      subject: a.subject,
      average: Math.round(avg),
      date: a.date,
    };
  });
}

export function getClassWeakTopics() {
  const allTopics = new Map<string, { total: number; count: number; subject: string }>();
  students.forEach(s => {
    getWeakTopics(s.id).forEach(t => {
      const e = allTopics.get(t.topic) || { total: 0, count: 0, subject: t.subject };
      e.total += t.avgScore;
      e.count += 1;
      allTopics.set(t.topic, e);
    });
  });
  return Array.from(allTopics.entries())
    .map(([topic, d]) => ({ topic, avg: Math.round(d.total / d.count), subject: d.subject }))
    .sort((a, b) => a.avg - b.avg);
}

export function getAISummary(student: Student): string {
  const weak = getWeakTopics(student.id);
  const weakest = weak.slice(0, 2).map(w => w.topic).join(" and ");
  const first = student.name.split(" ")[0];

  if (student.riskLevel === "Critical Support Needed") {
    return `${first} is struggling significantly this term. Scores are very low in ${weakest}, and there has been no strong recovery yet. Urgent support is needed — please speak with the class teacher and consider extra tutoring as soon as possible.`;
  }
  if (student.riskLevel === "At Risk") {
    if (student.trend === "declining") {
      return `${first}'s performance has been declining steadily this term. Early scores were much stronger, but recent results in ${weakest} show a clear downward trend. Without intervention, ${first} is at risk of failing the end-of-term exam. We recommend immediate remedial support and a parent-teacher check-in.`;
    }
    return `${first} is showing a decline this term, particularly in ${weakest}. Scores have been dropping across recent assessments. We recommend focused revision on weak topics and a check-in with the class teacher about remedial options.`;
  }
  if (student.riskLevel === "Monitor") {
    return `${first} is performing at an average level but inconsistently. Some topics like ${weakest} need more attention. Regular revision and focused practice will help strengthen performance before the end-of-term exam.`;
  }
  if (student.trend === "improving") {
    return `${first} is making real progress this term — scores are trending upward across subjects. ${weakest ? `There's still room to grow in ${weakest}, but the overall direction is very positive.` : "Keep it up."} The effort and any support provided are clearly paying off.`;
  }
  return `${first} is performing well and staying consistent across subjects. ${weakest ? `${weakest} could use a bit more attention, but overall performance is strong.` : "No weak areas detected."} Great work this term — keep it up.`;
}

export function getSupportTips(student: Student): string[] {
  const first = student.name.split(" ")[0];

  if (student.riskLevel === "Critical Support Needed") {
    return [
      `Arrange a meeting with ${first}'s class teacher this week`,
      "Set up at least 1 hour of supervised daily study at home",
      "Focus revision on the weakest topics shown above",
      "Consider hiring a private tutor, especially for Mathematics",
      "Be encouraging — avoid punishment for poor scores",
    ];
  }
  if (student.riskLevel === "At Risk") {
    return [
      `Help ${first} revise weak topics for 30 minutes each evening`,
      "Confirm that remedial class attendance is regular",
      "Ask the class teacher how participation has been in class",
      "Use textbook exercises to practise the topics flagged above",
      `Check ${first}'s homework completion each night`,
    ];
  }
  if (student.riskLevel === "Monitor") {
    return [
      "Encourage 30 minutes of focused revision daily",
      "Ask about any topics that feel difficult in class",
      "Check that homework is being completed on time",
      "Attend the next parent-teacher meeting for an update",
    ];
  }
  return [
    "Keep encouraging consistent study habits",
    "Celebrate the effort, not just the results",
    "Offer advanced materials if interest is high",
  ];
}

// ─────────────────────────────────────────────────────
// Parent Notifications — risk level changes & updates
// ─────────────────────────────────────────────────────
export interface ParentNotification {
  id: string;
  type: "risk_change" | "improvement" | "alert" | "info";
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export function getParentNotifications(studentId: string): ParentNotification[] {
  if (studentId === "s1") {
    return [
      {
        id: "n1",
        type: "risk_change",
        title: "Risk Level Changed: At Risk",
        message: "Joshua's risk level has moved from Monitor to At Risk after Quiz 2 results in Mathematics.",
        date: "Oct 28, 2025",
        read: false,
      },
      {
        id: "n2",
        type: "alert",
        title: "Score Drop in Biology",
        message: "Joshua scored 25% on Quiz 2 (Nutrition). This is significantly below his previous scores.",
        date: "Oct 20, 2025",
        read: false,
      },
      {
        id: "n3",
        type: "info",
        title: "Intervention Logged",
        message: "Mrs. Ekanem has scheduled extra tutorial sessions for Joshua in Mathematics every Wednesday.",
        date: "Oct 15, 2025",
        read: true,
      },
      {
        id: "n4",
        type: "alert",
        title: "Performance Declining",
        message: "Joshua's Pulse Score dropped from 52 to 38 over the last 3 assessments. Immediate support recommended.",
        date: "Oct 10, 2025",
        read: true,
      },
    ];
  }
  if (studentId === "s4") {
    return [
      {
        id: "n1",
        type: "improvement",
        title: "Risk Level Improved: On Track",
        message: "Peace has moved from Monitor to On Track! Her scores are trending upward across all subjects.",
        date: "Oct 28, 2025",
        read: false,
      },
      {
        id: "n2",
        type: "improvement",
        title: "Score Improvement in Biology",
        message: "Peace scored 75% on her latest Biology quiz — up from 55% on the previous one.",
        date: "Oct 22, 2025",
        read: true,
      },
      {
        id: "n3",
        type: "info",
        title: "Peer Support Working Well",
        message: "Mrs. Ekanem reports that the peer support pairing with Sandra Asuquo is showing strong results.",
        date: "Oct 10, 2025",
        read: true,
      },
    ];
  }
  return [
    {
      id: "n1",
      type: "info",
      title: "Term Report Available",
      message: "Your child's 1st Term continuous assessment summary is now available.",
      date: "Oct 30, 2025",
      read: false,
    },
  ];
}

// ─────────────────────────────────────────────────────
// Pulse Score, risk level, trend and average are calculated from the
// recorded scores above — never typed in by hand.
// ─────────────────────────────────────────────────────
export const students: Student[] = studentRecords.map(s => {
  const points = scores
    .filter(sc => sc.studentId === s.id)
    .map(sc => {
      const a = assessments.find(x => x.id === sc.assessmentId)!;
      return { date: a.date, percentage: Math.round((sc.score / a.maxScore) * 100), topic: a.topic };
    });
  const firstIntervention = interventions
    .filter(i => i.studentId === s.id)
    .map(i => i.date)
    .sort()[0];
  return { ...s, ...computePulse(points, firstIntervention) };
});
