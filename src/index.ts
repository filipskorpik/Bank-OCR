import { readFileSync } from "fs";
import { createInterface } from "readline";
import { parseFile } from "./parseFile";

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

  const accountNumbers = parseFile(content);
  for (const num of accountNumbers) {
    console.log(num);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
