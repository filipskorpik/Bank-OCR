import { parseEntry } from "./parseEntry";

const LINES_PER_ENTRY = 4;
const CONTENT_LINES = 3;
const CHARS_PER_LINE = 27;

function isValidEntry(lines: string[]): lines is [string, string, string] {
  if (lines.length < CONTENT_LINES) return false;
  const content = lines.slice(0, CONTENT_LINES);
  return content.every((line) => typeof line === "string");
}

export type ParsedEntry = {
  accountNumber: string;
  entryLines: [string, string, string];
};

/**
 * Parses file content containing OCR entries.
 * @param content - Raw file content (entries separated by blank lines)
 * @returns Array of entries with account number and raw OCR lines
 */
export function parseFile(content: string): ParsedEntry[] {
  const chunks = content.split(/\n\n+/).filter((c) => c.trim().length > 0);
  if (chunks.length === 0) return [];
  const result: ParsedEntry[] = [];

  for (const chunk of chunks) {
    const lines = chunk.split("\n").filter((l) => l.length > 0);
    if (lines.length < CONTENT_LINES) continue;

    const contentLines = lines.slice(0, CONTENT_LINES) as [string, string, string];
    if (!isValidEntry(contentLines)) continue;

    const padded: [string, string, string] = contentLines.map((line) =>
      line.padEnd(CHARS_PER_LINE, " ").slice(0, CHARS_PER_LINE)
    ) as [string, string, string];

    result.push({
      accountNumber: parseEntry(padded),
      entryLines: padded,
    });
  }

  return result;
}

/**
 * Parses file content and returns only account numbers.
 * @param content - Raw file content (entries separated by blank lines)
 * @returns Array of account number strings
 */
export function parseFileToNumbers(content: string): string[] {
  return parseFile(content).map((e) => e.accountNumber);
}
