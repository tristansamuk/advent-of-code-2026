import { ids } from "./day01DustyShed/inputs";
import { multiplyTopThreeIds, SORT_BY } from "./day01DustyShed/day01";
import { calculateDistance, rearrangeProgram } from "./day02FulminatingFarmland/day02";
import { buildMap, program } from "./day02FulminatingFarmland/inputs";

// Day One
const dayOnePartOne = multiplyTopThreeIds({ ids, sortBy: SORT_BY.MOST_COMMON });
const dayOnePartTwo = multiplyTopThreeIds({
  ids,
  sortBy: SORT_BY.LEAST_COMMON,
});
console.log({ dayOnePartOne, dayOnePartTwo });

// Day Two

const map = buildMap();
const distance = calculateDistance(map, program);
console.log({ distance });

const optimizedProgram = rearrangeProgram(program);
const optimizedDistance = calculateDistance(map, optimizedProgram);

console.log({ optimizedDistance });
