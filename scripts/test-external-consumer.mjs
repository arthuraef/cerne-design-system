#!/usr/bin/env node
// Prova de consumo fora do monorepo (MVP-504): copia só os artefatos
// públicos para um diretório temporário, monta uma página usando apenas
// CSS/tokens/fontes copiados e verifica com a CLI do Cerne.
import { mkdtempSync, cpSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyContent } from '../tools/lib/cerne-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = mkdtempSync(path.join(tmpdir(), 'cerne-consumidor-'));
cpSync(path.join(root, 'packages/tokens/dist/themes.css'), path.join(dir, 'themes.css'));
cpSync(path.join(root, 'packages/components/src/cerne.css'), path.join(dir, 'cerne.css'));
cpSync(path.join(root, 'packages/components/src/cerne.js'), path.join(dir, 'cerne.js'));
cpSync(path.join(root, 'assets/fonts'), path.join(dir, 'fonts'), { recursive: true });
cpSync(path.join(root, 'LICENSE'), path.join(dir, 'LICENSE'));

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Consumidor externo</title>
<link rel="stylesheet" href="themes.css"><link rel="stylesheet" href="cerne.css"></head>
<body data-brand="cerne" data-mode="dark">
<main>
<h1 style="font-family: var(--ds-font-family-display)">Fora do monorepo</h1>
<article class="ds-card"><h2 class="ds-card__title">Card</h2>
<p class="ds-card__text">Só artefatos copiados.</p>
<div class="ds-card__actions"><button class="ds-button ds-button--primary" type="button">Agir</button></div>
</article>
<span class="ds-badge ds-badge--success">Publicado</span>
<label class="ds-switch"><input class="ds-switch__track" type="checkbox" role="switch" checked>
<span><span class="ds-switch__label">Notificações</span></span></label>
<div class="ds-table-wrap" tabindex="0" role="region" aria-label="Dados, tabela rolável">
<table class="ds-table" data-ds-table><caption>Dados</caption>
<thead><tr><th scope="col">Nome</th></tr></thead>
<tbody><tr><th scope="row">Cerne</th></tr></tbody></table></div>
<div class="ds-toast ds-toast--success" role="status"><p class="ds-toast__text">OK</p>
<button class="ds-toast__dismiss" type="button" data-ds-toast-dismiss aria-label="Dispensar">Fechar</button></div>
</main></body></html>`;
writeFileSync(path.join(dir, 'index.html'), html);

const themes = readFileSync(path.join(dir, 'themes.css'), 'utf8');
for (const needle of ['[data-brand="cerne"]', '[data-brand="cerne"][data-mode="dark"]', '--ds-font-family-display', '--ds-motion-duration-fast', '--ds-component-table-header-background', '--ds-component-badge-success-text']) {
  if (!themes.includes(needle)) throw new Error(`artefato externo sem ${needle}`);
}
if (!existsSync(path.join(dir, 'fonts/sora-400-700-latin.woff2'))) throw new Error('fonte não copiada');
const result = verifyContent(html, 'index.html');
if (!result.ok) throw new Error(`CLI reprovou consumidor externo: ${JSON.stringify(result.problems)}`);
console.log(`OK: consumidor externo em ${dir} usa só artefatos copiados e passa na verificação da CLI`);
