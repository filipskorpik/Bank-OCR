/**
 * Maps 3x3 OCR digit patterns to digits 0-9.
 * Each digit is represented by 3 lines of 3 characters.
 * Supports both " _ " (underscore centered) and "_  " (underscore left) for top bar.
 */
const DIGIT_PATTERNS: Record<string, string> = {
  " _ | ||_|": "0",
  "     |  |": "1",
  " _  _||_ ": "2",
  "_   _||_ ": "2",
  " _  _| _|": "3",
  "_   _| _|": "3",
  "   |_|  |": "4",
  " _ |_  _|": "5",
  "_  |_  _|": "5",
  " _ |_ |_|": "6",
  "_  |_ |_|": "6",
  " _   |  |": "7",
  "_    |  |": "7",
  " _ |_||_|": "8",
  "_  |_||_|": "8",
  " _ |_| _|": "9",
  "_  |_| _|": "9",
};

function normalize(pattern: string): string {
  return pattern.replace(/\s+$/gm, "").padEnd(9, " ");
}

/**
 * Parses a 3x3 digit pattern into a single digit.
 * @param lines - Array of 3 strings, each 3 chars (or padded)
 * @returns Digit "0"-"9" or "?" if unrecognized
 */
export function parseDigit(lines: [string, string, string]): string {
  const row0 = (lines[0] ?? "").padEnd(3, " ").slice(0, 3);
  const row1 = (lines[1] ?? "").padEnd(3, " ").slice(0, 3);
  const row2 = (lines[2] ?? "").padEnd(3, " ").slice(0, 3);
  const key = normalize(row0 + row1 + row2);
  return DIGIT_PATTERNS[key] ?? "?";
}
