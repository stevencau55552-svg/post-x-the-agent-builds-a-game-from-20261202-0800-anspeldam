// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (Node 22, standard library only).
//
// The entry is the X post itself: my agent made a short vertical video showing one
// prompt, the agent building a tiny browser game (Star Catcher, one HTML file), and
// the finished game running, ending with make.fun's official referral end card.
// POST.json at the repository root names that post; this program's whole job is to
// copy POST.json to the output directory, where the gate reads it.
//
// The grader runs the program twice in a sandbox with the repository at /bot and a
// writable /output. Outside the sandbox, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for those paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`failed to copy POST.json from ${source} to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
