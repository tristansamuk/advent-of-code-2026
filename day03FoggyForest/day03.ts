import { map } from "./inputs";
type ColObject = Record<string, boolean>;
type TreeMap = Record<string, ColObject>;

type TreeData = {
  treeMap: TreeMap | null;
  treeCoordinates: number[][];
};

const getTreeData = (input: string[]): TreeData | null => {
  const numberOfRows = input.length;
  const numberOfCols = input[0] ? input[0].length : 0;

  const treeCoordinates: number[][] = [];
  const treeMap: TreeMap = {};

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

  const treeData = { treeMap, treeCoordinates };

  return treeData;
};

export const countSquares = ({ input }: { input: string[] }): number => {
  const treeData = getTreeData(input);
  if (treeData === null) return 0;

  const { treeMap, treeCoordinates } = treeData;

  if (!treeMap) return 0;

  let numberOfSquares = 0;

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
        // add offset in this loop?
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
  "....#..", // [0, 4] 1. find the first tree in the row as normal
  ".......",
  "#......", // [2, 0] 4
  ".......",
  "......#", // [4, 6] 2. instead of checking just for treas in cols ahead in the same row, check all next rows  too
  ".......", // col: 6  row offset = 4, col
  "..#....", // [6, 2] 3. check 3's coordinates {row:tree2's col, col: tree2's row - tree1's row}
];
const result = countSquares({ input: map });
console.log(`result: `, result);
/*

{
  0-4: true,
  4-6: true,
  6-2: true,
  2-0: true,
}

set ['0-4', '4]

0. create an array to holder all squares
1. find a tree in the row
2. instead of checking just for trees in cols ahead in the same row, check all next rows  too

rows to check = current row index -> last row index - current row index
  - 0 through 6
cols to check = all cols > current col index
  - 5 through 6
- add row index times number of cols to check (strings)
  - [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5 ]
- to each row, append the number of cols
  - [0-5, 0-6, 1-5, 1-6, 2-5, 2-6, 3-5, 3-6, 4-5, 4-6, 5-5, 5-6 ]
  - this is a list of every cell to check for second tree
- iterate trough the list, checking each against a key in the treeMap
  - if key = true, add to a object that looks like this
  - we also add to the coordinates of where the third and foundFourthTree should be
    [
      {
        firstTree: "0-4"
        secondTree: "4-6",
        thirdTree: "6-2", // we don't know 3 and 4 exist yet
        fourthTree: "2-0"
      }
    ]
  - return the array

3. next, iterate over the array of potential trees
    - for each, check that thirdTree exists in tree map
      - if yes, check for fourth tree
        - if it exists, push the entire tree object to a master array of squares

4. After checking every tree in the grid, the length of the square array is the number of squares









*/
