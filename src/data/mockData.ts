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

export const schoolInfo = {
  name: "Bright Future College, Calabar",
  session: "2025/2026 Academic Session",
  term: "1st Term",
  className: "SS2 Science",
  classTeacher: "Mrs. Ekanem",
};

// 12 students per seed spec with correct names and patterns
export const students: Student[] = [
  // DECLINING — Joshua Ekanem (At Risk)
  { id: "s1", name: "Joshua Ekanem", gender: "M", admissionNo: "BFC/2024/001", pulseScore: 42, riskLevel: "At Risk", averageScore: 46, trend: "declining", parentName: "Mr. Ekanem Bassey", parentPhone: "0803-456-7890" },
  // CRITICAL — Miriam Bassey
  { id: "s2", name: "Miriam Bassey", gender: "F", admissionNo: "BFC/2024/002", pulseScore: 28, riskLevel: "Critical Support Needed", averageScore: 31, trend: "declining", parentName: "Mrs. Bassey Arit", parentPhone: "0806-321-4567" },
  // STABLE STRONG — Daniel Effiong (On Track)
  { id: "s3", name: "Daniel Effiong", gender: "M", admissionNo: "BFC/2024/003", pulseScore: 88, riskLevel: "On Track", averageScore: 85, trend: "stable", parentName: "Mr. Effiong Okon", parentPhone: "0805-111-2233" },
  // IMPROVING — Peace Archibong (Monitor → On Track)
  { id: "s4", name: "Peace Archibong", gender: "F", admissionNo: "BFC/2024/004", pulseScore: 71, riskLevel: "On Track", averageScore: 67, trend: "improving", parentName: "Mrs. Archibong Eno", parentPhone: "0807-222-3344" },
  // On Track
  { id: "s5", name: "Esther Duke", gender: "F", admissionNo: "BFC/2024/005", pulseScore: 82, riskLevel: "On Track", averageScore: 79, trend: "stable", parentName: "Mr. Duke Effiong", parentPhone: "0802-333-4455" },
  // Monitor
  { id: "s6", name: "David Otu", gender: "M", admissionNo: "BFC/2024/006", pulseScore: 58, riskLevel: "Monitor", averageScore: 55, trend: "stable", parentName: "Mrs. Otu Grace", parentPhone: "0809-444-5566" },
  // On Track
  { id: "s7", name: "Sandra Asuquo", gender: "F", admissionNo: "BFC/2024/007", pulseScore: 85, riskLevel: "On Track", averageScore: 82, trend: "improving", parentName: "Mr. Asuquo Ita", parentPhone: "0814-555-6677" },
  // At Risk
  { id: "s8", name: "Michael Edet", gender: "M", admissionNo: "BFC/2024/008", pulseScore: 39, riskLevel: "At Risk", averageScore: 40, trend: "declining", parentName: "Mr. Edet Okon", parentPhone: "0810-666-7788" },
  // Monitor
  { id: "s9", name: "Anita Okon", gender: "F", admissionNo: "BFC/2024/009", pulseScore: 62, riskLevel: "Monitor", averageScore: 59, trend: "stable", parentName: "Mrs. Okon Emem", parentPhone: "0808-777-8899" },
  // At Risk
  { id: "s10", name: "Emmanuel Ita", gender: "M", admissionNo: "BFC/2024/010", pulseScore: 44, riskLevel: "At Risk", averageScore: 43, trend: "declining", parentName: "Mr. Ita Sunday", parentPhone: "0813-888-9900" },
  // Monitor
  { id: "s11", name: "Favour James", gender: "F", admissionNo: "BFC/2024/011", pulseScore: 63, riskLevel: "Monitor", averageScore: 60, trend: "stable", parentName: "Pastor James Udo", parentPhone: "0811-999-0011" },
  // Critical Support Needed
  { id: "s12", name: "Kelvin Essien", gender: "M", admissionNo: "BFC/2024/012", pulseScore: 25, riskLevel: "Critical Support Needed", averageScore: 28, trend: "declining", parentName: "Mr. Essien Etim", parentPhone: "0815-000-1122" },
];

// Risk distribution: On Track 4, Monitor 3, At Risk 3, Critical 2

