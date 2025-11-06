# aoc-coop

A TypeScript-based Advent of Code solution runner built with Bun.

## Setup

```bash
bun install
```

### Environment Variables

To automatically fetch inputs from Advent of Code, create a `.env` file:

```bash
cp .env.example .env
```

Then edit `.env` with your values:
- `AOC_COOKIE`: Your Advent of Code session cookie (get from browser DevTools > Application > Cookies)
- `AOC_REPO`: Your repository URL (for the User-Agent header)
- `AOC_CONTACT`: Your contact email (for the User-Agent header)

If these are not set, input files will be created empty and you'll need to add input manually.

## Usage

### Scaffold a Random Problem

Randomly selects a past Advent of Code problem and creates the file structure:

```bash
bun scaffold
# or
bun new
```

This will:
- Pick a random year (2015 - latest) and day (1-25)
- Print the problem URL
- Create `problems/{year}/{day}/solution.ts`
- Fetch your real input from Advent of Code (if env vars are set)
- Create `test-input.txt` and `input.txt` in the same directory

### Scaffold a Specific Problem

```bash
bun scaffold --year 2023 --day 1
# or with short flags
bun scaffold -y 2023 -d 1
```

### Run a Solution

Run any problem solution using the `aoc` command:

```bash
bun aoc --year 2023 --day 1
# or with short flags
bun aoc -y 2023 -d 1
```

Or run the solution file directly:

```bash
bun problems/2023/01/solution.ts
```

## Project Structure

```
aoc-coop/
├── problems/              # Solution files
│   └── {year}/
│       └── {day}/
│           ├── solution.ts        # Your solution
│           ├── input.txt          # Real input (auto-fetched)
│           └── test-input.txt     # Test input (manual)
└── src/
    ├── cli/              # CLI scripts
    ├── utils/            # Utility functions
    └── templates/        # Solution template
```

## Solution Template

Each scaffolded solution includes:
- `part1()` and `part2()` functions
- Automatic input reading from the same directory (uses `__dirname`)
- Export of both functions for testing
- Support for both test input and real input via `readInput(__dirname)` or `readInput(__dirname, true)` for test input
