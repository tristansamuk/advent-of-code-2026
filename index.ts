import { ids } from "./01/input";
import { multiplyTopThreeIds, SORT_BY } from "./01/dayOne";

// Day One
const dayOnePartOne = multiplyTopThreeIds({ ids, sortBy: SORT_BY.MOST_COMMON });
const dayOnePartTwo = multiplyTopThreeIds({
  ids,
  sortBy: SORT_BY.LEAST_COMMON,
});
console.log({ dayOnePartOne, dayOnePartTwo });

// Day Two
