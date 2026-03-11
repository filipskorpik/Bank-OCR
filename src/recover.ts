import { isValidChecksum } from "./checksum";
import {
  getAlternativesForDigit,
  getAlternativesForPattern,
} from "./digitAlternatives";

export type RecoverResult = {
  accountNumber: string;
  status: "OK" | "AMB" | "ILL";
  alternatives?: string[];
};

/**
 * Attempts to recover ERR/ILL numbers by changing one digit (one pipe/underscore mutation).
 * Returns the best guess or AMB/ILL if ambiguous or unrecoverable.
 */
export function recover(
  accountNumber: string,
  entryLines: [string, string, string],
  status: "ERR" | "ILL"
): RecoverResult {
  const CHARS_PER_DIGIT = 3;
  const DIGITS_PER_ENTRY = 9;

  const alternativesPerPosition: string[][] = [];
  for (let i = 0; i < DIGITS_PER_ENTRY; i++) {
    const digit = accountNumber[i] ?? "?";
    let alts: string[];

    if (digit === "?") {
      const start = i * CHARS_PER_DIGIT;
      const end = start + CHARS_PER_DIGIT;
      const row0 = (entryLines[0] ?? "").slice(start, end);
      const row1 = (entryLines[1] ?? "").slice(start, end);
      const row2 = (entryLines[2] ?? "").slice(start, end);
      alts = getAlternativesForPattern([row0, row1, row2]);
    } else {
      alts = getAlternativesForDigit(digit);
      alts = [digit, ...alts];
    }

    alternativesPerPosition.push(alts);
  }

  const candidates = new Set<string>();
  for (let pos = 0; pos < DIGITS_PER_ENTRY; pos++) {
    for (const alt of alternativesPerPosition[pos]) {
      if (alt === (accountNumber[pos] ?? "?")) continue;
      const candidate =
        accountNumber.slice(0, pos) + alt + accountNumber.slice(pos + 1);
      if (!candidate.includes("?") && isValidChecksum(candidate)) {
        candidates.add(candidate);
      }
    }
  }

  const sorted = [...candidates].sort();
  if (sorted.length === 0) {
    return { accountNumber, status: "ILL" };
  }
  if (sorted.length === 1) {
    return { accountNumber: sorted[0], status: "OK" };
  }
  return {
    accountNumber,
    status: "AMB",
    alternatives: sorted,
  };
}
