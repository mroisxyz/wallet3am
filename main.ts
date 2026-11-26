// At 3 AM the device declines: its firmware is otherwise engaged.
// hello, batch, orders, slot: four little words that schedule the refusal.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(here, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const line = 'Cannot sign. It is 3 AM and my firmware has entered a meeting about a meeting.';

mkdirSync(outputDir, { recursive: true });
const target = resolve(outputDir, 'entry.txt');
writeFileSync(target, line, 'utf8');
console.log(`wrote ${Buffer.byteLength(line, 'utf8')} bytes to ${target}`);
