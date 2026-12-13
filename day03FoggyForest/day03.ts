import { map } from "./inputs";

export const countSquares = ({ input }: { input: string[] }): number | null => {
  const numberOfRows = input.length;
  const numberOfCols = input[0] ? input[0].length : 0;

  if (!numberOfCols) {
    return null;
  }

  let numberOfSquares = 0;
  const treeCoordinates: number[][] = [];

  type ColObject = Record<string, boolean>;
  type TreeMap = Record<string, ColObject>;
  const treeMap: TreeMap = {};

  // Get the coordinates for the trees and build a map;

  for (let rowIndex = 0; rowIndex < numberOfRows; rowIndex++) {
    for (let colIndex = 0; colIndex < numberOfCols; colIndex++) {
      if (!input[rowIndex].length) {
        return null;
      }

      if (input[rowIndex][colIndex] === "#") {
        treeCoordinates.push([rowIndex, colIndex]);

        const rowKey = `row-${rowIndex}`;
        const colKey = `col-${colIndex}`;
        const existingColData = treeMap[rowKey];

        treeMap[rowKey] = { ...existingColData, ...{ [colKey]: true } };
      }
    }
  }

  // check for squares

  for (let i = 0; i < treeCoordinates.length; i++) {
    const [firstTreeRow, firstTreeCol] = treeCoordinates[i];

    // debug
    // const square: Record<string, number[]> = {
    //   topLeft: [],
    //   topRight: [],
    //   bottomRight: [],
    //   bottomLeft: [],
    // };

    // square.topLeft = [firstTreeRow, firstTreeCol];
    const getRestOfCurrentRow = (coordinates: number[]) => {
      const [row, col] = coordinates;
      const isValidRow = row === firstTreeRow;
      const isValidCol = col > firstTreeCol;

      return isValidRow && isValidCol;
    };

    // console.log(`treeCoordinates`, treeCoordinates);
    const treesInCurrentRow = treeCoordinates.filter(getRestOfCurrentRow);

    // console.log(`currentRow: `, treesInCurrentRow);

    if (treesInCurrentRow.length) {
      for (let j = 0; j < treesInCurrentRow.length; j++) {
        const [_secondTreeRow, secondTreeCol] = treesInCurrentRow[j];
        const distance = secondTreeCol - firstTreeCol;

        // square.topRight = [_secondTreeRow, secondTreeCol];

        // check for the bottom right corner of the square
        let rowKey = `row-${firstTreeRow + distance}`;
        let colKey = `col-${secondTreeCol}`;

        const foundThirdTree = treeMap[rowKey]?.[colKey] ?? false;

        if (foundThirdTree) {
          // check the same row for the bottom left corner of the square
          // square.bottomLeft = [firstTreeRow + distance, secondTreeCol];

          colKey = `col-${secondTreeCol - distance}`;
          const foundFourthTree = treeMap[rowKey][colKey] ?? false;

          if (foundFourthTree) {
            // square.bottomLeft = [
            //   firstTreeRow + distance,
            //   secondTreeCol - distance,
            // ];
            numberOfSquares++;
          }
        }
      }
    }
    // console.log(square);
  }

  return numberOfSquares;
};

const test = [
  "....#..",
  ".......",
  "#......",
  ".......",
  "......#",
  ".......",
  "..#....",
];
const result = countSquares({ input: map });
console.log(`result: `, result);
