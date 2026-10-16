import { describe, expect, it } from "vitest";
import { getLatestTermChange, getStudentTermComparison } from "@/data/mockData";

describe("parent term comparison", () => {
  it("shows Joshua's term averages and the change from the previous term", () => {
    const terms = getStudentTermComparison("s1");

    expect(terms.map(({ average }) => average)).toEqual([63, 58, 55, 44]);
    expect(terms.map(({ term }) => term)).toEqual(["1st Term", "2nd Term", "3rd Term", "1st Term"]);
    expect(terms.at(-1)?.session).toBe("2025/2026");
    expect(getLatestTermChange(terms)).toBe(-11);
  });

  it("returns no change when fewer than two terms are available", () => {
    expect(getLatestTermChange([])).toBeNull();
    expect(getLatestTermChange([{ session: "2025/2026", term: "1st Term", average: 44, isCurrent: true }])).toBeNull();
  });
});