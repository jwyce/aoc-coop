export interface Problem {
  year: number;
  day: number;
}

export const getRandomProblem = (): Problem => {
  // Advent of Code started in 2015
  const startYear = 2015;
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1; // 0-indexed

  // If we're before December of current year, only go up to last year
  const maxYear = currentMonth >= 12 ? currentYear : currentYear - 1;

  // Random year between 2015 and latest complete year
  const year = Math.floor(Math.random() * (maxYear - startYear + 1)) + startYear;

  // Random day between 1 and 25
  const day = Math.floor(Math.random() * 25) + 1;

  return { year, day };
};

export const getProblemUrl = (year: number, day: number): string => {
  return `https://adventofcode.com/${year}/day/${day}`;
};

export const formatProblemName = (year: number, day: number): string => {
  return `${year}/day${day.toString().padStart(2, '0')}`;
};
