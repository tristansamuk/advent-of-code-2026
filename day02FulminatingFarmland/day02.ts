import { buildMap, TRACK_SEGMENT } from "./inputs";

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
  const wayPoints = mapSample.split("");

  const oldProg = program.trim().split("");
  const newProg: string[] = [];

  let currentWaypointIndex = 0;

  while (oldProg.length) {
    // What is the optimal instruction given our current position?
    let currentWaypointChar = wayPoints[currentWaypointIndex];
    let optimalInstructionIndex = wayPoints.findLastIndex(
      (char) => char === currentWaypointChar,
    );

    while (optimalInstructionIndex >= 0) {
      // Given where we are in the waypoint map, does the optimal
      // instruction exist in the current program?
      const foundInstructionIndex = oldProg.findLastIndex(
        (char) => char === wayPoints[optimalInstructionIndex],
      );
      const foundInstruction = oldProg[foundInstructionIndex] ?? "";

      if (foundInstruction) {
        // If it does, remove the optimal instruction from the old program
        // and put it at the end of the new program.
        oldProg.splice(foundInstructionIndex, 1);
        newProg.push(foundInstruction);

        // Our new waypoing position is the first instance of the character
        // contained in the found instruction
        currentWaypointIndex = wayPoints.findIndex(
          (char) => char === foundInstruction,
        );
        break;
      } else {
        // if not found, keep look for next-most optimal instruction until found
        optimalInstructionIndex--;
      }
    }
  }

  return newProg.join("");
};
