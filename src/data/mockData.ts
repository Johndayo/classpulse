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
}

export interface TopicPerformance {
  topic: string;
  subject: string;
  avgScore: number;
  maxScore: number;
}

export const schoolInfo = {
  name: "Bright Future College, Calabar",
  session: "2025/2026",
  term: "1st Term",
  className: "SS2 Science",
};

export const students: Student[] = [
  { id: "s1", name: "Adebayo Oluwaseun", gender: "M", admissionNo: "BFC/2024/001", pulseScore: 82, riskLevel: "On Track", averageScore: 78, trend: "stable", parentName: "Mr. Adebayo Kunle", parentPhone: "0803-XXX-XXXX" },
  { id: "s2", name: "Okonkwo Chidinma", gender: "F", admissionNo: "BFC/2024/002", pulseScore: 91, riskLevel: "On Track", averageScore: 88, trend: "improving", parentName: "Mrs. Okonkwo Ngozi", parentPhone: "0806-XXX-XXXX" },
  { id: "s3", name: "Ibrahim Fatima", gender: "F", admissionNo: "BFC/2024/003", pulseScore: 45, riskLevel: "At Risk", averageScore: 42, trend: "declining", parentName: "Alhaji Ibrahim Musa", parentPhone: "0805-XXX-XXXX" },
  { id: "s4", name: "Eze Chukwuemeka", gender: "M", admissionNo: "BFC/2024/004", pulseScore: 73, riskLevel: "Monitor", averageScore: 68, trend: "stable", parentName: "Chief Eze Obiora", parentPhone: "0807-XXX-XXXX" },
  { id: "s5", name: "Afolabi Temitope", gender: "F", admissionNo: "BFC/2024/005", pulseScore: 88, riskLevel: "On Track", averageScore: 85, trend: "improving", parentName: "Mrs. Afolabi Funke", parentPhone: "0802-XXX-XXXX" },
  { id: "s6", name: "Okoro Emmanuel", gender: "M", admissionNo: "BFC/2024/006", pulseScore: 35, riskLevel: "Critical Support Needed", averageScore: 33, trend: "declining", parentName: "Mr. Okoro Patrick", parentPhone: "0809-XXX-XXXX" },
  { id: "s7", name: "Balogun Ayodeji", gender: "M", admissionNo: "BFC/2024/007", pulseScore: 76, riskLevel: "On Track", averageScore: 72, trend: "stable", parentName: "Mrs. Balogun Shade", parentPhone: "0814-XXX-XXXX" },
  { id: "s8", name: "Nwankwo Amarachi", gender: "F", admissionNo: "BFC/2024/008", pulseScore: 60, riskLevel: "Monitor", averageScore: 58, trend: "declining", parentName: "Mr. Nwankwo Ike", parentPhone: "0810-XXX-XXXX" },
  { id: "s9", name: "Yusuf Abdulrahman", gender: "M", admissionNo: "BFC/2024/009", pulseScore: 85, riskLevel: "On Track", averageScore: 80, trend: "improving", parentName: "Alhaji Yusuf Hassan", parentPhone: "0808-XXX-XXXX" },
  { id: "s10", name: "Adekunle Blessing", gender: "F", admissionNo: "BFC/2024/010", pulseScore: 70, riskLevel: "Monitor", averageScore: 65, trend: "stable", parentName: "Pastor Adekunle Tunde", parentPhone: "0813-XXX-XXXX" },
  { id: "s11", name: "Ogundele Femi", gender: "M", admissionNo: "BFC/2024/011", pulseScore: 55, riskLevel: "At Risk", averageScore: 50, trend: "declining", parentName: "Mr. Ogundele Wale", parentPhone: "0811-XXX-XXXX" },
  { id: "s12", name: "Ekanem Ifiok", gender: "M", admissionNo: "BFC/2024/012", pulseScore: 79, riskLevel: "On Track", averageScore: 75, trend: "stable", parentName: "Mrs. Ekanem Arit", parentPhone: "0815-XXX-XXXX" },
];

