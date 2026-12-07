// import { ids } from "./01/input"=-09oiuytr
// import { multiplyTopThreeIds, SORT_BY } from "./01/dayOne";
import { calculateDistance, rearrangeProgram } from "./02/dayTwo";
import { buildMap, program } from "./02/input";

// Day One
// const dayOnePartOne = multiplyTopThreeIds({ ids, sortBy: SORT_BY.MOST_COMMON });
// const dayOnePartTwo = multiplyTopThreeIds({
//   ids,
//   sortBy: SORT_BY.LEAST_COMMON,
// });
// console.log({ dayOnePartOne, dayOnePartTwo });

// Day Two

const map = buildMap();
const distance = calculateDistance(map, program);
console.log({ distance });

const optimizedProgram = rearrangeProgram(program);
const optimizedDistance = calculateDistance(map, optimizedProgram);

console.log({ optimizedDistance });
