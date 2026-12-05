// import { ids } from "./01/input";
// import { multiplyTopThreeIds, SORT_BY } from "./01/dayOne";
import { calculateDistance } from "./02/dayTwo";
import { buildMap, program } from "./02/input";

// Day One
// const dayOnePartOne = multiplyTopThreeIds({ ids, sortBy: SORT_BY.MOST_COMMON });
// const dayOnePartTwo = multiplyTopThreeIds({
//   ids,
//   sortBy: SORT_BY.LEAST_COMMON,
// });
// console.log({ dayOnePartOne, dayOnePartTwo });

// Day Two

const result = calculateDistance(buildMap(), program);
console.log({ result });
