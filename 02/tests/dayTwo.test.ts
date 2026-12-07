import { describe, test, expect } from "bun:test";
import { calculateDistance, rearrangeProgram } from "../dayTwo";
import { buildMap } from "../input";

const calcCases = [
  {
    program: "obbvb",
    expected: 16,
  },
  {
    program: "roygbv",
    expected: 11,
  },
  {
    program: "vbgyor",
    expected: 30,
  },
  {
    program: "vvvvvv",
    expected: 35,
  },
];

const rearrangeAndCalcCases = [
  {
    program: "rybryb",
    rearrangedProgram: "rrbbyy",
    expectedDistance: 32,
  },
  {
    program: "vrvbvg",
    rearrangedProgram: "rvvvbg",
    expectedDistance: 33,
  },
  {
    program: "groovyyoyo",
    rearrangedProgram: "rvgyyyoooo",
    expectedDistance: 55,
  },
  {
    program: "roygbvroygbvroygbv",
    rearrangedProgram: "rrrvvvbbbgggyyyooo",
    expectedDistance: 103,
  },
];

describe("Day two tests", () => {
  test.each(calcCases)(
    "calculates the correct distance from the program",
    ({ program, expected }) => {
      expect(calculateDistance(buildMap(), program)).toBe(expected);
    },
  );
  test.each(rearrangeAndCalcCases)(
    "optimizes the order of instructions in the program and calculates the expected distance",
    ({ program, rearrangedProgram, expectedDistance }) => {
      expect(rearrangeProgram(program)).toBe(rearrangedProgram);
      expect(calculateDistance(buildMap(), rearrangedProgram)).toBe(
        expectedDistance,
      );
    },
  );
});
