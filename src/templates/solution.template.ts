import { readInput } from '../../../src/utils/input';

const solve = (input: string): number => {
  const _lines = input.trim().split('\n');

  // TODO: Implement solution

  return 0;
};

const part1 = (input: string): number => {
  return solve(input);
};

const part2 = (_input: string): number => {
  // TODO: Implement part 2
  return 0;
};

// Run if this file is executed directly
if (import.meta.main) {
  const input = readInput(__dirname);
  console.log('Part 1:', part1(input));
  console.log('Part 2:', part2(input));
}

export { part1, part2 };
