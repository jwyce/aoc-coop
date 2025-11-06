#!/usr/bin/env bun
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { getProblemUrl, getRandomProblem } from '../utils/aoc';
import { fetchInput } from '../utils/fetch-input';

interface ScaffoldOptions {
  year?: number;
  day?: number;
}

const scaffold = async (options: ScaffoldOptions = {}) => {
  // Get problem (either specified or random)
  const problem =
    options.year && options.day ? { year: options.year, day: options.day } : getRandomProblem();

  const { year, day } = problem;
  const dayPadded = day.toString().padStart(2, '0');

  console.log(`\n🎄 Scaffolding Advent of Code ${year} - Day ${day}`);
  console.log(`🔗 ${getProblemUrl(year, day)}\n`);

  // Create directory
  const problemDir = join(process.cwd(), 'problems', year.toString(), dayPadded);

  if (existsSync(problemDir)) {
    console.log(`⚠️  Problem already exists at: ${problemDir}`);
    console.log(`🔗 ${getProblemUrl(year, day)}`);
    return;
  }

  mkdirSync(problemDir, { recursive: true });

  // Copy solution template
  const templatePath = join(process.cwd(), 'src', 'templates', 'solution.template.ts');
  const solutionPath = join(problemDir, 'solution.ts');
  copyFileSync(templatePath, solutionPath);

  // Create input files
  const testInputPath = join(problemDir, 'test-input.txt');
  const inputPath = join(problemDir, 'input.txt');

  // Create empty test input file
  writeFileSync(testInputPath, '');

  // Fetch real input from Advent of Code
  const cookie = process.env.AOC_COOKIE;
  const repo = process.env.AOC_REPO;
  const contact = process.env.AOC_CONTACT;

  let inputFetched = false;

  if (cookie && repo && contact) {
    try {
      console.log('📥 Fetching input from Advent of Code...');
      const input = await fetchInput({
        year,
        day,
        cookie,
        userAgent: `${repo} by ${contact}`,
      });
      writeFileSync(inputPath, input);
      console.log('✅ Input fetched successfully!\n');
      inputFetched = true;
    } catch (error) {
      console.warn(`⚠️  Failed to fetch input: ${error instanceof Error ? error.message : error}`);
      console.warn('💡 Creating empty input.txt file. You can add input manually.\n');
      writeFileSync(inputPath, '');
    }
  } else {
    console.warn('⚠️  Missing environment variables (AOC_COOKIE, AOC_REPO, AOC_CONTACT)');
    console.warn('💡 Creating empty input.txt file. You can add input manually.\n');
    writeFileSync(inputPath, '');
  }

  console.log(`✅ Created problem structure:`);
  console.log(`   📂 ${problemDir}`);
  console.log(`   📄 ${solutionPath}`);
  console.log(`   📄 ${testInputPath}`);
  console.log(`   📄 ${inputPath}${inputFetched ? ' (fetched)' : ' (empty)'}`);
  console.log(`\n🚀 Run with: bun aoc -y ${year} -d ${day}`);
};

// Parse CLI arguments
const args = process.argv.slice(2);
const options: ScaffoldOptions = {};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--year' || args[i] === '-y') {
    options.year = parseInt(args[i + 1], 10);
    i++;
  } else if (args[i] === '--day' || args[i] === '-d') {
    options.day = parseInt(args[i + 1], 10);
    i++;
  }
}

if (import.meta.main) {
  await scaffold(options);
}

export { scaffold };
