export type DayFourTestCase = {
  name: string;
  barcode: string;
  expected: number;
};

export type DayFourTotalTestCase = {
  name: string;
  barcodes: string[];
  expected: number;
};

export const instructionCases: DayFourTestCase[] = [
  {
    name: "barcode with no illegible colors",
    barcode: "rgbrgbrgbr",
    expected: 3,
  },
  {
    name: "illegible color at the start",
    barcode: "?rv",
    expected: 2,
  },
  {
    name: "known colors at both ends",
    barcode: "o??v???y",
    expected: 5,
  },
  {
    name: "known colors in the middle",
    barcode: "??bg?v??",
    expected: 4,
  },
  {
    name: "a single known color",
    barcode: "??b?????",
    expected: 1,
  },
  {
    name: "fully illegible barcode",
    barcode: "???",
    expected: 1,
  },
];

export const totalCases: DayFourTotalTestCase[] = [
  {
    name: "the full example list",
    barcodes: ["rgbrgbrgbr", "?rv", "o??v???y", "??bg?v??", "??b?????", "???"],
    expected: 16,
  },
];
