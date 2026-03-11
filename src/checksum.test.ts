import { describe, it, expect } from "vitest";
import { isValidChecksum } from "./checksum";

describe("isValidChecksum", () => {
  it("returns true for valid checksum", () => {
    expect(isValidChecksum("345882865")).toBe(true);
    expect(isValidChecksum("000000000")).toBe(true);
    expect(isValidChecksum("123456789")).toBe(true);
    expect(isValidChecksum("000000051")).toBe(true);
  });

  it("returns false for invalid checksum", () => {
    expect(isValidChecksum("664371495")).toBe(false);
  });

  it("returns false for non-9-digit input", () => {
    expect(isValidChecksum("123")).toBe(false);
    expect(isValidChecksum("1234567890")).toBe(false);
  });

  it("returns false for input containing non-digits", () => {
    expect(isValidChecksum("12345678?")).toBe(false);
    expect(isValidChecksum("abcdefghi")).toBe(false);
  });
});
