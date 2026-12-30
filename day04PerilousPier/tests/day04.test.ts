import { describe, expect, test } from "bun:test";
import { getNumberOfInstructions, countTotalInstructions } from "../day04";
import { instructionCases, totalCases } from "./fixtures";

describe("Day four tests", () => {
  test.each(instructionCases)(
    "instructions: $name",
    ({ barcode, expected }) => {
      expect(getNumberOfInstructions(barcode)).toBe(expected);
    },
  );

  test.each(totalCases)("total: $name", ({ barcodes, expected }) => {
    expect(countTotalInstructions(barcodes)).toBe(expected);
  });
});
