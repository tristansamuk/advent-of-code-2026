import { input } from "./inputs";

type TreeMap = Record<string, number[][]>;
type TreeCoordinates = number[][];
type BuildTreeReturnType = {
  treeMap: TreeMap;
  treeCoordinates: TreeCoordinates;
};
type FindSecondTreeProps = {
  treeMap: TreeMap;
  treeCoordinates: TreeCoordinates;
  numberOfRows: number;
  numberOfCols: number;
};
type Square = number[][];

const buildTreeMap = (input: string[]): BuildTreeReturnType => {
  const numberOfRows = input.length;
  const numberOfCols = input[0] ? input[0].length : 0;
  const treeMap: TreeMap = {};
  const treeCoordinates: number[][] = [];

  for (let rowIndex = 0; rowIndex < numberOfRows; rowIndex++) {
    for (let colIndex = 0; colIndex < numberOfCols; colIndex++) {
      if (input[rowIndex][colIndex] === "#") {
        const key = `${rowIndex}-${colIndex}`;
        treeMap[key] = [];
        treeCoordinates.push([rowIndex, colIndex]);
      }
    }
  }

  const treeData = { treeMap, treeCoordinates };

  return treeData;
};

const findSecondTrees = ({
  treeMap,
  treeCoordinates,
  numberOfRows,
  numberOfCols,
}: FindSecondTreeProps) => {
  for (const tree of treeCoordinates) {
    const [originalRow, originalCol] = tree;
    const firstTreeKey = `${originalRow}-${originalCol}`;

    const lastColIndex = numberOfCols - 1;
    const lastRowIndex = numberOfRows - 1;

    let currentRow = originalRow;
    let currentCol = originalCol + 1;

    let shouldKeepChecking = true;

    while (shouldKeepChecking) {
      const secondTreeKey = `${currentRow}-${currentCol}`;
      if (treeMap[secondTreeKey]) {
        treeMap[firstTreeKey].push([currentRow, currentCol]);
      }

      if (currentCol > lastColIndex) {
        currentRow++;
        currentCol = originalCol + 1;
      } else {
        currentCol++;
      }

      if (currentRow > lastRowIndex) {
        shouldKeepChecking = false;
      }
    }
  }
};

export const countSquares = (input: string[]) => {
  const squares: Square[] = [];
  const { treeMap, treeCoordinates } = buildTreeMap(input);

  findSecondTrees({
    treeMap,
    treeCoordinates,
    numberOfRows: input.length,
    numberOfCols: input[0].length,
  });

  for (const tree of treeCoordinates) {
    const [firstTreeRow, firstTreeCol] = tree;
    const key = `${firstTreeRow}-${firstTreeCol}`;
    const secondTrees = treeMap[key];

    if (secondTrees.length) {
      for (const secondTree of secondTrees) {
        const [secondTreeRow, secondTreeCol] = secondTree;

        const rowOffset = secondTreeRow - firstTreeRow;
        const colOffset = secondTreeCol - firstTreeCol;

        const thirdTreeRow = secondTreeRow + colOffset;
        const thirdTreeCol = secondTreeCol - rowOffset;

        const thirdTreeKey = `${thirdTreeRow}-${thirdTreeCol}`;

        if (treeMap[thirdTreeKey]) {
          const fourthTreeRow = thirdTreeRow - rowOffset;
          const fourthTreeCol = thirdTreeCol - colOffset;
          const fourthTreeKey = `${fourthTreeRow}-${fourthTreeCol}`;

          if (treeMap[fourthTreeKey]) {
            squares.push([
              [firstTreeRow, firstTreeCol],
              [secondTreeRow, secondTreeCol],
              [thirdTreeRow, thirdTreeCol],
              [fourthTreeRow, fourthTreeCol],
            ]);
          }
        }
      }
    }
  }

  return squares.length;
};

const result = countSquares(input);
console.log(result);
