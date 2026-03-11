import { describe, it, expect } from "vitest";
import { recover } from "./recover";

describe("recover", () => {
  it("recovers single fix from ERR (111111111 -> 711111111)", () => {
    const entryLines: [string, string, string] = [
      "                           ",
      "  |  |  |  |  |  |  |  |  |",
      "  |  |  |  |  |  |  |  |  |",
    ];
    const result = recover("111111111", entryLines, "ERR");
    expect(result.status).toBe("OK");
    expect(result.accountNumber).toBe("711111111");
  });

  it("returns ILL when no valid fix exists", () => {
    const entryLines: [string, string, string] = [
      "xxx  _  _  _  _  _  _  _  _ ",
      "xxx| || || || || || || || || |",
      "xxx|_||_||_||_||_||_||_||_||_|",
    ].map((l) => l.slice(0, 27).padEnd(27, " ")) as [string, string, string];
    const result = recover("?00000000", entryLines, "ILL");
    expect(result.status).toBe("ILL");
    expect(result.accountNumber).toBe("?00000000");
  });

  it("returns AMB when multiple valid fixes exist (888888888)", () => {
    const entryLines: [string, string, string] = [
      " _  _  _  _  _  _  _  _  _ ",
      "|_||_||_||_||_||_||_||_||_|",
      "|_||_||_||_||_||_||_||_||_|",
    ];
    const result = recover("888888888", entryLines, "ERR");
    expect(result.status).toBe("AMB");
    expect(result.accountNumber).toBe("888888888");
    expect(result.alternatives).toContain("888886888");
    expect(result.alternatives).toContain("888888880");
    expect(result.alternatives).toContain("888888988");
  });
});
