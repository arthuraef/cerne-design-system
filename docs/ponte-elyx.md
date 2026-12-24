# Ponte Elyx — preparação honesta

Estado em 18/12/2026: o Elyx **ainda não está instalado** (instalação no Mac
do mantenedor agendada para 19/12/2026). Nada aqui afirma compatibilidade
testada com o Elyx, e nenhum formato `.elyx` foi inventado.

## O que já está pronto para consumir

Gerado das fontes reais por `npm run export:elyx` (a auditoria falha se
ficar desatualizado):

- `exports/elyx/tokens.json` — marcas, tokens semânticos e de componente com
  variável CSS, alias, justificativa e valores por marca e modo; componentes com
  classes `ds-*` e tokens que consomem.
- `exports/elyx/tokens.css` — variáveis CSS `--ds-*` escopadas por
  `[data-brand="..."]`, prontas para qualquer canvas ou app React importar.
- `packages/components/src/cerne.css` + `cerne.js` — os 39 componentes em
  HTML/CSS/JS sem dependências, consumindo só os tokens acima.
- `cerne.manifest.json` e `npm run cerne -- context` — o mesmo conteúdo em
  formato de manifesto/contexto para um agente ler dentro do canvas.

## Como consumir quando o Elyx estiver instalado

1. Importar `exports/elyx/tokens.css` e `packages/components/src/cerne.css`
   no projeto/canvas e marcar a raiz com `data-brand="cerne"` (ou `demo-terracota`/`demo-floresta`; `data-mode="dark"` para o escuro).
2. Compor com as classes `ds-*` documentadas na documentação — ou importar os
   componentes React quando essa camada existir (decisão tomada: React depois do núcleo CSS/HTML).
3. Dar ao agente do canvas o contexto (`npm run cerne -- context`) e exigir
   `npm run cerne -- verify <arquivo>` antes de aceitar uma composição.
4. Trocar a marca só mudando `data-brand`; comportamento e acessibilidade
   não mudam por marca.

## O que só pode ser validado no Mac (19/12/2026)

- Se o Elyx importa CSS variables e componentes HTML/CSS do jeito esperado,
  ou se pede um formato próprio de tokens/componentes.
- Como o agente do Elyx (CLI/Jets) lê o manifesto/contexto e se respeita as
  regras (Button é ação, sem valor bruto, sem classe inventada).
- Se vale gerar um arquivo no formato do Elyx a partir de
  `exports/elyx/tokens.json`. A fonte da verdade já está decidida: **código**
  (tokens DTCG + contratos); o Elyx é canvas de consumo, nunca fonte.

## Validação no Mac — 19/12/2026

Elyx instalado e aberto no Mac do mantenedor. "Add Elyx to your project" →
Local → pasta do Cerne. Sem agente conectado, o Elyx oferece configurar um
agente (Claude/ChatGPT/xAI na assinatura do mantenedor — ele optou por não
autorizar) ou **Create Empty Project**. O projeto vazio criou apenas
`elyx.json` na raiz (`git.flow: relaxed`, `files.include: ["."]`), registrado
no repositório. A CLI e as skills do Elyx constam como instaladas pelo
onboarding ("Any agent can speak Elyx... No MCP server needed"). Nenhum
arquivo `.elyx` de tela foi criado e nenhum token foi importado
automaticamente: a ponte continua sendo os exports acima, consumidos por
agente via CLI/skills ou manualmente no canvas. Próximo teste, quando o
mantenedor quiser: criar uma tela no canvas e verificar o formato `.elyx`
gerado e como ele referencia tokens/componentes.