export const assessments: Assessment[] = [
  // Mathematics
  { id: "a1", title: "Quiz 1", subject: "Mathematics", topic: "Algebraic Expressions", date: "2025-09-15", term: "1st Term", maxScore: 20 },
  { id: "a2", title: "Quiz 2", subject: "Mathematics", topic: "Word Problems", date: "2025-10-06", term: "1st Term", maxScore: 20 },
  { id: "a3", title: "Mid-Term Test", subject: "Mathematics", topic: "Geometry", date: "2025-10-20", term: "1st Term", maxScore: 40 },
  // English Language
  { id: "a4", title: "Class Test", subject: "English Language", topic: "Comprehension", date: "2025-09-18", term: "1st Term", maxScore: 20 },
  { id: "a5", title: "Quiz 1", subject: "English Language", topic: "Summary Writing", date: "2025-10-10", term: "1st Term", maxScore: 20 },
  // Biology
  { id: "a6", title: "Quiz 1", subject: "Biology", topic: "Cell Structure", date: "2025-09-22", term: "1st Term", maxScore: 20 },
  { id: "a7", title: "Class Test", subject: "Biology", topic: "Nutrition", date: "2025-10-15", term: "1st Term", maxScore: 20 },
];

export const scores: Score[] = [
  // s1 - Joshua Ekanem — DECLINING (68→59→47 pattern in Math)
  { studentId: "s1", assessmentId: "a1", score: 14 }, // 70%
  { studentId: "s1", assessmentId: "a2", score: 12 }, // 60%
  { studentId: "s1", assessmentId: "a3", score: 19 }, // 47%
  { studentId: "s1", assessmentId: "a4", score: 10 }, // 50%
  { studentId: "s1", assessmentId: "a5", score: 9 },  // 45%
  { studentId: "s1", assessmentId: "a6", score: 10 }, // 50%
  { studentId: "s1", assessmentId: "a7", score: 8 },  // 40%

  // s2 - Miriam Bassey — CRITICAL (low across all)
  { studentId: "s2", assessmentId: "a1", score: 7 },  // 35%
  { studentId: "s2", assessmentId: "a2", score: 5 },  // 25%
  { studentId: "s2", assessmentId: "a3", score: 10 }, // 25%
  { studentId: "s2", assessmentId: "a4", score: 6 },  // 30%
  { studentId: "s2", assessmentId: "a5", score: 7 },  // 35%
  { studentId: "s2", assessmentId: "a6", score: 6 },  // 30%
  { studentId: "s2", assessmentId: "a7", score: 7 },  // 35%

  // s3 - Daniel Effiong — STABLE STRONG
  { studentId: "s3", assessmentId: "a1", score: 18 }, // 90%
  { studentId: "s3", assessmentId: "a2", score: 17 }, // 85%
  { studentId: "s3", assessmentId: "a3", score: 34 }, // 85%
  { studentId: "s3", assessmentId: "a4", score: 17 }, // 85%
  { studentId: "s3", assessmentId: "a5", score: 16 }, // 80%
  { studentId: "s3", assessmentId: "a6", score: 18 }, // 90%
  { studentId: "s3", assessmentId: "a7", score: 17 }, // 85%

  // s4 - Peace Archibong — IMPROVING (42→55→69 pattern)
  { studentId: "s4", assessmentId: "a1", score: 8 },  // 40%
  { studentId: "s4", assessmentId: "a2", score: 11 }, // 55%
  { studentId: "s4", assessmentId: "a3", score: 28 }, // 70%
  { studentId: "s4", assessmentId: "a4", score: 10 }, // 50%
  { studentId: "s4", assessmentId: "a5", score: 13 }, // 65%
  { studentId: "s4", assessmentId: "a6", score: 12 }, // 60%
  { studentId: "s4", assessmentId: "a7", score: 16 }, // 80%

  // s5 - Esther Duke — On Track, stable high
  { studentId: "s5", assessmentId: "a1", score: 16 },
  { studentId: "s5", assessmentId: "a2", score: 16 },
  { studentId: "s5", assessmentId: "a3", score: 32 },
  { studentId: "s5", assessmentId: "a4", score: 16 },
  { studentId: "s5", assessmentId: "a5", score: 15 },
  { studentId: "s5", assessmentId: "a6", score: 16 },
  { studentId: "s5", assessmentId: "a7", score: 16 },

  // s6 - David Otu — Monitor, middling
  { studentId: "s6", assessmentId: "a1", score: 11 },
  { studentId: "s6", assessmentId: "a2", score: 11 },
  { studentId: "s6", assessmentId: "a3", score: 22 },
  { studentId: "s6", assessmentId: "a4", score: 11 },
  { studentId: "s6", assessmentId: "a5", score: 10 },
  { studentId: "s6", assessmentId: "a6", score: 12 },
  { studentId: "s6", assessmentId: "a7", score: 11 },

  // s7 - Sandra Asuquo — On Track, improving
  { studentId: "s7", assessmentId: "a1", score: 15 },
  { studentId: "s7", assessmentId: "a2", score: 17 },
  { studentId: "s7", assessmentId: "a3", score: 34 },
  { studentId: "s7", assessmentId: "a4", score: 16 },
  { studentId: "s7", assessmentId: "a5", score: 17 },
  { studentId: "s7", assessmentId: "a6", score: 16 },
  { studentId: "s7", assessmentId: "a7", score: 17 },

  // s8 - Michael Edet — At Risk, declining
  { studentId: "s8", assessmentId: "a1", score: 10 },
  { studentId: "s8", assessmentId: "a2", score: 8 },
  { studentId: "s8", assessmentId: "a3", score: 14 },
  { studentId: "s8", assessmentId: "a4", score: 8 },
  { studentId: "s8", assessmentId: "a5", score: 7 },
  { studentId: "s8", assessmentId: "a6", score: 9 },
  { studentId: "s8", assessmentId: "a7", score: 7 },

  // s9 - Anita Okon — Monitor
  { studentId: "s9", assessmentId: "a1", score: 12 },
  { studentId: "s9", assessmentId: "a2", score: 12 },
  { studentId: "s9", assessmentId: "a3", score: 24 },
  { studentId: "s9", assessmentId: "a4", score: 12 },
  { studentId: "s9", assessmentId: "a5", score: 11 },
  { studentId: "s9", assessmentId: "a6", score: 12 },
  { studentId: "s9", assessmentId: "a7", score: 12 },

  // s10 - Emmanuel Ita — At Risk, declining
  { studentId: "s10", assessmentId: "a1", score: 10 },
  { studentId: "s10", assessmentId: "a2", score: 8 },
  { studentId: "s10", assessmentId: "a3", score: 15 },
  { studentId: "s10", assessmentId: "a4", score: 9 },
  { studentId: "s10", assessmentId: "a5", score: 8 },
  { studentId: "s10", assessmentId: "a6", score: 10 },
  { studentId: "s10", assessmentId: "a7", score: 7 },

  // s11 - Favour James — Monitor
  { studentId: "s11", assessmentId: "a1", score: 12 },
  { studentId: "s11", assessmentId: "a2", score: 12 },
  { studentId: "s11", assessmentId: "a3", score: 24 },
  { studentId: "s11", assessmentId: "a4", score: 12 },
  { studentId: "s11", assessmentId: "a5", score: 12 },
  { studentId: "s11", assessmentId: "a6", score: 13 },
  { studentId: "s11", assessmentId: "a7", score: 12 },

  // s12 - Kelvin Essien — Critical, very low
  { studentId: "s12", assessmentId: "a1", score: 6 },
  { studentId: "s12", assessmentId: "a2", score: 4 },
  { studentId: "s12", assessmentId: "a3", score: 8 },
  { studentId: "s12", assessmentId: "a4", score: 5 },
  { studentId: "s12", assessmentId: "a5", score: 6 },
  { studentId: "s12", assessmentId: "a6", score: 5 },
  { studentId: "s12", assessmentId: "a7", score: 6 },
];

