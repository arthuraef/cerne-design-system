#!/usr/bin/env node
// Gera hashes SRI (sha384) dos arquivos de consumo via CDN e os exemplos
// de <link>/<script> com versão fixa. Uso:
//   npm run sri            (versão do package.json)
//   node scripts/sri.mjs v0.1.0
// Os hashes são dos arquivos locais atuais; confira de novo após publicar a tag.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const tag = process.argv[2] ?? `v${pkg.version}`;
const base = `https://cdn.jsdelivr.net/gh/arthuraef/cerne-design-system@${tag}`;

const FILES = [
  ['packages/tokens/dist/themes.css', 'css'],
  ['packages/components/src/cerne.css', 'css'],
  ['packages/components/src/fonts.css', 'css'],
  ['packages/components/src/cerne.js', 'js'],
];

export function sriOf(file) {
  const bytes = readFileSync(path.join(root, file));
  return `sha384-${createHash('sha384').update(bytes).digest('base64')}`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(`<!-- Cerne ${tag} via jsDelivr (versão fixa + SRI) -->`);
  for (const [file, kind] of FILES) {
    const integrity = sriOf(file);
    if (kind === 'css') console.log(`<link rel="stylesheet" href="${base}/${file}" integrity="${integrity}" crossorigin="anonymous">`);
    else console.log(`<script src="${base}/${file}" integrity="${integrity}" crossorigin="anonymous" defer></script>`);
  }
}
