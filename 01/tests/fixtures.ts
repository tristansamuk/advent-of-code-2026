export type DayOneTestCase = { name: string; ids: number[]; expected: number };

export const mostCommonCases: DayOneTestCase[] = [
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

export const leastCommonCases: DayOneTestCase[] = [
  {
    name: "unsorted IDs with a clear bottom three",
    ids: [512, 347, 512, 899, 347, 512, 120, 899, 347, 512, 655, 899, 655, 431],
    expected: 120 * 431 * 655,
  },
  {
    name: "same input as the most-common case gives the opposite end",
    ids: [
      104, 233, 871, 233, 650, 871, 233, 104, 871, 233, 990, 871, 650, 233, 650,
    ],
    expected: 990 * 104 * 650,
  },
  {
    name: "exactly three distinct IDs",
    ids: [300, 700, 300, 450, 700, 300],
    expected: 450 * 700 * 300,
  },
  {
    name: "mostly repeated IDs with a few rare ones",
    ids: [
      200, 206, 208, 205, 207, 208, 205, 202, 204, 208, 200, 202, 209, 204, 203,
      201, 206, 209, 204, 202, 206, 201, 201, 205, 200,
    ],
    expected: 203 * 207 * 209,
  },
  {
    name: "one very common ID is excluded",
    ids: [999, 150, 999, 864, 999, 777, 999, 150, 999, 864, 999],
    expected: 777 * 150 * 864,
  },
];
