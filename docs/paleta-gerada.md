# Paleta gerada com contraste por construção

Ferramenta: `packages/tokens/scripts/generate-palette.mjs`
(`npm run palette:generate -- --seed '#FFD400' --target AAA`).

A partir de uma cor-semente, gera os papéis semânticos pareados de uma
marca — superfície/texto (on-surface), primário/texto (on-primary),
secundário, ghost, perigo, feedback, foco, bordas, camadas — buscando por
bisseção na luminosidade HSL o valor mais próximo do alvo estético que já
nasce satisfazendo o contraste mínimo contra todos os fundos declarados do
papel. O solver só devolve cor que passa; alvo impossível lança
`PALETTE_UNSOLVABLE` em vez de devolver cor reprovada.

Alvos: `AA` (texto 4,5:1, não-texto 3:1) e `AAA` (texto 7:1, não-texto
4,5:1) — os mesmos mínimos que o build cobra em `CONTRAST_PAIRS`.

## Marca de demonstração gerada

`examples/paleta-gerada/demo-gerada.tokens.json` (+ `.dark`) foi gerada da
semente difícil `#FFD400` (amarelo puro) com alvo AAA, claro e escuro, em
DTCG 2025.10. É uma demo gerada, **não** uma quarta marca oficial: as
marcas do sistema continuam Cerne + Demo Terracota + Demo Floresta
(ADR-0014). Para adotar uma paleta gerada como marca, o mantenedor move os
arquivos para `packages/tokens/src/brands/` e registra o id — decisão dele.

## Garantia e limites

- Testes (`tests/palette.test.mjs`) provam todos os pares declarados para
  10 sementes difíceis (amarelo, branco, preto, cinza, neon, pastel…) ×
  AA/AAA × claro/escuro, e que a demo versionada passa no gate
  `validateBrand` do build e é reproduzível da semente.
- A garantia cobre os pares declarados em `CONTRAST_PAIRS`, não qualquer
  combinação que um consumidor invente.
- Matiz e saturação vêm da semente; sementes acromáticas geram paleta
  neutra. Estética continua sendo julgamento humano — a ferramenta garante
  contraste, não gosto.
