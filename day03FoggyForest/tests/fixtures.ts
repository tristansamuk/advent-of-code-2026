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
    name: "two squares in a non-square map",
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
    name: "two separate small squares",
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
