/**
 * What do you get if you multiply together the three IDs which appear most often?
 */

const getMostCommonIds = (ids: number[]): number[] => {
  const idCount: Record<number, number> = {};

  for (const id of ids) {
    if (!idCount[id]) {
      idCount[id] = 1;
    }

    if (idCount[id]) {
      idCount[id]++;
    }
  }

  const valuesArray = Object.entries(idCount);
  const sortedDescending = valuesArray.sort((a, b) => b[1] - a[1]);
  const mostCommonIds = sortedDescending.slice(0, 3);

  const result: number[] = [];

  for (const id of mostCommonIds) {
    result.push(Number(id[0]));
  }

  return result;
};

export const multiplyMostCommonIds = (ids: number[]): number => {
  const mostCommonIds = getMostCommonIds(ids);

  let result = 0;

  for (let i = 0; i < mostCommonIds.length; i++) {
    const current = mostCommonIds[i];
    const next = mostCommonIds[i + 1];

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
