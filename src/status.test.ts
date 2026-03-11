import { describe, it, expect } from "vitest";
import { getStatus } from "./status";

describe("getStatus", () => {
  it("returns OK for valid account numbers", () => {
    expect(getStatus("123456789")).toBe("OK");
    expect(getStatus("000000000")).toBe("OK");
    expect(getStatus("000000051")).toBe("OK");
  });

  it("returns ILL for numbers with illegible digits", () => {
    expect(getStatus("49006771?")).toBe("ILL");
    expect(getStatus("1234?678?")).toBe("ILL");
  });

  it("returns ERR for invalid checksum", () => {
    expect(getStatus("664371495")).toBe("ERR");
  });
});
