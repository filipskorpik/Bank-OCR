import { parseDigit } from "./digitMap";

/** Canonical 3x3 pattern per digit (9 chars: row0+row1+row2) */
const DIGIT_PATTERNS: Record<string, string> = {
  "0": " _ | ||_|",
  "1": "     |  |",
  "2": " _  _||_ ",
  "3": " _  _| _|",
  "4": "   |_|  |",
  "5": " _ |_  _|",
  "6": " _ |_ |_|",
  "7": " _   |  |",
  "8": " _ |_||_|",
  "9": " _ |_| _|",
};

const CHARS = [" ", "_", "|"] as const;

function patternToLines(pattern: string): [string, string, string] {
  return [
    pattern.slice(0, 3).padEnd(3, " "),
    pattern.slice(3, 6).padEnd(3, " "),
    pattern.slice(6, 9).padEnd(3, " "),
  ];
}

function mutateAt(pattern: string, index: number): string[] {
  const current = pattern[index] ?? " ";
  const results: string[] = [];
  for (const c of CHARS) {
    if (c !== current) {
      results.push(
        pattern.slice(0, index) + c + pattern.slice(index + 1)
      );
    }
  }
  return results;
}

function getValidDigitsFromPattern(pattern: string): Set<string> {
  const valid = new Set<string>();
  for (let i = 0; i < 9; i++) {
    for (const mutated of mutateAt(pattern, i)) {
      const lines = patternToLines(mutated);
      const digit = parseDigit(lines);
      if (digit !== "?") {
        valid.add(digit);
      }
    }
  }
  return valid;
}

/** Precomputed: digit -> set of alternative digits reachable by one mutation */
const ALTERNATIVES_CACHE: Record<string, string[]> = {};

function getAlternativesForDigitCached(digit: string): string[] {
  if (ALTERNATIVES_CACHE[digit]) {
    return ALTERNATIVES_CACHE[digit];
  }
  const pattern = DIGIT_PATTERNS[digit];
  if (!pattern) {
    ALTERNATIVES_CACHE[digit] = [];
    return [];
  }
  const valid = getValidDigitsFromPattern(pattern);
  valid.delete(digit);
  const result = [...valid].sort();
  ALTERNATIVES_CACHE[digit] = result;
  return result;
}

/**
 * Returns digits reachable from the given digit by adding/removing one pipe or underscore.
 * Excludes the original digit.
 */
export function getAlternativesForDigit(digit: string): string[] {
  if (digit === "?") return [];
  return getAlternativesForDigitCached(digit);
}

/**
 * For an illegible (?), returns all valid digits reachable by mutating the raw pattern.
 */
export function getAlternativesForPattern(
  lines: [string, string, string]
): string[] {
  const row0 = (lines[0] ?? "").padEnd(3, " ").slice(0, 3);
  const row1 = (lines[1] ?? "").padEnd(3, " ").slice(0, 3);
  const row2 = (lines[2] ?? "").padEnd(3, " ").slice(0, 3);
  const pattern = row0 + row1 + row2;
  const valid = getValidDigitsFromPattern(pattern);
  return [...valid].sort();
}
