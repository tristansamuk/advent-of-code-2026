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

  // console.log("treeMap", treeMap);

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
  // console.log("squares: ", squares);
};

// type Coordinates = [number, number];

const test = [
  "....#..", // [0, 4] 1. find the first tree in the row as normal
  ".......",
  "#......", // [2, 0] 4
  ".......",
  "......#", // [4, 6] 2. instead of checking just for treas in cols ahead in the same row, check all next rows  too
  ".......", // col: 6  row offset = 4, col
  "..#....", // [6, 2] 3. check 3's coordinates {row:tree2's col, col: tree2's row - tree1's row}
];

countSquares(test);
// const result = countSquaresV1({ input: map });
// console.log(`result: `, result);
/*
{
  0-4: true,
  4-6: true,
  6-2: true,
  2-0: true,
}

treeCoordinates = [[0-4], [4-6], [6-2], [2-0]]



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
