import { describe, expect, test } from "bun:test";
import { countSquaresV1 } from "../day03";
import { squareCases } from "./fixtures";

describe("Day three tests", () => {
  test.each(squareCases)("$name", ({ map, expected }) => {
    expect(countSquaresV1({ input: map })).toBe(expected);
  });
});
