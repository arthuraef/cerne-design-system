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

## Rampas primitivas por luminosidade percebida (28/12/2026)

Auditoria aprovada por Arthur em 25/12/2026 (referência: escala de cinzas
em OKLCH, fundir degraus redundantes). Medida a luminosidade OKLCH (L,
0–100) de cada degrau numerado das famílias primitivas, sete pares
vizinhos estavam a menos de 3 pontos — perto demais para o olho separar:

| Par vizinho | Antes (ΔL) | Papéis que os degraus carregam |
|---|---|---|
| `warm.200` × `warm.300` | 1,5 | hover secundário × pressed/borda padrão |
| `warm.500` × `warm.600` | 2,1 | foco/borda secundária × borda forte |
| `green.50` × `green.100` | 2,0 | superfície × camada 02/fundo secundário |
| `orange.50` × `orange.100` | 2,5 | superfície × camada 02/fundo secundário |
| `floresta.600/650/700` | 2,6 / 2,6 | camada 03/hover × pressed × camada 02 |
| `terracota.600/650/700` | 2,6 / 2,6 | camada 03/hover × pressed × camada 02 |
| `neutral.900` × `neutral.950` | 0,6 | texto alto contraste × texto/overlay Terracota |

Fundir esses degraus apagaria distinções de estado e de camada
(hover ≠ pressed, superfície ≠ camada), então a correção foi afastar os
valores — mesmo matiz e croma, só luminosidade — até cada vizinho distar
ao menos 3 pontos: `warm.300` #DDD3C2→#D8CEBD, `warm.600`
#7A6A55→#776752, `green.100` #DCFCE7→#D8F8E3, `green.200`
#BBF7D0→#B9F5CE (para não colar no 300), `orange.100` #FFEDD5→#FDEBD3,
`floresta.600` #2E4F38→#32533B, `floresta.700` #24402E→#223E2C,
`terracota.600` #5C3A24→#603D27, `terracota.700` #4A2E1D→#482C1B e
`neutral.950` #1C1917→#13100E. Nenhum token foi removido e todos os
pares de `CONTRAST_PAIRS` seguem passando — o alvo de contraste continua
mandando sobre o espaçamento.

Contrato daqui em diante, cobrado no build (`validatePrimitiveRamps`,
gate `[RAMP_STEP]` em `packages/tokens/scripts/build.mjs`): degrau novo
de rampa primitiva nasce a pelo menos 3 pontos OKLCH de cada vizinho; se
não couber, funde com o vizinho em vez de criar degrau redundante. Fora
da regra ficam as séries categóricas de gráfico
(`chartLight`/`chartDark`/`chartContrast`, que distinguem por matiz) e
conjuntos de papéis sem numeração de degrau (`feedbackDark`).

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
