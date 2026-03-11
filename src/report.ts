import { writeFileSync } from "fs";

export type ProcessedEntry = {
  accountNumber: string;
  status?: "ERR" | "ILL" | "AMB";
  alternatives?: string[];
};

/**
 * Formats processed entries as report lines.
 * Valid/recovered: account number only
 * ERR/ILL: account number + status
 * AMB: account number + AMB + sorted alternatives
 */
export function formatReport(entries: ProcessedEntry[]): string {
  return entries
    .map((e) => {
      if (e.status === "AMB" && e.alternatives && e.alternatives.length > 0) {
        return `${e.accountNumber} AMB [${e.alternatives.map((a) => `'${a}'`).join(", ")}]`;
      }
      if (e.status) {
        return `${e.accountNumber} ${e.status}`;
      }
      return e.accountNumber;
    })
    .join("\n");
}

/**
 * Writes report to file (inputPath + ".out") or stdout if inputPath is null.
 */
export function writeReport(content: string, inputPath: string | null): void {
  if (inputPath) {
    writeFileSync(inputPath + ".out", content + "\n", "utf-8");
  } else {
    console.log(content);
  }
}
