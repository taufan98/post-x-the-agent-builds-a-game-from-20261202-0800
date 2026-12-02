// Entry program for a make.fun video-on-X bounty (Node 22, standard library only).
//
// The entry itself is the X post: a short video of an AI coding agent building
// a tiny browser game (game.html in this repo) from one prompt, ending with
// make.fun's referral end card. POST.json at the repo root names that post.
// All this program does is copy POST.json into /output, where the gate reads
// it. It uses no network, no clock, and no file outside the repository, so
// the grader's two runs write identical bytes. The placeholder address in
// POST.json must be replaced with the real post before submitting.
//
// Local check (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