export const assessments: Assessment[] = [
  { id: "a1", title: "Class Test 1", subject: "Mathematics", topic: "Algebraic Expressions", date: "2025-09-15", term: "1st Term", maxScore: 20 },
  { id: "a2", title: "Quiz 1", subject: "English", topic: "Comprehension", date: "2025-09-18", term: "1st Term", maxScore: 10 },
  { id: "a3", title: "Class Test 1", subject: "Biology", topic: "Cell Structure", date: "2025-09-22", term: "1st Term", maxScore: 20 },
  { id: "a4", title: "Assignment 1", subject: "Mathematics", topic: "Quadratic Equations", date: "2025-10-02", term: "1st Term", maxScore: 10 },
  { id: "a5", title: "Mid-Term Test", subject: "Mathematics", topic: "Algebraic Expressions", date: "2025-10-14", term: "1st Term", maxScore: 40 },
  { id: "a6", title: "Mid-Term Test", subject: "English", topic: "Essay Writing", date: "2025-10-16", term: "1st Term", maxScore: 40 },
  { id: "a7", title: "Mid-Term Test", subject: "Biology", topic: "Cell Division", date: "2025-10-18", term: "1st Term", maxScore: 40 },
  { id: "a8", title: "Class Test 2", subject: "Mathematics", topic: "Simultaneous Equations", date: "2025-11-05", term: "1st Term", maxScore: 20 },
];

