export type DayThreeTestCase = {
  name: string;
  map: string[];
  expected: number;
};

export const squareCases: DayThreeTestCase[] = [
  {
    name: "one large square at the outer corners",
    map: ["#...#", ".....", ".....", ".....", "#...#"],
    expected: 1,
  },
  {
    name: "one square away from the edges",
    map: [".#..#", ".....", ".....", ".#..#", "....."],
    expected: 1,
  },
  {
    name: "one small 2x2 block",
    map: [".....", ".....", ".##..", ".##..", "....."],
    expected: 1,
  },
  {
    name: "one square in a dense map", // this is failing
    map: ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"],
    expected: 1,
  },
  {
    name: "two squares, one inside the other",
    map: ["#..#", ".##.", ".##.", "#..#"],
    expected: 2,
  },
  {
    name: "two overlapping squares sharing a corner",
    map: ["#...#", ".....", "..#.#", ".....", "#.#.#"],
    expected: 2,
  },
  {
    name: "two squares in a non-square map", // failing
    map: [
      "#...#..",
      ".......",
      "..#...#",
      ".......",
      "#...#..",
      ".......",
      "..#...#",
    ],
    expected: 2,
  },
  {
    name: "two separate small squares", // failing
    map: [".##..", ".##.#", ".....", "#.##.", "..##."],
    expected: 2,
  },
  {
    name: "four small squares and one large", // this is failing
    map: ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"],
    expected: 5,
  },
  {
    name: "full 5x5 grid of trees", // this is failing
    map: ["#####", "#####", "#####", "#####", "#####"],
    expected: 30,
  },
];

export const rotatedSquareCases: DayThreeTestCase[] = [
  {
    name: "one square at the outer corners",
    map: ["#...#", ".....", ".....", ".....", "#...#"],
    expected: 1,
  },
  {
    name: "one tilted square in a 5x5 map",
    map: [".#...", "....#", ".....", "#....", "...#."],
    expected: 1,
  },
  {
    name: "one diamond in a 5x5 map",
    map: ["..#..", ".....", "#...#", ".....", "..#.."],
    expected: 1,
  },
  {
    name: "one tilted square in a 7x7 map",
    map: [
      "....#..",
      ".......",
      "#......",
      ".......",
      "......#",
      ".......",
      "..#....",
    ],
    expected: 1,
  },
  {
    name: "evenly spaced 3x3 trees",
    map: [
      "#..#..#",
      ".......",
      ".......",
      "#..#..#",
      ".......",
      ".......",
      "#..#..#",
    ],
    expected: 6,
  },
  {
    name: "tilted 3x3 trees",
    map: [
      "..#....",
      "....#..",
      ".#....#",
      "...#...",
      "#....#.",
      "..#....",
      "....#..",
    ],
    expected: 6,
  },
  {
    name: "dense 5x5 map",
    map: ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"],
    expected: 5,
  },
  {
    name: "full 7x7 grid of trees",
    map: [
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
    ],
    expected: 196,
  },
];
