// Entry program for "Wallet Horoscopes for Next Week"
// (u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969).
//
// The entry is a single line: next week's horoscope for a crypto
// wallet, written for a tired degen judge. It must read as a
// horoscope, land a laugh, and feel painfully true of a real
// wallet's week. The grader runs this program and reads the line
// it writes to entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft leaned on stock trading slang
// ("green candle", "sell too early") and a punch every degen
// has already heard. The revision keeps the horoscope frame
// ("the stars align") but swaps the chart for the wallet's
// real week: it moons the morning after you already swapped
// it for groceries and rent. The mundane bills make the
// missed moon hurt, and "the morning after" is a sharper,
// more specific timing than "five minutes too early".
export const ENTRY_LINE =
  "Next week, your wallet's stars align: it moons the morning after you swap it for groceries and rent.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 140 characters, not only white space, a single line of at most
// 20 words. Fail loudly here rather than shipping an invalid entry.
const words = ENTRY_LINE.trim().split(/\s+/).length;
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 140 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n') ||
  words > 20
) {
  throw new Error(
    `entry must be one line of 1 to 140 characters and at most 20 words, got ${ENTRY_LINE.length} characters and ${words} words`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters, ${words} words)`);
