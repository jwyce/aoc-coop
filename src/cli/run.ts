#!/usr/bin/env bun
import { spawn } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

interface RunOptions {
  year?: number;
  day?: number;
  path?: string;
}

const run = async (options: RunOptions) => {
  let solutionPath: string;

  if (options.path) {
    solutionPath = options.path;
  } else if (options.year && options.day) {
    const dayPadded = options.day.toString().padStart(2, '0');
    solutionPath = join(
      process.cwd(),
      'problems',
      options.year.toString(),
      dayPadded,
      'solution.ts',
    );
  } else {
    console.error('❌ Please provide either --path or both --year and --day');
    process.exit(1);
  }

  if (!existsSync(solutionPath)) {
    console.error(`❌ Solution file not found: ${solutionPath}`);
    process.exit(1);
  }

  console.log(`🎄 Running: ${solutionPath}\n`);

  // Run the solution as a subprocess
  const child = spawn('bun', [solutionPath], {
    stdio: 'inherit',
    cwd: process.cwd(),
  });

  child.on('error', (error) => {
    console.error('❌ Error running solution:', error);
    process.exit(1);
  });

  child.on('exit', (code) => {
    if (code !== 0) {
      process.exit(code ?? 1);
    }
  });
};

// Parse CLI arguments
const args = process.argv.slice(2);
const options: RunOptions = {};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--year' || args[i] === '-y') {
    options.year = parseInt(args[i + 1], 10);
    i++;
  } else if (args[i] === '--day' || args[i] === '-d') {
    options.day = parseInt(args[i + 1], 10);
    i++;
  } else if (args[i] === '--path' || args[i] === '-p') {
    options.path = args[i + 1];
    i++;
  }
}

if (import.meta.main) {
  run(options);
}

export { run };
