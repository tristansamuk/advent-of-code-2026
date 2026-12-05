export const calculateDistance = (input: string, program: string) => {
  const map = input.split("");
  const instructions = program.split("");

  let totalDistance = 0;

  for (let i = 0; i <= instructions.length; i++) {
    const remainingMap = map.slice(totalDistance);

    const instruction = instructions[i];

    if (instruction) {
      const currentMapChar = map[totalDistance];
      const shouldSkipFirstChar = currentMapChar === instruction;

      const distance = shouldSkipFirstChar
        ? remainingMap.slice(1).indexOf(instruction) + 1
        : remainingMap.indexOf(instruction);

      totalDistance += distance;
    }
  }

  return totalDistance;
};
