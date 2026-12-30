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


o? o? o? o? -> this doesn't work, the ? is already standing in for v
o? ?v ?? ?y

o?? o?? o?? -> fails because o and v are different
o?? v?? ?y

o??v o??v -> fails because v and y are different
o??v ???y

o??v? o??v? -> passes
o??v? ??y

- then combine to fill in letters
- current bug: need to keep track of what ? is standing in for


*/

export const countValidChars = ({
  testBarcode,
  barcode,
}: {
  testBarcode: string;
  barcode: string[];
}): number => {
  const testBarcodeCopy = testBarcode.split("");
  let validCharsCount = 0;
  console.log("=== countValidChars ===");
  console.log(`testBarcode (copy): ${testBarcodeCopy}`);
  console.log(`barcode: ${barcode}`);
  for (let i = 0; i < barcode.length; i++) {
    const testChar = testBarcodeCopy[i];
    const barcodeChar = barcode[i];
    // console.log(`=== Loop on index ${i} ===`);
    // console.log(`testChar: ${testChar}`);
    // console.log(`barcodechar: ${barcodeChar}`);

    // case: they're the same letter
    if (testChar !== "?" && testChar === barcodeChar) {
      // console.log(`valid testChar: ${testChar}, same letter`);
      validCharsCount++;
    }

    // case: only test char is known
    if (testChar !== "?" && barcodeChar === "?") {
      // console.log(`valid testChar: ${testChar}, only test char is known`);
      validCharsCount++;
    }

    // case: only barcode char is known
    if (testChar === "?" && barcodeChar !== "?") {
      // console.log(`valid testChar: ${testChar}, only barcode char is known`);
      validCharsCount++;
    }

    // case: both unknown
    if (testChar === "?" && barcodeChar === "?") {
      // console.log(`valid testChar: ${testChar}, both chars unknown`);
      validCharsCount++;
    }
  }
  return validCharsCount;
};

export const getNumberOfInstructions = (input: string): number => {
  const barcode = input.split("");
  let numberOfInstruction = 0;

  const uniqueChars = new Set(barcode);

  if (!uniqueChars.size) return numberOfInstruction;

  const hasOneUniqueChar = uniqueChars.size === 1;
  const hasOneUniquePlusQuestionMark =
    uniqueChars.size === 2 && uniqueChars.has("?");

  // case: one unique chars, or one plus question mark: return single char
  if (hasOneUniqueChar || hasOneUniquePlusQuestionMark) {
    if (uniqueChars.has("?")) {
      uniqueChars.delete("?");
    }
    numberOfInstruction = uniqueChars.size;
    return numberOfInstruction;
  }

  console.log(`uniqeChars: `, uniqueChars);

  let sliceEndIndex = 2;

  while (sliceEndIndex < barcode.length) {
    // console.log("=== loop start ===");
    let testString = barcode.slice(0, sliceEndIndex).join("");
    // console.log(`testString: ${testString}`);
    let testBarcode = "";
    let numberOfRepeats = Math.max(barcode.length / testString.length);

    // add the test string to itself
    while (numberOfRepeats > 0) {
      testBarcode += testString;
      numberOfRepeats--;
    }

    // trim the test barcode to the length of original barCode
    testBarcode = testBarcode.split("").slice(0, barcode.length).join("");

    const numValidChars = countValidChars({ testBarcode, barcode });

    // if all the characters in the test barcode are valid,
    // return the number of instructions int he test string

    if (numValidChars === testBarcode.length) {
      numberOfInstruction = testString.length;
      // console.log(`testString: `, testString);
      return numberOfInstruction;
    }

    sliceEndIndex++;
  }

  // fallback: if loop ends with no match, return empty array
  return numberOfInstruction;
};

const exampleCodes = [
  // "rgbrgbrgbr", // 3 - pass
  // "?rv", // 2 - pass
  "o??v???y", // 5 - fail
  // "??bg?v??", // 4 - fail
  // "??b?????", // 1 - pass
  // "???", // 1 - fail
];

export const countTotalInstructions = (exampleCodes: string[]): number => {
  let totalInstructions = 0;
  exampleCodes.forEach(
    (barcode) => (totalInstructions += getNumberOfInstructions(barcode)),
  );
  return totalInstructions;
};

console.log(countTotalInstructions(exampleCodes));
