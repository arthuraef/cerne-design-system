#!/usr/bin/env node
// Exportação preparatória para canvas/React (ponte Elyx, docs/ponte-elyx.md).
// Gera exports/elyx/tokens.json + exports/elyx/tokens.css das fontes reais.
// NÃO é o formato .elyx e compatibilidade com o Elyx ainda não foi testada.
//   npm run export:elyx           regenera
//   npm run export:elyx -- --check  falha se desatualizado
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { repoRoot, loadSources, buildElyxExport } from './lib/cerne-core.mjs';

const check = process.argv.includes('--check');
const { tokensJson, css } = buildElyxExport(loadSources());
const targets = [
  ['exports/elyx/tokens.json', tokensJson],
  ['exports/elyx/tokens.css', css],
];
let stale = 0;
for (const [relative, content] of targets) {
  const dest = path.join(repoRoot, relative);
  if (check) {
    const current = existsSync(dest) ? readFileSync(dest, 'utf8') : null;
    if (current !== content) { stale += 1; console.error(`✗ desatualizado: ${relative} — rode "npm run export:elyx"`); }
    else console.log(`OK ${relative} em dia`);
  } else {
    mkdirSync(path.dirname(dest), { recursive: true });
    writeFileSync(dest, content);
    console.log(`gerado: ${relative}`);
  }
}
if (check && stale > 0) process.exit(1);
