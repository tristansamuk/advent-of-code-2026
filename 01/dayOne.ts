/**
 * What do you get if you multiply together the three IDs which appear most often?
 */

export const SORT_BY = {
  MOST_COMMON: "mostCommon",
  LEAST_COMMON: "leastCommonn",
} as const;

type SortByType = (typeof SORT_BY)[keyof typeof SORT_BY];

const getIdsByFrequency = ({
  ids,
  sortBy,
}: {
  ids: number[];
  sortBy: SortByType;
}): number[] => {
  const idCount: Record<number, number> = {};

  // count the number of times each id appears in the array
  for (const id of ids) {
    if (!idCount[id]) {
      idCount[id] = 1;
    }

    if (idCount[id]) {
      idCount[id]++;
    }
  }

  const valuesArray = Object.entries(idCount);
  let sorted: [string, number][] = [];

  sorted = valuesArray.sort((a, b) =>
    sortBy === SORT_BY.MOST_COMMON ? b[1] - a[1] : a[1] - b[1],
  );

  const firstThreeIds = sorted.slice(0, 3);

  const result: number[] = [];

  for (const id of firstThreeIds) {
    result.push(Number(id[0]));
  }

  return result;
};

export const multiplyTopThreeIds = ({
  ids,
  sortBy,
}: {
  ids: number[];
  sortBy: SortByType;
}): number => {
  const idsToMultiply = getIdsByFrequency({
    ids,
    sortBy,
  });

  let result = 0;

  for (let i = 0; i < idsToMultiply.length; i++) {
    const current = idsToMultiply[i];
    const next = idsToMultiply[i + 1];

    const valuesAreDefined = current !== undefined && next !== undefined;

    if (valuesAreDefined) {
      if (!result) {
        result = current * next;
      } else {
        result = result * next;
      }
    }
  }

  return result;
};