export const scores: Score[] = [
  // s1 - Adebayo - stable good
  { studentId: "s1", assessmentId: "a1", score: 16 }, { studentId: "s1", assessmentId: "a2", score: 8 },
  { studentId: "s1", assessmentId: "a3", score: 15 }, { studentId: "s1", assessmentId: "a4", score: 7 },
  { studentId: "s1", assessmentId: "a5", score: 32 }, { studentId: "s1", assessmentId: "a6", score: 30 },
  { studentId: "s1", assessmentId: "a7", score: 31 }, { studentId: "s1", assessmentId: "a8", score: 15 },
  // s2 - Okonkwo - improving
  { studentId: "s2", assessmentId: "a1", score: 17 }, { studentId: "s2", assessmentId: "a2", score: 9 },
  { studentId: "s2", assessmentId: "a3", score: 18 }, { studentId: "s2", assessmentId: "a4", score: 9 },
  { studentId: "s2", assessmentId: "a5", score: 36 }, { studentId: "s2", assessmentId: "a6", score: 35 },
  { studentId: "s2", assessmentId: "a7", score: 37 }, { studentId: "s2", assessmentId: "a8", score: 18 },
  // s3 - Ibrahim Fatima - declining (AT RISK)
  { studentId: "s3", assessmentId: "a1", score: 12 }, { studentId: "s3", assessmentId: "a2", score: 5 },
  { studentId: "s3", assessmentId: "a3", score: 10 }, { studentId: "s3", assessmentId: "a4", score: 3 },
  { studentId: "s3", assessmentId: "a5", score: 16 }, { studentId: "s3", assessmentId: "a6", score: 18 },
  { studentId: "s3", assessmentId: "a7", score: 14 }, { studentId: "s3", assessmentId: "a8", score: 7 },
  // s4 - Eze - stable monitor
  { studentId: "s4", assessmentId: "a1", score: 14 }, { studentId: "s4", assessmentId: "a2", score: 7 },
  { studentId: "s4", assessmentId: "a3", score: 13 }, { studentId: "s4", assessmentId: "a4", score: 6 },
  { studentId: "s4", assessmentId: "a5", score: 27 }, { studentId: "s4", assessmentId: "a6", score: 26 },
  { studentId: "s4", assessmentId: "a7", score: 28 }, { studentId: "s4", assessmentId: "a8", score: 13 },
  // s5 - Afolabi - improving
  { studentId: "s5", assessmentId: "a1", score: 16 }, { studentId: "s5", assessmentId: "a2", score: 8 },
  { studentId: "s5", assessmentId: "a3", score: 17 }, { studentId: "s5", assessmentId: "a4", score: 8 },
  { studentId: "s5", assessmentId: "a5", score: 35 }, { studentId: "s5", assessmentId: "a6", score: 34 },
  { studentId: "s5", assessmentId: "a7", score: 36 }, { studentId: "s5", assessmentId: "a8", score: 17 },
  // s6 - Okoro - declining (CRITICAL)
  { studentId: "s6", assessmentId: "a1", score: 8 }, { studentId: "s6", assessmentId: "a2", score: 3 },
  { studentId: "s6", assessmentId: "a3", score: 7 }, { studentId: "s6", assessmentId: "a4", score: 2 },
  { studentId: "s6", assessmentId: "a5", score: 12 }, { studentId: "s6", assessmentId: "a6", score: 14 },
  { studentId: "s6", assessmentId: "a7", score: 10 }, { studentId: "s6", assessmentId: "a8", score: 5 },
  // s7 - Balogun - stable
  { studentId: "s7", assessmentId: "a1", score: 15 }, { studentId: "s7", assessmentId: "a2", score: 7 },
  { studentId: "s7", assessmentId: "a3", score: 14 }, { studentId: "s7", assessmentId: "a4", score: 7 },
  { studentId: "s7", assessmentId: "a5", score: 30 }, { studentId: "s7", assessmentId: "a6", score: 28 },
  { studentId: "s7", assessmentId: "a7", score: 29 }, { studentId: "s7", assessmentId: "a8", score: 14 },
  // s8 - Nwankwo - declining monitor
  { studentId: "s8", assessmentId: "a1", score: 13 }, { studentId: "s8", assessmentId: "a2", score: 6 },
  { studentId: "s8", assessmentId: "a3", score: 12 }, { studentId: "s8", assessmentId: "a4", score: 5 },
  { studentId: "s8", assessmentId: "a5", score: 22 }, { studentId: "s8", assessmentId: "a6", score: 24 },
  { studentId: "s8", assessmentId: "a7", score: 20 }, { studentId: "s8", assessmentId: "a8", score: 10 },
  // s9 - Yusuf - improving
  { studentId: "s9", assessmentId: "a1", score: 15 }, { studentId: "s9", assessmentId: "a2", score: 8 },
  { studentId: "s9", assessmentId: "a3", score: 16 }, { studentId: "s9", assessmentId: "a4", score: 8 },
  { studentId: "s9", assessmentId: "a5", score: 33 }, { studentId: "s9", assessmentId: "a6", score: 32 },
  { studentId: "s9", assessmentId: "a7", score: 34 }, { studentId: "s9", assessmentId: "a8", score: 16 },
  // s10 - Adekunle - stable monitor
  { studentId: "s10", assessmentId: "a1", score: 13 }, { studentId: "s10", assessmentId: "a2", score: 6 },
  { studentId: "s10", assessmentId: "a3", score: 13 }, { studentId: "s10", assessmentId: "a4", score: 6 },
  { studentId: "s10", assessmentId: "a5", score: 26 }, { studentId: "s10", assessmentId: "a6", score: 25 },
  { studentId: "s10", assessmentId: "a7", score: 26 }, { studentId: "s10", assessmentId: "a8", score: 12 },
  // s11 - Ogundele - declining AT RISK
  { studentId: "s11", assessmentId: "a1", score: 11 }, { studentId: "s11", assessmentId: "a2", score: 5 },
  { studentId: "s11", assessmentId: "a3", score: 10 }, { studentId: "s11", assessmentId: "a4", score: 4 },
  { studentId: "s11", assessmentId: "a5", score: 18 }, { studentId: "s11", assessmentId: "a6", score: 20 },
  { studentId: "s11", assessmentId: "a7", score: 17 }, { studentId: "s11", assessmentId: "a8", score: 8 },
  // s12 - Ekanem - stable good
  { studentId: "s12", assessmentId: "a1", score: 15 }, { studentId: "s12", assessmentId: "a2", score: 7 },
  { studentId: "s12", assessmentId: "a3", score: 15 }, { studentId: "s12", assessmentId: "a4", score: 7 },
  { studentId: "s12", assessmentId: "a5", score: 30 }, { studentId: "s12", assessmentId: "a6", score: 29 },
  { studentId: "s12", assessmentId: "a7", score: 31 }, { studentId: "s12", assessmentId: "a8", score: 15 },
];

