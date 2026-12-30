#!/usr/bin/env node
// Gera cerne.manifest.json + o contexto publicado junto das docs
// (apps/docs/public/: llms.txt, cerne.manifest.json e a skill de
// consumo) das fontes reais. O deploy das docs serve esses arquivos,
// então o consumidor externo lê sempre a versão do main publicado.
//   npm run manifest          regenera os dois arquivos
//   npm run manifest:check    falha (exit 1) se algum estiver desatualizado
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { repoRoot, loadSources, manifestText, buildLlmsTxt } from './lib/cerne-core.mjs';

const check = process.argv.includes('--check');
const sources = loadSources();
const skill = readFileSync(path.join(repoRoot, 'skills/cerne-consumidor/SKILL.md'), 'utf8');
const targets = [
  ['cerne.manifest.json', manifestText(sources)],
  ['apps/docs/public/llms.txt', buildLlmsTxt(sources)],
  ['apps/docs/public/cerne.manifest.json', manifestText(sources)],
  ['apps/docs/public/skills/cerne-consumidor/SKILL.md', skill],
];

let stale = 0;
for (const [relative, content] of targets) {
  const dest = path.join(repoRoot, relative);
  if (check) {
    const current = existsSync(dest) ? readFileSync(dest, 'utf8') : null;
    if (current !== content) {
      stale += 1;
      console.error(`✗ desatualizado: ${relative} — rode "npm run manifest" e revise o diff`);
    } else {
      console.log(`OK ${relative} em dia com as fontes`);
    }
  } else {
    mkdirSync(path.dirname(dest), { recursive: true });
    writeFileSync(dest, content);
    console.log(`gerado: ${relative}`);
  }
}
if (check && stale > 0) process.exit(1);
