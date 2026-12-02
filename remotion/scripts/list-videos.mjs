#!/usr/bin/env node
/**
 * Lista os vídeos (pastas de videos/ com meta.json).
 *   node scripts/list-videos.mjs            -> JSON ["slug", ...] dos renderizáveis
 *   node scripts/list-videos.mjs --changed A B   -> só os que mudaram entre os commits A e B (git diff)
 */
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const videosDir = path.join(repoRoot, 'videos');
const renderable = (slug) => {
  const m = path.join(videosDir, slug, 'meta.json');
  if (!fs.existsSync(m)) return false;
  return JSON.parse(fs.readFileSync(m, 'utf8')).status !== 'sem-narracao';
};
let slugs = fs.readdirSync(videosDir).filter((s) => fs.statSync(path.join(videosDir, s)).isDirectory());
const i = process.argv.indexOf('--changed');
if (i >= 0) {
  const [a, b] = process.argv.slice(i + 1, i + 3);
  let changed = new Set();
  const zero = /^0+$/.test(a || '');
  if (!zero && a) {
    try {
      const out = execFileSync('git', ['diff', '--name-only', a, b, '--', 'videos'], {cwd: repoRoot, encoding: 'utf8'});
      for (const f of out.split('\n')) {
        const m = f.match(/^videos\/([^/]+)\//);
        if (m) changed.add(m[1]);
      }
    } catch {
      changed = new Set(slugs); // não deu para comparar: renderiza tudo
    }
  } else {
    changed = new Set(slugs);
  }
  slugs = slugs.filter((s) => changed.has(s));
}
console.log(JSON.stringify(slugs.filter(renderable)));
