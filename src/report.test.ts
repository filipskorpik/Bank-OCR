import { describe, it, expect } from "vitest";
import { formatReport, type ProcessedEntry } from "./report";

describe("formatReport", () => {
  it("formats valid entries without status", () => {
    expect(formatReport([{ accountNumber: "457508000" }])).toBe("457508000");
  });

  it("formats ERR entries", () => {
    expect(
      formatReport([{ accountNumber: "664371495", status: "ERR" }])
    ).toBe("664371495 ERR");
  });

  it("formats ILL entries", () => {
    expect(
      formatReport([{ accountNumber: "86110??36", status: "ILL" }])
    ).toBe("86110??36 ILL");
  });

  it("formats AMB entries with alternatives", () => {
    expect(
      formatReport([
        {
          accountNumber: "888888888",
          status: "AMB",
          alternatives: ["888886888", "888888880", "888888988"],
        },
      ])
    ).toBe("888888888 AMB ['888886888', '888888880', '888888988']");
  });

  it("formats multiple entries", () => {
    const entries: ProcessedEntry[] = [
      { accountNumber: "457508000" },
      { accountNumber: "664371495", status: "ERR" },
      { accountNumber: "86110??36", status: "ILL" },
    ];
    expect(formatReport(entries)).toBe(
      "457508000\n664371495 ERR\n86110??36 ILL"
    );
  });
});
