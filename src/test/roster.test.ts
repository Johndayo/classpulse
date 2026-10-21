import { describe, it, expect } from "vitest";
import { parsePastedNames, duplicateIndices, validateClassName, tidyName } from "@/lib/roster";

describe("roster", () => {
  it("splits pasted names one per line and tidies them", () => {
    expect(parsePastedNames("1. amina OKAFOR\n\n2) daniel eze\n")).toEqual(["Amina Okafor", "Daniel Eze"]);
  });
  it("keeps hyphenated and apostrophe names capitalised", () => {
    expect(tidyName("ngozi adaeze-obi")).toBe("Ngozi Adaeze-Obi");
  });
  it("flags repeated names regardless of case or spacing", () => {
    expect([...duplicateIndices(["Grace Bello", "grace  bello", "Samuel James"])]).toEqual([1]);
  });
  it("rejects an empty class name", () => {
    expect(validateClassName("   ")).not.toBeNull();
    expect(validateClassName("SS2 Science")).toBeNull();
  });
});
