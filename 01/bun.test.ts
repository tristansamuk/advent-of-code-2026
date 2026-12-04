import { expect, test } from "bun:test";
import { multiplyTopThreeIds, SORT_BY } from "./dayOne";

const cases: { name: string; ids: number[]; expected: number }[] = [
  {
    name: "unsorted IDs with a clear top three",
    ids: [512, 347, 512, 899, 347, 512, 120, 899, 347, 512, 655, 899],
    expected: 512 * 347 * 899,
  },
  {
    name: "fourth-most-common ID is not included",
    ids: [
      104, 233, 871, 233, 650, 871, 233, 104, 871, 233, 990, 871, 650, 233, 650,
    ],
    expected: 233 * 871 * 650,
  },
  {
    name: "exactly three distinct IDs",
    ids: [300, 700, 300, 450, 700, 300],
    expected: 300 * 700 * 450,
  },
  {
    name: "mostly unique IDs with a few repeats",
    ids: [
      113, 101, 106, 115, 119, 102, 108, 101, 110, 104, 117, 115, 100, 111, 101,
      105, 118, 103, 108, 109, 115, 112, 107, 114, 116, 101,
    ],
    expected: 101 * 115 * 108,
  },
];

test.each(cases)("$name", ({ ids, expected }) => {
  expect(multiplyTopThreeIds({ ids, sortBy: SORT_BY.MOST_COMMON })).toBe(
    expected,
  );
});
