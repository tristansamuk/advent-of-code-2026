import { describe, expect, test } from "bun:test";
import { mostCommonCases, leastCommonCases } from "./fixtures";
import { multiplyTopThreeIds, SORT_BY } from "../dayOne";

describe("Day one tests", () => {
  test.each(mostCommonCases)("most common: $name", ({ ids, expected }) => {
    expect(multiplyTopThreeIds({ ids, sortBy: SORT_BY.MOST_COMMON })).toBe(
      expected,
    );
  });

  test.each(leastCommonCases)("least common: $name", ({ ids, expected }) => {
    expect(multiplyTopThreeIds({ ids, sortBy: SORT_BY.LEAST_COMMON })).toBe(
      expected,
    );
  });
});
