// Senja Cermin — hand-in program.
// Copies the playable game and its screenshots to the output directory and
// writes the dossier the judge reads, using the kit's own library so the
// gate can rebuild it byte for byte.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Dossier caps for this bounty: 160 KiB of source text, at most four
// screenshots of at most 256 KiB each.
const CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

function requireDir(name: string): string {
  const dir = join(here, name);
  if (!existsSync(dir)) throw new Error(`senja-cermin: missing ${name}/ beside main.ts`);
  return dir;
}

function copyTree(name: string): number {
  const from = requireDir(name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
  return readdirSync(to).length;
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const gameFiles = copyTree('game');
  const shots = copyTree('screenshots');
  if (shots < 3 || shots > 4) {
    throw new Error(`senja-cermin: expected 3 or 4 screenshots, found ${shots}`);
  }
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    `senja-cermin: handed in ${gameFiles} game entries, ${shots} screenshots, ` +
    `dossier ${dossier.byteLength} bytes -> ${outputDir}`,
  );
}

main();