export const interventions: Intervention[] = [
  { id: "i1", studentId: "s6", date: "2025-10-20", type: "Remedial Class", note: "Enrolled Emmanuel in after-school Mathematics remedial sessions. Focus on basic algebra fundamentals.", teacher: "Mrs. Adeyemi" },
  { id: "i2", studentId: "s3", date: "2025-10-25", type: "Parent Follow-up", note: "Called Fatima's father to discuss declining performance. Agreed to supervised study time at home.", teacher: "Mrs. Adeyemi" },
  { id: "i3", studentId: "s6", date: "2025-11-01", type: "Extra Tutoring", note: "Paired Emmanuel with Chidinma for peer-assisted learning in Biology.", teacher: "Mrs. Adeyemi" },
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
      fullName: `${a.title} (${a.subject})`,
      score: sc ? Math.round((sc.score / a.maxScore) * 100) : null,
      date: a.date,
    };
  }).filter(d => d.score !== null);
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
    return { name: a.title.substring(0, 10), subject: a.subject, average: Math.round(avg), date: a.date };
  });
}

export function getAISummary(student: Student): string {
  const weak = getWeakTopics(student.id);
  const weakest = weak.slice(0, 2).map(w => w.topic).join(" and ");
  
  if (student.riskLevel === "Critical Support Needed") {
    return `${student.name.split(" ")[0]} needs urgent academic support. Performance is significantly below class average, especially in ${weakest}. Immediate intervention with extra tutoring and close monitoring is strongly recommended. Please follow up with the class teacher this week.`;
  }
  if (student.riskLevel === "At Risk") {
    return `${student.name.split(" ")[0]}'s performance is declining and needs attention. Weak areas include ${weakest}. We recommend extra revision time at home and a conversation with the class teacher about additional support before the next assessment.`;
  }
  if (student.riskLevel === "Monitor") {
    return `${student.name.split(" ")[0]} is performing at an average level but could improve in ${weakest}. Consistent study habits and focused revision in weak topics will help maintain and improve performance this term.`;
  }
  return `${student.name.split(" ")[0]} is performing well this term. Keep encouraging consistent study habits. ${weakest ? `Minor areas to strengthen include ${weakest}.` : "No significant weak areas detected."}`;
}

export function getSupportTips(student: Student): string[] {
  if (student.riskLevel === "Critical Support Needed") {
    return [
      "Schedule a meeting with the class teacher immediately",
      "Create a daily supervised study timetable (minimum 1 hour)",
      "Focus revision on the weakest topics identified above",
      "Consider engaging a private tutor for Mathematics",
      "Encourage and motivate — avoid punishing poor results",
    ];
  }
  if (student.riskLevel === "At Risk") {
    return [
      "Speak with the class teacher about extra support options",
      "Encourage 45 minutes of focused revision daily",
      "Help your child review weak topics with textbook exercises",
      "Ask about remedial class opportunities at school",
    ];
  }
  if (student.riskLevel === "Monitor") {
    return [
      "Encourage 30 minutes of daily revision",
      "Ask your child to practise exercises on weak topics",
      "Check homework completion regularly",
      "Attend the next parent-teacher meeting",
    ];
  }
  return [
    "Continue encouraging good study habits",
    "Celebrate effort and consistency",
    "Explore advanced materials if your child shows interest",
  ];
}
