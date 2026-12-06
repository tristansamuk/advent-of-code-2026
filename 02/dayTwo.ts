import { TRACK_SEGMENT } from "./input";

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

/*

- Whenever the robot is about to move, it should always get the instruction that would cause it to move the furthest.
- Find the letter in the pgram the will take the robot furtherest along the waypoing
- the track: roygbvroygbv...
- examples rybryb -> rrbbyy
    - Start at red on the track -> red goes first in the program because it's 6 away on the track
    - Now we're on red, so another red takes us the farthest
    - We're on red again, but there are no more reds in the program
    - So we look at the track work backwards from r: the next letter the program contains will take us the fartherst
    - We put that number next in the program and repeat until there are no more instructions to rearrange
- Is thre a way to do this without a nested loop?
*/

export const rearrangeProgram = (program: string): string => {
  const mapSample = TRACK_SEGMENT + TRACK_SEGMENT;
  const track = mapSample.split("");
  const oldProg = program.split("");
  const newProg: string[] = [];

  for (let i = 0; i < track.length; i++) {
    // should this be a while loop?
    let currentPosition = track[i];
    let optimalInstructionIndex = track.findLastIndex(
      (char) => char === currentPosition,
    );

    let shouldContinue = true;

    while (optimalInstructionIndex >= 0 && shouldContinue) {
      // find the index of the next occuring optimal instruction in the program
      const foundInstructionIndex = oldProg.findLastIndex(
        (item) => item === track[optimalInstructionIndex],
      );
      const foundInstruction = oldProg[foundInstructionIndex] ?? "";

      if (foundInstruction) {
        // if found, put into the new program array and remove the element from the old program
        newProg.push(foundInstruction);
        oldProg.splice(foundInstructionIndex, 1);
        shouldContinue = false;
      } else {
        // if not found, keep look for next-most optimal instruction until found
        optimalInstructionIndex--;
      }
    }

    // set the iterator to index of the first instance foundInstruction char on the track
  }

  return newProg.join("");
};
