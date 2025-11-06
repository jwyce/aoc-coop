import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

export const readInput = (problemDir: string, useTestInput = false): string => {
  const inputFile = useTestInput ? 'test-input.txt' : 'input.txt';
  const inputPath = join(problemDir, inputFile);

  if (!existsSync(inputPath)) {
    throw new Error(`Input file not found: ${inputPath}`);
  }

  return readFileSync(inputPath, 'utf-8');
};

export const getInputPath = (year: number, day: number, isTest = false): string => {
  const filename = isTest ? 'test-input.txt' : 'input.txt';
  const dayPadded = day.toString().padStart(2, '0');
  return join(process.cwd(), 'problems', `${year}`, dayPadded, filename);
};
