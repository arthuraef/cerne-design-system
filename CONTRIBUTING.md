# Contribuindo com o Cerne

O Cerne é um Design System AI-native: contratos verificáveis para humanos e
agentes. Contribuição boa aqui é evidência + contrato + teste, não só código.
Licença MIT. O mantenedor aprova; agentes propõem, nunca aprovam.

## Antes de propor: o critério de entrada

Componente, token ou padrão novo só entra com **evidência de uso** (critério
inspirado no GOV.UK Design System). Pergunte, nesta ordem:

1. **Já existe?** Procure nos 39 componentes, 7 padrões e tokens
   (`npm run cerne -- components`, `npm run cerne -- tokens`). Variação de
   algo existente é preferível a componente novo.
2. **Há uso real?** Pelo menos um produto/site concreto precisa disso agora,
   com tela ou fluxo nomeável. "Seria bom ter" não entra.
3. **É reutilizável?** O contrato (anatomia, variantes, estados) serve a mais
   de um contexto, sem carregar regra de negócio de um produto só.
4. **É acessível por construção?** Teclado, foco, nome acessível e contraste
   declarados antes do visual; WCAG 2.2 AA é o piso.
5. **Cabe na superfície configurável?** Marca escolhe valores; semântica,
   comportamento e acessibilidade não são configuráveis por marca.

Se qualquer resposta for "não", abra uma issue de proposta mesmo assim — ela
fica registrada como evidência futura, sem código.

## Propor um componente

1. Abra issue com o template **Proposta de componente** (evidência, telas,
   alternativas descartadas).
2. Com o aval do mantenedor, crie a página do componente em
   `apps/docs/src/content/componentes/<slug>.md` seguindo uma página existente:
   anatomia, variantes, tamanhos, estados, acessibilidade, tokens, faça/não faça.
3. Tokens de componente em `packages/tokens/src/component.tokens.json`, cada um
   referenciando token semântico **com justificativa** (`$description`) — o
   build bloqueia token sem justificativa, valor bruto ou ponteiro primitivo.
4. CSS/JS em `packages/components/src/` consumindo só tokens `--ds-*`;
   classes `ds-<slug>`, variantes `ds-<slug>--<variante>`.
5. Registre em `apps/docs/src/lib/registry.json`, adicione preview na página
   e testes determinísticos (contrato + fixture inválida que o verificador pega).
6. Rode `npm run manifest && npm run export:elyx && npm run ci` até verde.

## Propor um token

1. Issue com o template **Proposta de token**: papel semântico, onde será
   usado, por que os tokens existentes não servem.
2. Token semântico novo precisa de valor em todas as marcas e modos
   (claro/escuro; alto contraste na marca-mãe) e, se for cor de texto/fundo,
   par de contraste declarado validado no build.
3. Nome segue a gramática existente (`color.text.primary`,
   `component.button.minHeight`); renomear token é deprecação, não edição.

## Revisão

- PR pequeno e focado, com o template de PR preenchido (evidência, contrato,
  testes, impacto em consumidores).
- CI verde é pré-requisito: tokens, site, testes, axe/teclado, MCP, evals,
  CLI, consumo externo e auditor de drift.
- Mudança de contrato (variante removida, token renomeado, comportamento)
  exige deprecação registrada antes da remoção — ver
  [`docs/versionamento.md`](docs/versionamento.md).
- Decisão de julgamento (o que é "certo" aqui) é escalada ao mantenedor e,
  quando vira regra, registrada em ADR (`docs/decisions/`).

## Exceções

Desvio de regra só existe registrado em `governance/exceptions/` como JSON com
`id`, `regra`, `escopo`, `responsavel`, `aprovadoPor`, `expiraEm` e `motivo`
(schema em `schemas/exception.schema.json`). Exceção ativa gera aviso;
vencida ou incompleta bloqueia a auditoria. Confira com
`npm run cerne -- exceptions`.

## Ambiente

Node ≥ 22.11. `npm install`, depois `npm run ci`. Site de docs local:
`npm run build:docs` e sirva `apps/docs/dist` (ex.: `python3 -m http.server`).
