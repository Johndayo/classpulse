// Pulse Score engine: turns a student's recorded Continuous Assessment results
// into a 0–100 academic health score, a risk level and a trend direction.

export type RiskLevel = "On Track" | "Monitor" | "At Risk" | "Critical Support Needed";
export type Trend = "improving" | "stable" | "declining";

export interface ScorePoint {
  date: string; // ISO date, used for ordering and intervention follow-up
  percentage: number; // 0–100
  topic: string;
}

export interface PulseResult {
  pulseScore: number;
  riskLevel: RiskLevel;
  trend: Trend;
  averageScore: number;
}

export const PASS_MARK = 50;

// Weights for the five Pulse Score ingredients (sum to 1).
export const WEIGHTS = {
  recent: 0.5, // last 3 assessments
  trend: 0.2, // direction of travel
  topicSpread: 0.2, // share of topics at or above pass mark
  consistency: 0.1, // how steady the scores are
} as const;

const clamp = (n: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, n));
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

/** Least-squares slope in percentage points per assessment. */
export function slope(values: number[]): number {
  const n = values.length;
  if (n < 2) return 0;
  const xMean = (n - 1) / 2;
  const yMean = mean(values);
  let num = 0;
  let den = 0;
  values.forEach((y, x) => {
    num += (x - xMean) * (y - yMean);
    den += (x - xMean) ** 2;
  });
  return num / den;
}

export function trendFromSlope(s: number): Trend {
  if (s >= 1.5) return "improving";
  if (s <= -1.5) return "declining";
  return "stable";
}

export function riskFromPulse(pulse: number): RiskLevel {
  if (pulse >= 70) return "On Track";
  if (pulse >= 55) return "Monitor";
  if (pulse >= 40) return "At Risk";
  return "Critical Support Needed";
}

/** Escalate persistent, current low scores even when earlier high marks inflate the average. */
export function riskFromPerformance(pulse: number, recentScores: number[], direction: Trend): RiskLevel {
  const recent = recentScores.slice(-3);
  const recentAverage = mean(recent);
  const failingStreak = recent.filter(score => score < PASS_MARK).length;

  if (recent.length === 3 && recentAverage < 40 && failingStreak === 3 && direction === "declining") {
    return "Critical Support Needed";
  }
  return riskFromPulse(pulse);
}

export function computePulse(points: ScorePoint[], firstInterventionDate?: string): PulseResult {
  if (points.length === 0) {
    return { pulseScore: 0, riskLevel: "Monitor", trend: "stable", averageScore: 0 };
  }
  const ordered = [...points].sort((a, b) => a.date.localeCompare(b.date));
  const pcts = ordered.map(p => p.percentage);

  const averageScore = Math.round(mean(pcts));
  const recent = mean(pcts.slice(-3));
  const s = slope(pcts);
  const trendScore = clamp(50 + s * 5);

  const byTopic = new Map<string, number[]>();
  ordered.forEach(p => byTopic.set(p.topic, [...(byTopic.get(p.topic) ?? []), p.percentage]));
  const topicAvgs = [...byTopic.values()].map(mean);
  const topicSpread = (topicAvgs.filter(a => a >= PASS_MARK).length / topicAvgs.length) * 100;

  const sd = Math.sqrt(mean(pcts.map(p => (p - mean(pcts)) ** 2)));
  const consistency = clamp(100 - sd * 3);

  let pulse =
    recent * WEIGHTS.recent +
    trendScore * WEIGHTS.trend +
    topicSpread * WEIGHTS.topicSpread +
    consistency * WEIGHTS.consistency;

  // Post-intervention change: reward recovery, penalise no improvement after support.
  if (firstInterventionDate) {
    const before = ordered.filter(p => p.date < firstInterventionDate).map(p => p.percentage);
    const after = ordered.filter(p => p.date >= firstInterventionDate).map(p => p.percentage);
    if (before.length && after.length) {
      pulse += clamp((mean(after) - mean(before)) / 4, -5, 10);
    }
  }

  const pulseScore = Math.round(clamp(pulse));
  const trend = trendFromSlope(s);
  return { pulseScore, riskLevel: riskFromPerformance(pulseScore, pcts, trend), trend, averageScore };
}
