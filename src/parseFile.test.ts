import { describe, it, expect } from "vitest";
import { parseFile, parseFileToNumbers } from "./parseFile";
import { parseDigit } from "./digitMap";
import { parseEntry } from "./parseEntry";

describe("parseDigit", () => {
  it("rozpozná číslice 0-9", () => {
    expect(parseDigit([" _ ", "| |", "|_|"])).toBe("0");
    expect(parseDigit(["   ", "  |", "  |"])).toBe("1");
    expect(parseDigit([" _ ", " _|", "|_ "])).toBe("2");
    expect(parseDigit([" _ ", " _|", " _|"])).toBe("3");
    expect(parseDigit(["   ", "|_|", "  |"])).toBe("4");
    expect(parseDigit([" _ ", "|_ ", " _|"])).toBe("5");
    expect(parseDigit([" _ ", "|_ ", "|_|"])).toBe("6");
    expect(parseDigit([" _ ", "  |", "  |"])).toBe("7");
    expect(parseDigit([" _ ", "|_|", "|_|"])).toBe("8");
    expect(parseDigit([" _ ", "|_|", " _|"])).toBe("9");
  });

  it("vrátí ? pro neznámý vzor", () => {
    expect(parseDigit(["xxx", "xxx", "xxx"])).toBe("?");
  });
});

describe("parseEntry", () => {
  it("parsuje celé číslo 123456789", () => {
    const lines: [string, string, string] = [
      "   _  _     _  _  _  _  _ ",
      "  | _| _||_||_ |_   ||_||_|",
      "  ||_  _|  | _||_|  ||_| _|",
    ];
    expect(parseEntry(lines)).toBe("123456789");
  });

  it("parsuje samé nuly", () => {
    const lines: [string, string, string] = [
      " _  _  _  _  _  _  _  _  _ ",
      "| || || || || || || || || |",
      "|_||_||_||_||_||_||_||_||_|",
    ];
    expect(parseEntry(lines)).toBe("000000000");
  });

  it("parsuje samé jedničky", () => {
    const lines: [string, string, string] = [
      "                           ",
      "  |  |  |  |  |  |  |  |  |",
      "  |  |  |  |  |  |  |  |  |",
    ];
    expect(parseEntry(lines)).toBe("111111111");
  });
});

describe("parseFile", () => {
  it("parsuje jeden entry s accountNumber a entryLines", () => {
    const content = `   _  _     _  _  _  _  _ 
  | _| _||_||_ |_   ||_||_|
  ||_  _|  | _||_|  ||_| _|

`;
    const result = parseFile(content);
    expect(result).toHaveLength(1);
    expect(result[0].accountNumber).toBe("123456789");
    expect(result[0].entryLines).toHaveLength(3);
  });

  it("parsuje více entries oddělených prázdným řádkem", () => {
    const content = ` _  _  _  _  _  _  _  _  _ 
| || || || || || || || || |
|_||_||_||_||_||_||_||_||_|

                           
  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |

`;
    expect(parseFileToNumbers(content)).toEqual(["000000000", "111111111"]);
  });

  it("vrátí prázdné pole pro prázdný vstup", () => {
    expect(parseFile("")).toEqual([]);
    expect(parseFile("   \n\n   ")).toEqual([]);
  });
});
