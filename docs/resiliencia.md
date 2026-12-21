# Resiliência a limites — o sistema se adapta, não bate no teto

Ordem do mantenedor (21/12/2026): sistema feito para erros não ocorrerem;
se uma ferramenta tem limite, o Cerne usa menos, espera ou troca de caminho
antes de bater nele. Este documento é o mapa **limite → adaptação**.
Números citados são os documentados pela ferramenta (fonte ao lado);
orçamentos internos são do Cerne e ficam bem abaixo dos tetos — estourar
orçamento é sinal para otimizar, nunca para pedir aumento de limite.

Gate automático: `npm run limites` (`scripts/verificar-limites.mjs`, roda no
`npm run ci`) falha com mensagem acionável antes de qualquer teto externo.

## Mapa

| Ferramenta | Limite documentado (fonte) | Adaptação no Cerne |
| --- | --- | --- |
| GitHub Actions | Job em runner hospedado: 6 h; cache: 10 GB/repo ([docs.github.com/en/actions/reference/limits](https://docs.github.com/en/actions/reference/limits)) | Workflows preparados com `timeout-minutes: 15/10`, cache de npm, concorrência que cancela run obsoleto e install com retry+backoff. CI local com timeout por etapa (`CERNE_CI_TIMEOUT_MS`) e dica acionável por falha. |
| GitHub Pages | Site publicado ≤ 1 GB; deploy expira em 10 min; banda soft 100 GB/mês; 10 builds/hora fora de workflow próprio ([docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)) | Orçamento interno do `dist`: 100 MB (gate). Deploy por workflow próprio (sem o teto de builds/hora). `CERNE_BASE` + `apps/docs/scripts/aplicar-base.mjs` prefixam caminhos absolutos — sem isso navegação e busca quebravam no subcaminho do projeto. |
| Pagefind (busca) | Índice é binário (gzip/wasm): não sobe pelo caminho da branch `gh-pages` via conector (só texto UTF-8) | Caminho oficial é o workflow (sobe o `dist` inteiro). Enquanto o Pages não troca para Actions, a página de busca **degrada com graça**: fallback visível com navegação, nunca página quebrada (`busca.astro` carrega o índice com try/catch e `bundlePath` com base). Gate falha se `dist` não tiver `pagefind/`. |
| jsDelivr | Pacote > 150 MB ou arquivo único do GitHub > 20 MB não suportados por padrão; sem limite de banda/requisições ([github.com/jsdelivr/jsdelivr](https://github.com/jsdelivr/jsdelivr)) | Orçamento interno: 1 MB por arquivo de consumo via CDN (gate). Versão fixa + SRI (`docs/cdn.md`, `npm run sri`). Correção 21/12/2026: URLs apontavam para `arthuraef/cerne` (inexistente); o repo é `arthuraef/cerne-design-system` — gate vigia a regressão. Se o CDN cair, o consumo suportado continua sendo npm/pacote local: CDN é conveniência, não dependência. |
| npm | Sem limite oficial documentado de tamanho de pacote; nome precisa ser distinto dos existentes (foi o que forçou `@arthuraef/cerne`) | Allowlist `files` enxuta + orçamento interno de 10 MB descompactado (gate; hoje ~2,4 MB). `prepare` reconstrói tokens no install a partir do git. Publicar versão nova continua exigindo ordem do mantenedor. |
| Registry/rede no install | Instabilidade transitória derruba `npm ci` | Retry com backoff nos workflows preparados (3 tentativas, espera crescente); cache de npm evita baixar tudo a cada run. Local: `node_modules` presente = CI roda offline (nenhum script do repo faz fetch — verificado por busca no código). |
| MCP do Cerne (local) | Transporte stdio, sem rede/cota; risco é entrada gigante travar o servidor | Teto de 1 MB por mensagem com erro acionável e servidor vivo (`tools/mcp-server.mjs`). Mesma lógica da CLI (`tools/lib/cerne-core.mjs`), sem regra paralela. |
| Penpot MCP (hospedado) | Atua só na página focada da aba aberta; 403 observado em 20/12/2026 por User-Agent/`MCP-Protocol-Version` e por sessão não conectada (registro do conector `custom.penpot`) | 403 **não** é rate limit: não repetir. `tools/lib/resiliencia.mjs` classifica 401/403/404/422 como falha rápida acionável; só 429/5xx/rede ganham retry com backoff + `Retry-After`. Código é a fonte da verdade: canvas fora do ar não bloqueia o DS — tokens entram/saem pelo JSON gerado (`npm run export:penpot`), e leitura do canvas é em lote, não chamada por chamada. |
| Evals | Evals determinísticas não executam LLM (medem o verificador) | Sem cota de modelo no CI. Caso de julgamento aparece como "não executado", nunca aprovado. Eval com agente real é manual, fora do CI, com resultado registrado. |
| axe / visual | Chromium real exige download do navegador e baselines locais | Fora do CI principal por desenho: axe em jsdom roda sempre; axe de navegador e regressão visual são locais (`test:axe:browser`, `test:visual`), com mensagem acionável quando o navegador/baseline falta. |
| Build de tokens/docs | Style Dictionary + Astro são locais e determinísticos | Sem rede no build; drift de manifesto/llms/Elyx/Penpot é gate do auditor com o comando de regeneração na mensagem. |
| Conector GitHub (Muse) | Push só de texto UTF-8, sem binários e sem `.github/workflows` | Workflows vivem preparados em `docs/workflows-preparados/` (gate confere timeout+cache) e o mantenedor copia. Fontes woff2 e índice Pagefind nunca dependem desse caminho: vão pelo workflow ou pelo jsDelivr da tag. |

## Retry: onde existe e onde não deve existir

`tools/lib/resiliencia.mjs` (`comRetry`, `fetchResiliente`, testes em
`tests/resiliencia.test.mjs`):

- **Repete** com backoff exponencial + jitter (teto 30 s), respeitando
  `Retry-After`: 429, 5xx, erro de rede, timeout (15 s por tentativa).
- **Não repete**: 400/401/403/404/409/422 — é configuração, permissão ou
  ausência. Repetir consome cota e esconde a causa; a mensagem diz o que
  conferir.

Hoje nenhum script do repo faz fetch em produção; a biblioteca é o caminho
obrigatório para qualquer código futuro que toque rede (ex.: verificar CDN
após publicar tag), para o comportamento nascer certo em vez de improvisado.

## O que depende do mantenedor (não automatizável pelo conector)

1. Copiar `docs/workflows-preparados/ci.yml` e `deploy-docs.yml` para
   `.github/workflows/` (substituindo os atuais).
2. Settings → Pages → Source: **GitHub Actions**; rodar o deploy uma vez.
   Só então a busca Pagefind volta no site publicado (índice binário sobe
   pelo workflow). Até lá, o fallback gracioso é o comportamento esperado.
3. Publicar nova versão no npm continua sendo ordem explícita — nada aqui
   publica sozinho.
