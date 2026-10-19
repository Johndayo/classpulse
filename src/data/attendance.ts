import { useSyncExternalStore } from "react";
import { students } from "@/data/mockData";

export type AttendanceStatus = "present" | "absent" | "late";

export interface AttendanceDay {
  date: string; // ISO date
  statuses: Record<string, AttendanceStatus>; // studentId -> status
  source: "seed" | "register-photo";
}

// Demo history: 15 school days (Mon–Fri) in October 2025. Students with weaker
// Pulse Scores miss more days, so the link between attendance and risk is visible.
function seedDays(): AttendanceDay[] {
  const days: AttendanceDay[] = [];
  const d = new Date("2025-10-06");
  while (days.length < 15) {
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      const iso = d.toISOString().slice(0, 10);
      const statuses: Record<string, AttendanceStatus> = {};
      students.forEach((s, si) => {
        const absenceChance = s.pulseScore < 40 ? 0.3 : s.pulseScore < 55 ? 0.18 : s.pulseScore < 70 ? 0.08 : 0.02;
        // Deterministic pseudo-random per student/day so the demo is stable.
        const r = ((si + 1) * 9301 + days.length * 49297) % 233280 / 233280;
        statuses[s.id] = r < absenceChance ? "absent" : r < absenceChance + 0.05 ? "late" : "present";
      });
      days.push({ date: iso, statuses, source: "seed" });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

let days: AttendanceDay[] = seedDays();
const listeners = new Set<() => void>();

export function saveAttendanceDay(day: AttendanceDay) {
  days = [...days.filter(d => d.date !== day.date), day].sort((a, b) => a.date.localeCompare(b.date));
  listeners.forEach(l => l());
}

export function useAttendanceDays() {
  return useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb); },
    () => days,
  );
}

export function summarizeAttendance(all: AttendanceDay[], studentId: string) {
  const recs = all.map(d => ({ date: d.date, status: d.statuses[studentId] })).filter(r => r.status);
  const present = recs.filter(r => r.status !== "absent").length;
  return {
    rate: recs.length ? Math.round((present / recs.length) * 100) : 0,
    absences: recs.filter(r => r.status === "absent").length,
    lates: recs.filter(r => r.status === "late").length,
    total: recs.length,
    recent: recs.slice(-10),
  };
}

/** Simulated AI read of a paper register: returns a draft the teacher reviews. */
export function simulateRegisterExtraction(): Record<string, AttendanceStatus> {
  const out: Record<string, AttendanceStatus> = {};
  students.forEach(s => {
    const r = Math.random();
    const absenceChance = s.pulseScore < 40 ? 0.3 : s.pulseScore < 55 ? 0.15 : 0.04;
    out[s.id] = r < absenceChance ? "absent" : r < absenceChance + 0.05 ? "late" : "present";
  });
  return out;
}
