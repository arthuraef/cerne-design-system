# Regressão visual e teclado em navegador real

Teste: `tests/visual.test.mjs` (playwright-core + Chromium headless shell).
Fora do CI principal de propósito: o navegador pesa ~132 MiB de download e os
baselines dependem de máquina/fonte.

## Comandos

```bash
npx playwright-core install chromium-headless-shell  # uma vez, ~132 MiB
npm run test:visual          # compara com os baselines locais
npm run test:visual:update   # regenera os baselines
```

Se o executável estiver em outro lugar, aponte `CERNE_CHROMIUM=/caminho/chrome`.
Sem a variável, o teste procura em `~/.cache/ms-playwright`.

## Cobertura

- Screenshots 1280×800, marca-mãe Cerne, claro e escuro: home, tokens e os
  verbetes Button, Dialog, Menu e Tabs (12 imagens).
- Teclado real: Tabs com setas, Menu abre/navega/Escape devolve foco, Dialog
  abre com foco dentro/Escape fecha, foco visível no primeiro Tab.
- Diff com pixelmatch (threshold 0,1) e tolerância de 0,1% dos pixels;
  acima disso grava `*.diff.png` e `*.actual.png` ao lado do baseline.

## Baselines

Ficam em `tests/visual-baseline/`, **fora do git** (`.gitignore`): são
artefato local regenerável, não fonte. Mudança visual intencional =
`npm run test:visual:update` e conferir as imagens novas antes de seguir.
Contadores da home (tokens/componentes) aparecem no screenshot: expandir o
sistema muda o baseline da home legitimamente.

## Limitações

- Não roda no CI principal nem no GitHub ainda; é verificação local do
  mantenedor/agente antes de publicar.
- Screenshot é do viewport, não da página inteira.
- Não substitui revisão manual com leitor de tela.
