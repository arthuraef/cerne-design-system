# Documentação do Cerne (apps/docs)

Site estático em Astro, custo zero, pt-BR, reutilizando a arquitetura do
Design Grimoar: markdown canônico com schema rígido, busca Pagefind e auditor
determinístico de drift. **Local apenas — nada foi publicado.** Decisões de
18/12/2026 implementadas: MIT, DTCG 2025.10 + Style Dictionary, Cerne
marca-mãe + 2 demos claro/escuro, fontes próprias, Lucide, motion, símbolo.

## Como rodar

```bash
cd apps/docs
npm install
npm run dev      # desenvolvimento (busca Pagefind só no build)
npm run build    # astro build + índice Pagefind em dist/
npm run preview  # serve o build, com busca funcionando
npm run audit    # auditor de drift (sai != 0 se houver problema)
```

Pré-requisito: `npm run build:tokens` na raiz já executado (gera
`packages/tokens/dist/themes.css`, usado no preview vivo).

## O que é gerado, o que é escrito

- **Tokens** (`/tokens/`): gerado dos JSON reais de `packages/tokens` —
  primitivos, semânticos por marca (valor resolvido + alias) e os pares de
  contraste validados. Nenhum valor é escrito à mão.
- **Governança** (`/governanca/`): lista de ADRs gerada de `docs/decisions/`.
- **Componentes**: cada um tem uma página em `src/content/componentes/<slug>.md`.

## Como adicionar um componente (formato da página)

1. Registre o componente em `src/lib/registry.json` (`slug`, `nome`, `origem`).
2. Crie `src/content/componentes/<slug>.md` com frontmatter completo —
   o build **falha** se faltar qualquer campo:
   `titulo`, `resumo`, `status` (`proposta|experimental|estavel|depreciado`),
   `anatomia`, `variantes`, `tamanhos`, `estados`, `acessibilidade`,
   `tokens` (caminhos reais, ex. `color.action.primary.background`),
   `faca`, `naoFaca`.
3. No corpo, inclua as seções obrigatórias: `## Anatomia`, `## Variantes`,
   `## Estados`, `## Acessibilidade`, `## Tokens`, `## Faça / Não faça`.
4. Rode `npm run audit` e `npm run build`.

Preview vivo: os 39 componentes têm (`src/components/previews/<Nome>Preview.astro`,
HTML/CSS/JS reais de `packages/components` + seletores de marca/modo via `data-brand`/`data-mode`).
O auditor exige preview para todo componente registrado — sem mock fingindo ser real.

## O que o auditor checa (`npm run audit`)

Determinístico, sem LLM, pronto para CI:

- componente registrado sem página, e página órfã sem registro;
- token documentado que não existe em `packages/tokens`;
- token semântico obrigatório sem uso documentado (direto ou via token de componente);
- token de componente sem justificativa, referenciando primitivo ou sem uso documentado;
- componente registrado sem preview vivo;
- cor bruta no CSS dos componentes;
- campo obrigatório ausente/vazio no frontmatter;
- seção obrigatória ausente no corpo da página;
- (aviso, não bloqueia) token primitivo não referenciado por nenhuma marca.

## Limites honestos

- Tokens de componente existem (MVP-104) e padrões reais estão em `/padroes/`;
  contratos dos componentes são experimentais, aguardando aprovação.
- i18n não portado: pt-BR primeiro; inglês entra na publicação (README.en.md pronto).
- Embeddings/fila do curador do Grimoar não foram portados; o auditor cobre o drift.
