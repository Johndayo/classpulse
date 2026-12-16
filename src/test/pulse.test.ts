import { describe, it, expect } from "vitest";
import { computePulse, riskFromPulse, trendFromSlope, slope } from "@/lib/pulse";

const pts = (pcts: number[], topic = "Algebra") =>
  pcts.map((p, i) => ({ date: `2025-09-${String(10 + i).padStart(2, "0")}`, percentage: p, topic }));

describe("risk level thresholds", () => {
  it("70+ is On Track", () => expect(riskFromPulse(70)).toBe("On Track"));
  it("55–69 is Monitor", () => expect(riskFromPulse(55)).toBe("Monitor"));
  it("40–54 is At Risk", () => expect(riskFromPulse(40)).toBe("At Risk"));
  it("below 40 is Critical Support Needed", () => expect(riskFromPulse(39)).toBe("Critical Support Needed"));
});

describe("trend", () => {
  it("falling scores are declining", () => expect(trendFromSlope(slope([75, 65, 50, 40, 30]))).toBe("declining"));
  it("rising scores are improving", () => expect(trendFromSlope(slope([35, 45, 55, 65, 75]))).toBe("improving"));
  it("flat scores are stable", () => expect(trendFromSlope(slope([60, 61, 59, 60]))).toBe("stable"));
});

describe("computePulse", () => {
  it("steady high scores are On Track", () => {
    const r = computePulse(pts([88, 90, 86, 89]));
    expect(r.riskLevel).toBe("On Track");
    expect(r.averageScore).toBe(88);
  });
  it("persistently low scores need critical support", () => {
    expect(computePulse(pts([25, 20, 28, 22])).riskLevel).toBe("Critical Support Needed");
  });
  it("improvement after an intervention raises the score", () => {
    const p = pts([35, 38, 55, 65]);
    const without = computePulse(p).pulseScore;
    const withIntv = computePulse(p, "2025-09-12").pulseScore;
    expect(withIntv).toBeGreaterThan(without);
  });
  it("no scores gives 0", () => expect(computePulse([]).pulseScore).toBe(0));
  it("flags Joshua's repeated failing and declining latest scores for critical support", () => {
    const result = computePulse(pts([75, 65, 50, 40, 55, 40, 38, 45, 35, 30]));
    expect(result.trend).toBe("declining");
    expect(result.riskLevel).toBe("Critical Support Needed");
  });
  it("flags Michael's sustained decline below the pass mark for critical support", () => {
    const result = computePulse(pts([55, 50, 45, 35, 45, 40, 35, 40, 35, 30]));
    expect(result.trend).toBe("declining");
    expect(result.riskLevel).toBe("Critical Support Needed");
  });
  it("does not mark a student critical based only on low recent marks when scores are improving", () => {
    expect(computePulse(pts([30, 25, 20, 25, 30, 35, 38, 40, 42, 45])).riskLevel).not.toBe("Critical Support Needed");
  });
});
