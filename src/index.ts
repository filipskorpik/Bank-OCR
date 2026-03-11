import { readFileSync } from "fs";
import { createInterface } from "readline";
import { parseFile } from "./parseFile";
import { getStatus } from "./status";
import { recover } from "./recover";
import {
  formatReport,
  writeReport,
  type ProcessedEntry,
} from "./report";

async function readStdin(): Promise<string> {
  const rl = createInterface({ input: process.stdin });
  const lines: string[] = [];
  for await (const line of rl) {
    lines.push(line);
  }
  return lines.join("\n");
}

async function main(): Promise<void> {
  const filePath = process.argv[2];
  let content: string;

  if (filePath) {
    content = readFileSync(filePath, "utf-8");
  } else {
    content = await readStdin();
  }

  const entries = parseFile(content);
  const processed: ProcessedEntry[] = [];

  for (const { accountNumber, entryLines } of entries) {
    const status = getStatus(accountNumber);

    if (status === "OK") {
      processed.push({ accountNumber });
      continue;
    }

    const result = recover(accountNumber, entryLines, status);

    if (result.status === "OK") {
      processed.push({ accountNumber: result.accountNumber });
    } else if (result.status === "AMB") {
      processed.push({
        accountNumber: result.accountNumber,
        status: "AMB",
        alternatives: result.alternatives,
      });
    } else {
      processed.push({
        accountNumber,
        status: status === "ERR" ? "ERR" : "ILL",
      });
    }
  }

  const report = formatReport(processed);
  writeReport(report, filePath ?? null);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
