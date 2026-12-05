import { describe, test, expect } from "bun:test";
import { calculateDistance } from "../dayTwo";
import { buildMap } from "../input";

const cases = [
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

describe("Day two tests", () => {
  test.each(cases)(
    "calculates the correct distance from the program",
    ({ program, expected }) => {
      expect(calculateDistance(buildMap(), program)).toBe(expected);
    },
  );
});
