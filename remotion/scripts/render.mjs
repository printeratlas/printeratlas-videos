#!/usr/bin/env node
/**
 * Renderiza UM vídeo de videos/<slug>/ para out/<slug>.mp4.
 *
 *   node scripts/render.mjs <slug> [--out ../out] [--concurrency 3] [--browser /caminho/chrome] [--frames 0-89]
 *
 * - lê videos/<slug>/meta.json (kind: "long" 16:9 | "long-def" 16:9 em TSX | "short" 9:16)
 * - monta uma pasta pública temporária = public-shared/ + videos/<slug>/public/
 * - monta as props (dados do vídeo) e chama `remotion render`
 * Não publica nada em lugar nenhum.
 */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const remotionDir = path.resolve(here, '..');
const repoRoot = path.resolve(remotionDir, '..');

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
if (!slug) {
  console.error('Uso: node scripts/render.mjs <slug> [--out DIR] [--concurrency N] [--browser CAMINHO] [--frames A-B]');
  process.exit(2);
}

const vdir = path.join(repoRoot, 'videos', slug);
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
if (!fs.existsSync(path.join(vdir, 'meta.json'))) {
  console.error(`videos/${slug}/meta.json não existe`);
  process.exit(2);
}
const meta = readJson(path.join(vdir, 'meta.json'));
if (meta.status === 'sem-narracao') {
  console.error(`videos/${slug} está marcado como "sem-narracao" (falta o áudio). Não dá para renderizar ainda.`);
  process.exit(3);
}

const outDir = path.resolve(remotionDir, opt('out', path.join(repoRoot, 'out')));
fs.mkdirSync(outDir, {recursive: true});
const outFile = path.join(outDir, `${slug}.mp4`);

// pasta pública = compartilhado + do vídeo
const stage = path.join(remotionDir, '.stage', slug);
fs.rmSync(stage, {recursive: true, force: true});
fs.mkdirSync(stage, {recursive: true});
fs.cpSync(path.join(remotionDir, 'public-shared'), stage, {recursive: true});
if (fs.existsSync(path.join(vdir, 'public'))) fs.cpSync(path.join(vdir, 'public'), stage, {recursive: true});

// props
let composition;
let props;
if (meta.kind === 'long') {
  composition = 'Tutorial';
  props = {data: {...readJson(path.join(vdir, 'video.json')), ...readJson(path.join(vdir, 'timeline.json'))}};
} else if (meta.kind === 'short') {
  composition = 'TutorialVertical';
  props = {shortId: meta.shortId, timeline: readJson(path.join(vdir, 'short.timeline.json'))};
} else if (meta.kind === 'long-def') {
  // longo 16:9 montado cena a cena em TSX (src/longs/defs), com timeline no mesmo formato dos Shorts
  composition = 'TutorialHorizontal';
  props = {longId: meta.longId, timeline: readJson(path.join(vdir, 'long.timeline.json'))};
} else {
  console.error(`kind inválido em meta.json: ${meta.kind}`);
  process.exit(2);
}
const propsFile = path.join(stage, '..', `${slug}.props.json`);
fs.writeFileSync(propsFile, JSON.stringify(props));

const cmd = [
  'remotion', 'render', 'src/index.ts', composition, outFile,
  `--props=${propsFile}`,
  `--public-dir=${stage}`,
  `--concurrency=${opt('concurrency', '3')}`,
  '--codec=h264', '--crf=18', '--x264-preset=medium', '--jpeg-quality=90',
];
const browser = opt('browser', process.env.REMOTION_BROWSER);
if (browser) cmd.push(`--browser-executable=${browser}`);
const frames = opt('frames');
if (frames) cmd.push(`--frames=${frames}`);

console.log(`Renderizando ${slug} (${meta.kind}) -> ${outFile}`);
const t0 = Date.now();
const r = spawnSync('npx', cmd, {cwd: remotionDir, stdio: 'inherit'});
console.log(`Tempo de render: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
process.exit(r.status ?? 1);
