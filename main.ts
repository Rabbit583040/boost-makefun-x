// Boost X entry for make.fun bounty boost-x-daily-20261225-2000.
// The entry itself is the four quote posts on X from @Rabbit583; this program
// (Node 22, standard library only, no network) copies POSTS.json, which lists
// those posts' addresses, from the repository root to /output/POSTS.json.
// Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json copied to output');
