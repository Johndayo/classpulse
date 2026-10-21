/** Roster helpers for class setup. Pure functions so they can be tested. */

export function tidyName(raw: string): string {
  return raw
    .replace(/^\s*\d+[.)]?\s*/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/(^|[\s'-])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());
}

/** Split pasted text into names: one per line (commas also accepted). */
export function parsePastedNames(text: string): string[] {
  return text.split(/[\n,;]+/).map(tidyName).filter(Boolean);
}

export const nameKey = (n: string) => n.trim().toLowerCase().replace(/\s+/g, " ");

/** Indices of rows whose name repeats an earlier row. */
export function duplicateIndices(names: string[]): Set<number> {
  const seen = new Set<string>();
  const dups = new Set<number>();
  names.forEach((n, i) => {
    const k = nameKey(n);
    if (!k) return;
    if (seen.has(k)) dups.add(i);
    seen.add(k);
  });
  return dups;
}

export function validateClassName(name: string): string | null {
  const t = name.trim();
  if (!t) return "Please enter a class name.";
  if (t.length > 60) return "Keep the class name under 60 characters.";
  return null;
}
