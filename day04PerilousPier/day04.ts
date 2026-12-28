/*

- First, check if can be done with one instruction
  - Get all distinct values
  - If only one, or one value plus a ? mark, can be done with single instruction
- Create a new string by copying the first 2 colours and multiplying by (original string length / 2 rounded up)
- Trim new string to length of original string
- Compare each index of the two strings. One of these must be true:
  - Both characters are the same
  - One char is a ? (save the index for these)
- If any comparison between chars fails the test, increase the size of the chunk by 1 and repeat until all pass
- Next, fill in the bar code:
  - Compare the repeated to chunk to two halves of original string (split at lenght of chunk)
    - if ?, check if same index in one of the two chunks has a letter
      - if so, set ? in chunk to that letter
      - if not, it can be any of the distinct values

?v ?v ?v ?v
?v v? ?b ??

?vv ?vv ?vv
?vv ??b ??

?vv? ?vv?
?vv? ?b??

?vv?? ?vv?? -> compare each of these to the two chunks below
?vv?? b??


o o o o o o o
o ? ? r y ? ?

o? o? o? o?
o? ?r y? ?

o?? o?? o??
o?? ry? ?

o??r o??r
o??r y??

o??ry orrry
o??ry ??


*/

const checkIsValid = ({
  barcode,
  testChars,
}: {
  barcode: string[];
  testChars: string[];
}) => {
  for (let i = 0; i < barcode.length; i++) {
    const areBothCharsUnknown = testChars[i] === "?" && barcode[i] === "?";
    const isOnlyTestCharUnknown = testChars[i] === "?" && barcode[i] !== "?";
    const isOnlyBarcodeCharUnknown = barcode[i] === "?" && testChars[i] !== "?";

    if (areBothCharsUnknown) {
      const nextKnownBarcodeChar = barcode
        .slice(i + 1)
        .find((char) => char !== "?"); // find the next know char
      testChars[i] = nextKnownBarcodeChar ?? "r"; // fallback to arbitrary character if none found
    }

    if (isOnlyTestCharUnknown) {
      testChars[i] = barcode[i];
    }

    if (isOnlyBarcodeCharUnknown) {
      // do nothing?
    }

    // chars don't match and neither is a question?
  }
};

const getInstructions = (input: string): string[] => {
  const barCode = input.split("");
  let instructions: string[] = [];

  const uniqueChars = new Set(barCode);

  if (!uniqueChars.size) return instructions;
  const hasOneUniqueChar = uniqueChars.size === 1;
  const hasOneUniquePlusQuestionMark =
    uniqueChars.size === 2 && uniqueChars.has("?");

  // case: one unique chars, or one plus question mark: return single char
  if (hasOneUniqueChar || hasOneUniquePlusQuestionMark) {
    if (uniqueChars.has("?")) {
      uniqueChars.delete("?");
    }

    instructions = [...uniqueChars];
    return instructions;
  }

  let sliceEndIndex = 2;

  while (sliceEndIndex <= barCode.length) {
    let testString = barCode.slice(0, sliceEndIndex).join("");
    let numberOfRepeats = Math.max(barCode.length / testString.length);

    // add the test string to itself
    while (numberOfRepeats > 0) {
      testString += testString;
      numberOfRepeats--;
    }

    // console.log(`testString before slice: `, testString);

    // trim the test string to the length of original barCode
    testString = testString.split("").slice(0, barCode.length).join("");

    // console.log(`testString after slice: `, testString);
    // if the test string matches the bar code, return it

    if (testString === barCode.join("")) {
      instructions = [...testString.split("")];
      return instructions;
    }

    sliceEndIndex++;
  }

  // fallback: if loop ends with no match, return empty array
  return instructions;
};

const exampleCodes = [
  // "bb?",
  // "g????g?",
  // "gy?",
  // "b??bv",
  // "?????",
  // "?vv??b??",
  // "??????bg",
  // "??????",
  // "???rv",
  // "?vg",
  // "????o?",
  // "o?o",
  // "???r??",
  // "?yy",
  // "gv???",
  // "r?o",
  // "yr",
  "??b?vy?",
  "o??ry??",
];

const test = (exampleCodes: string[]) => {
  exampleCodes.forEach((code) => console.log(getInstructions(code)));
};

test(exampleCodes);