export const interventions: Intervention[] = [
  {
    id: "i1",
    studentId: "s1",
    date: "2025-10-08",
    type: "Remedial Class",
    note: "Enrolled Joshua in after-school Mathematics remedial sessions focusing on Algebraic Expressions. He will attend Tuesdays and Thursdays for 4 weeks.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-05",
    outcome: "Slight improvement in class participation but scores still declining. Continue remedial.",
  },
  {
    id: "i2",
    studentId: "s1",
    date: "2025-10-22",
    type: "Parent Follow-up",
    note: "Called Joshua's father to discuss declining Mathematics performance. Father agreed to supervise 30 minutes of daily revision at home.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-08",
  },
  {
    id: "i3",
    studentId: "s2",
    date: "2025-10-15",
    type: "Extra Tutoring",
    note: "Paired Miriam with Daniel Effiong for peer-assisted learning in Mathematics and English. Scheduled 3 sessions per week during break time.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-11-12",
    outcome: "Miriam's confidence has improved but scores remain very low. Recommend formal tutoring.",
  },
  {
    id: "i4",
    studentId: "s4",
    date: "2025-09-25",
    type: "Revision Assignment",
    note: "Gave Peace additional practice worksheets on Algebraic Expressions after she scored 40% on Quiz 1. Scheduled check-in after Mid-Term.",
    teacher: "Mrs. Ekanem",
    followUpDate: "2025-10-21",
    outcome: "Peace improved from 40% to 70% in Mathematics Mid-Term. Intervention is working well.",
  },
  {
    id: "i5",
    studentId: "s12",
    date: "2025-10-20",
    type: "Parent Follow-up",
    note: "Invited Kelvin's parents for a meeting. Discussed critical performance across all subjects. Parents agreed to engage a private tutor.",
    teacher: "Mrs. Ekanem",
  },
];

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
  return assessments.map(a => {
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
  return assessments.map(a => {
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
  return assessments.map(a => {
    const assScores = scores.filter(s => s.assessmentId === a.id);
    const avg = assScores.reduce((sum, s) => sum + (s.score / a.maxScore) * 100, 0) / assScores.length;
    return {
      name: `${a.title}`,
      fullName: `${a.title} — ${a.subject}`,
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

  if (student.riskLevel === "Critical Support Needed") {
    return `${student.name.split(" ")[0]} needs urgent academic support. Performance is very low across multiple subjects, especially in ${weakest}. Immediate action is needed — extra tutoring, close monitoring, and a meeting with the class teacher are strongly recommended.`;
  }
  if (student.riskLevel === "At Risk") {
    return `${student.name.split(" ")[0]} is showing a decline in performance this term, especially in ${weakest}. Extra revision and follow-up on the teacher's remedial exercise is recommended this week. Speaking with the class teacher about additional support options would help.`;
  }
  if (student.riskLevel === "Monitor") {
    return `${student.name.split(" ")[0]} is performing at an average level but needs to strengthen ${weakest}. Consistent daily revision and focused practice on weak topics will help improve performance before the end-of-term exam.`;
  }
  if (student.trend === "improving") {
    return `${student.name.split(" ")[0]} is showing good improvement this term. ${weakest ? `Some areas to keep working on include ${weakest}.` : ""} Keep encouraging the positive study habits that are driving this progress.`;
  }
  return `${student.name.split(" ")[0]} is performing well and on track this term. ${weakest ? `Minor areas to strengthen include ${weakest}.` : "No significant weak areas detected."} Keep up the consistent effort.`;
}

export function getSupportTips(student: Student): string[] {
  if (student.riskLevel === "Critical Support Needed") {
    return [
      "Schedule a meeting with the class teacher this week",
      "Create a daily supervised study timetable — at least 1 hour of focused revision",
      "Focus revision on the weakest topics shown above",
      "Consider engaging a private tutor, especially for Mathematics",
      "Encourage and motivate — avoid punishing poor results",
    ];
  }
  if (student.riskLevel === "At Risk") {
    return [
      "Encourage 30 minutes of guided revision in the weakest topics this week",
      "Confirm that remedial class attendance is regular",
      "Ask the class teacher about the student's classroom participation",
      "Help your child practise with textbook exercises on weak topics",
    ];
  }
  if (student.riskLevel === "Monitor") {
    return [
      "Encourage 30 minutes of daily revision",
      "Ask your child to practise exercises on weak topics",
      "Check homework completion regularly",
      "Attend the next parent-teacher meeting for an update",
    ];
  }
  return [
    "Continue encouraging good study habits",
    "Celebrate effort and consistency",
    "Explore advanced practice materials if your child shows interest",
  ];
}
