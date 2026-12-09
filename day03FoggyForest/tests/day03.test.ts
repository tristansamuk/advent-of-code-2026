import { describe, expect, test } from "bun:test";
import { countSquares } from "../day03";
import { squareCases } from "./fixtures";

describe("Day three tests", () => {
  test.each(squareCases)("$name", ({ map, expected }) => {
    expect(countSquares({ input: map })).toBe(expected);
  });
});
