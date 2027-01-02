# AGENTS.md

## Objetivo

Construir o **Cerne** — núcleo vivo da madeira (leitura oficial, ADR-0012): Design System AI-native, white-label e multimarcas como infraestrutura de decisões e contratos verificáveis. Público, nesta ordem: prova pública do mantenedor > open-source (MIT). Versão 0.1.0 experimental, **ainda não publicado**: publicar exige ordem explícita do mantenedor.

## Fontes de verdade

1. ADRs aceitos e contratos normativos versionados.
2. `PRD.md`, para intenção, escopo e critérios de produto.
3. Código e testes da versão atual, quando o contrato for omisso.
4. Documentação de uso.
5. Exemplos.
6. Inferências de humanos ou agentes.

ADRs marcados como proposta não são decisões aprovadas.

## Regras operacionais

- Leia o PRD e o ADR relacionado antes de alterar arquitetura, tokens ou contratos.
- Não expanda o MVP para uma biblioteca extensa antes do gate do Button. (Fase 1 de 18/12/2026 expandiu para 8 componentes por ordem explícita do mantenedor; às 21:48 ele ordenou mais 8 componentes/variações e às 21:50 ampliou o critério para cobertura de todos os elementos do portfólio e do Design Grimoar — resultado: 39 componentes, matriz em `docs/cobertura-portfolio-grimoar.md`. Novas expansões pedem nova ordem.)
- Não invente métricas, compatibilidade, benchmarks ou garantias.
- Decisões de 18/12/2026 são lei do projeto (ADR-0014): MIT; DTCG 2025.10 canônico; Style Dictionary oficial; Cerne marca-mãe + Demo Terracota/Floresta (demos declaradas, nunca marcas reais); dark mode oficial; fontes próprias (Fraunces/Hanken Grotesk/IBM Plex Mono — proposta visual aguardando aprovação); Lucide; motion dentro, com `prefers-reduced-motion`; WCAG 2.2 AA; pt-BR primeiro; código é a fonte da verdade, Elyx é canvas; símbolo em `assets/brand/` (proposta visual).
- Não publique, não crie repositório remoto e não declare nada publicado sem um "publica" explícito do mantenedor. React é camada futura sobre o núcleo CSS/HTML — não construa sem ordem.
- Marca escolhe valores dentro da superfície configurável; não redefine semântica, comportamento ou acessibilidade.
- Componentes consomem tokens semânticos ou de componente no caminho suportado, não valores brutos.
- Button executa ação. Navegação usa link.
- Decisões de julgamento e exceções devem ser escaladas, não improvisadas.
- Exceções exigem registro, escopo, responsável, aprovação e expiração.
- Rode as validações relevantes e registre limitações e testes não executados.

## Comandos atuais

```bash
npm run ci            # tokens + site + testes + evals + CLI + auditor
npm run test:changed  # só o que mudou (+ dependentes), saída compacta p/ agente
npm run revisao-visual # revisão visual agrupada da rodada em /revisao/ (ponto 7)
npm run cerne -- <comando>   # audit|components|component|tokens|token|context|verify|evals|exceptions|manifest
npm run mcp           # MCP local stdio, leitura/validação, mesma lógica da CLI
npm run evals         # mede o verificador, não um modelo
npm run manifest      # regenera cerne.manifest.json + llms.txt (auditoria falha se desatualizados)
npm run build:tokens
npm test
npm run test:axe      # axe-core em jsdom + teclado (também roda no CI)
npm run test:visual   # regressão visual/teclado em Chromium real, fora do CI (docs/testes-visuais.md)
npm run test:axe:browser # axe em Chromium real (contraste/alvo), fora do CI
npm run audit
npm run demo
```

Interface para agentes: a lógica vive só em `tools/lib/cerne-core.mjs`;
CLI e MCP são espelhos dela (ADR-0013 segue proposta). Não crie regra
paralela numa interface. Manifesto/llms.txt/exportação Elyx/ícones do site
são gerados — nunca edite à mão. Evals não alegam desempenho de agente sem
execução real registrada. As 15 decisões tomadas estão em
`docs/decisoes-pendentes.md` e no ADR-0014.

## Tabelas são mobile first (Arthur, 02/01/2027)

Toda apresentação em estilo tabela — docs, revisão, exemplos e o
componente Table — nasce mobile first: no compacto, cada linha vira um
linha de lista enxuta (primeira célula como título à esquerda, metadado
principal à direita na mesma linha, demais agrupados em duas colunas;
rótulo de coluna nunca repetido em caixa alta por linha — inline e
secundário só quando o valor é ambíguo, badge se explica sozinho; uma só
superfície com borda, nada de caixa dentro de caixa, controles de prévia
em segmentado compacto), nunca colunas espremidas quebrando palavra, hex ou
referência no meio, e nunca scroll lateral na página. Desktop mantém a
tabela quando ela cabe bem (pode passar da coluna de texto, sem scroll
lateral). Sem exceção: DataGrid também cabe na largura (layout fixo, células
quebram) e flui na página. Tabela nova sem empilhamento no compacto não
entra; o gate visual mede isso em 390px.

## Nunca rolagem dentro de uma seção (Arthur, 02/01/2027)

"O scroll dentro de uma seção não é uma boa prática de design e
usabilidade. Ajuste e nunca use esse scroll dentro de seção." O conteúdo
flui na rolagem da página: prévia, moldura, tabela, código, navegação e
abas crescem com o conteúdo ou quebram em fileiras — nunca
`overflow: auto/scroll` em contêiner de apresentação, nunca iframe de
altura fixa rolável (página inteira não entra em moldura na revisão:
confere-se na própria página), nunca palco
de altura fixa cortando a prévia. Exceções só onde rolar é a função do
componente em si, declaradas no contrato: lista de opções aberta de
Select/Autocomplete/Menu/CommandPalette (superfície temporária sobre a
página), Dialog em tela cheia e Drawer (a própria superfície é a tela)
e o trilho de navegação do shell no desktop (chrome fixo, não seção de
conteúdo). Na dúvida, elimine. O gate visual em 390px falha se encontrar
contêiner de seção rolando por dentro.

## Loop de autocorreção (agente)

Após qualquer mudança, rode `npm run test:changed` (detecta o que mudou
desde o HEAD; aceita `--desde <ref>` ou arquivos explícitos). Corrija só
as falhas introduzidas pela sua mudança — ignore falhas pré-existentes e
não relacionadas — e repita até verde antes de entregar para revisão
humana. `npm run ci` continua sendo o gate completo antes de publicar.

## Revisão visual agrupada (fim de rodada)

Testes verdes garantem funcionamento, não aparência. Ao fim de qualquer
rodada de mudança visual, depois do `npm run test:changed` verde, rode
`npm run revisao-visual` (mesma detecção de superfícies; `--nota`,
`--tipo` e `--grupo` registram o que mudou e por quê), confira a página
`/revisao/` renderizada e entregue o link para aprovação humana antes de
publicar — nada de screenshots soltos. A rotina diária inclui o link da
revisão no reporte do dia.
