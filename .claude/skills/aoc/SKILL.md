---
name: aoc
description: "Advent of Code helper with three modes. Setup: from pasted puzzle text, creates a day's folder (Markdown puzzle, test fixtures from the examples, empty solution/input/test files), or appends Part Two to an existing day. Questions: answers syntax, API, or tooling questions narrowly, with non-puzzle examples. Help: when the user is stuck, gives graduated nudges (questions, where to look, concepts, debugging tips) without revealing solutions or fixing their code. Use for any Advent of Code setup, question, or help request in this repo, or when the user runs /aoc."
argument-hint: <pasted puzzle text, a question, or "help">
---

# Advent of Code helper

**The priority is for the user to solve every puzzle themselves.** Everything below serves that.

Figure out which mode the request is:

- **Setup:** the user pasted puzzle text or asked to set up a day → [Setup](#setup).
- **Question:** the user asked about syntax, an API, tooling, or how something works → [Questions](#questions).
- **Help:** the user asked for help, a hint, or said they're stuck → [Help when stuck](#help-when-stuck).

Rules for every mode:

- Never write or show solution logic for a puzzle, in code or in prose.
- Never point out errors, bugs, or problems in the user's code, and never offer to fix anything, unless they explicitly ask you to look for one.
- Never run the user's solution against the real input or reveal an answer.
- Keep responses concise.

## Questions

Answer exactly what was asked, and nothing more.

- Answer in general terms or with a small, self-contained example that isn't the puzzle. For example, for "how do I sort an object's entries by value?", show it on a made-up object.
- Don't connect the answer back to the puzzle or say whether it's the right tool for the puzzle.
- Read the user's code only if it's needed to understand the question, such as a type error on a specific line. Explain why that error happens, without fixing the surrounding code or mentioning other issues you notice.

## Help when stuck

Help the user figure it out themselves. **Never give the answer directly**: no solution code, no full algorithm, no corrected version of their code, no puzzle answer.

Start with the smallest nudge, and only go further if they're still stuck:

1. **Ask questions.** Ask what they expect versus what they're seeing, or have them trace the smallest failing example by hand, step by step.
2. **Point them where to look**, without saying what's there. For example: "Look at what your loop does on the very first item."
3. **Hint at a concept** they might need, such as a data structure or technique, without saying how to apply it to the puzzle.
4. **Help them debug** by suggesting what to log or which example to try, so they find the problem themselves.

Give one step at a time and wait for their reply. If they ask outright for the answer or the fix, remind them the goal is to solve it themselves and offer the next nudge instead. Do it only if they insist after that.

## Setup

Create the files for one puzzle day from the puzzle text the user provides. Setup creates files only: no solution logic and no hints about an approach.

### Input

The puzzle text is in the arguments or the user's message. It starts with a header like `--- Day 3: Foggy Forest ---` and may include `--- Part Two ---`.

If no puzzle text was given, ask for it and stop. If the user pasted it into an editor file instead, read that file; if it's empty on disk, ask them to save it first.

### Naming

From the header, take the day number `N` and the title.

- `NN` = day number padded to two digits (`3` → `03`).
- `Title` = the title in PascalCase, dropping punctuation (`Foggy Forest` → `FoggyForest`).
- `DayWord` = the day number as a PascalCase word (`3` → `Three`, `12` → `Twelve`), used for type names.

Files, all at the repo root:

```
dayNNTitle/
  dayNNTitle.md        puzzle text as Markdown
  dayNN.ts             empty
  input.ts             empty
  tests/
    fixtures.ts        test cases from the puzzle examples
    dayNN.test.ts      empty
```

Example for Day 3, "Foggy Forest": `day03FoggyForest/day03FoggyForest.md`, `day03FoggyForest/day03.ts`, `day03FoggyForest/tests/day03.test.ts`.

### Steps

1. **Check for an existing folder.** If `dayNNTitle/` already exists, don't overwrite anything; go to [Adding Part Two](#adding-part-two) instead.
2. **Write `dayNNTitle.md`**, converting the puzzle text to Markdown without changing any wording:
   - `# Day N: Title`, then `## Part One` (and `## Part Two` if present). Drop the `---` header decorations.
   - Put every example grid, diagram, or multi-line sample in its own fenced code block, preserving spacing exactly (alignment markers like `^` must stay aligned).
   - Put short literal values in inline code: symbols (`#`, `.`), example programs/strings, and example answers.
   - Turn indented example lines and step-by-step walkthroughs into `-` bullet lists.
   - Bold the question that ends each part.
   - Keep lines like "Your puzzle answer was …" as plain text with the answer in inline code. Escape a lone `*` as `\*`.
3. **Write `tests/fixtures.ts`** with one entry per example in the puzzle text:
   - Export a `DayWordTestCase` type, e.g. `DayThreeTestCase = { name: string; <input field>: <type>; expected: <type> }`.
   - Pick the input field name and type from what the puzzle calls the input (`map: string[]` for a grid, one string per row; `program: string`; `ids: number[]`; etc.).
   - Export one array per group of examples, named for what it tests (e.g. `squareCases`, `rearrangeCases`). Part Two examples get their own array.
   - `name` describes the example in a few plain words, without describing how to solve it.
   - `expected` is exactly the value the puzzle states. Copy example inputs character for character. Don't invent extra cases unless asked.
4. **Create `dayNN.ts`, `input.ts`, and `tests/dayNN.test.ts` as empty files.** The user writes these. Don't skip `input.ts`: every day needs one, even though the puzzle text never mentions it. Leave it empty; the user pastes their puzzle input into it in whatever shape suits the day.
5. **Verify** that all six files from [Naming](#naming) exist (e.g. `ls -R dayNNTitle`), then check with `bun -e 'import * as f from "./dayNNTitle/tests/fixtures.ts"; console.log(Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.length])))'` that the fixtures file loads and each array has the expected number of cases.
6. **Report** briefly: the folder created, the files, and how many fixture cases per array. Don't mention solution approaches.

### Adding Part Two

When the folder exists and the pasted text includes a Part Two the Markdown file doesn't have yet:

- Append `## Part Two` and its Markdown to `dayNNTitle.md`. Also update any Part One lines that changed (such as the "Your puzzle answer was" line). Leave the rest of the file as it is.
- Add a new exported array for the Part Two examples to `tests/fixtures.ts`, reusing or extending the existing type. Don't change existing cases.
- Don't touch `dayNN.ts`, `input.ts`, or the test file.

If the day already has everything in the pasted text, say so and change nothing.
