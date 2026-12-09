/*

- Create a variable to count the number of squares found in the map

- Loop 1: loop through each row of the map
- If the character is a #:
  - save the row number and column index

  - Loop 2 (nested): loop through the same row, starting with the index after the found #
    - If you find another #,
      - save its row column index and calculate its distance from the first #
      - If the distance is greater than the number of remaining unchecked rows:
        - Break out of the loop, because there can't be a square
      - Jump down vertically the same number of rwos as the saved distance
      - check the same column as the found #
      - If there is a # there too:
        - Move backwards along the row by the same distance
        - If there is a # there too:
          - You've found a square
          - Update the count
      - Continue checking the rest of the row against the first #, repeating the square check for each subsequent #
      - When your reach the end of the row, break out of loop 2

  - Repeat Loop 1 until there are no more rows to check
  - Return the total number of squares

- Maybe a more efficient way to do it would be to save the row and column coordinates for each #

- First loop:
  - Check for trees in each row of the map
  - If tree found:
    - Add the row number and col number to an array: treesCoordinates: [[1, 3], [4, 6] ... ]
    - Also create an entry in treeMap: row1: {col5: true, col6: true} ...

- Second loop: for each item in treeCoordinates
    - Check for a next set of tree coordinates
    - If there is a next set:
      - Next tree col - first tree col = "distance"
      - Use the distance to create a key for the treeMap
        - rowKey = `row${current row + distance}`
        - colKey = `col${current col}`

        - If trees.rowKey.colKey === true:
          - Create another set of keys:
          - rowKey = `row${current row + distance}`
          - colKey = `col${current col - distance}`
          - If that trees.rowKey.colKey === true
            - Increate total squares by

*/

const getTreeCoordinates = (arr: []) => {
  const row = arr[0] ?? null;
};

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
      const currentRow = input[rowIndex];

      if (!currentRow) {
        return null;
      }

      const char = currentRow[colIndex];

      if (char === "#") {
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
    // exit the loop if the first or second set of coordinates are missing
    if (!treeCoordinates[i] || !treeCoordinates[i + 1]) {
      break;
    }
    const firstTreeCoordinates = treeCoordinates[i] ?? [null, null];
    const [firstTreeRow, firstTreeCol] = firstTreeCoordinates;

    if (typeof firstTreeRow !== "number" || typeof firstTreeCol !== "number") {
      break;
    }

    const secondTreeCoordinates = treeCoordinates[i + 1] ?? [null, null];
    const [_secondTreeRow, secondTreeCol] = secondTreeCoordinates;

    if (typeof secondTreeCol !== "number") {
      break;
    }

    const distance = secondTreeCol - firstTreeCol; // distance between trees in same row

    // check for the bottom right corner of the square
    let rowKey = `row-${firstTreeRow + distance}`;
    let colKey = `col-${secondTreeCol}`;
    const row = treeMap[rowKey];

    if (!row) {
      break;
    }

    const foundThirdTree = row[colKey] ?? false;

    if (!foundThirdTree) {
      break;
    }

    // check the same row for the bottom left corner of the square

    colKey = `col-${secondTreeCol - distance}`;

    const foundFourthTree = row[colKey] ?? false;

    if (!foundFourthTree) {
      break;
    }

    numberOfSquares++;
  }

  return numberOfSquares;
};
