import { describe, expect, test } from "bun:test";
import { countSquares } from "../day03";
import { squareCases, rotatedSquareCases } from "./fixtures";

describe("Day three tests", () => {
  test.each(squareCases)("$name", ({ map, expected }) => {
    expect(countSquares(map)).toBe(expected);
  });
  test.each(rotatedSquareCases)("$name", ({ map, expected }) => {
    expect(countSquares(map)).toBe(expected);
  });
});
