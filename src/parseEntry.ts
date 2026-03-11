import { parseDigit } from "./digitMap";

const CHARS_PER_DIGIT = 3;
const DIGITS_PER_ENTRY = 9;

/**
 * Parses a single OCR entry (3 lines of 27 chars) into a 9-digit account number.
 * @param entryLines - Array of 3 strings, each 27 characters
 * @returns 9-digit account number string (may contain "?" for unrecognized digits)
 */
export function parseEntry(
  entryLines: [string, string, string]
): string {
  const digits: string[] = [];

  for (let i = 0; i < DIGITS_PER_ENTRY; i++) {
    const start = i * CHARS_PER_DIGIT;
    const end = start + CHARS_PER_DIGIT;
    const row0 = (entryLines[0] ?? "").slice(start, end);
    const row1 = (entryLines[1] ?? "").slice(start, end);
    const row2 = (entryLines[2] ?? "").slice(start, end);
    digits.push(parseDigit([row0, row1, row2]));
  }

  return digits.join("");
}
