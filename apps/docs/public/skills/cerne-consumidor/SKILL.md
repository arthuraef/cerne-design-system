---
name: cerne-consumidor
description: Consumir o Cerne Design System (tokens --ds-*, componentes ds-*) em qualquer projeto, com verificação obrigatória pela CLI/MCP antes de afirmar conformidade. Use ao construir ou revisar UI que deva seguir o Cerne.
---

# Consumir o Cerne

O Cerne é um Design System AI-native: tokens DTCG em 3 camadas, 48
componentes HTML/CSS (`ds-*`), marcas via `data-brand`, claro/escuro via
`data-mode`. A regra central: **consultar não é provar** — conformidade só
existe depois de verificada pela CLI ou pelo MCP, com o resultado citado.

## Instalar esta skill

Um comando, no projeto consumidor:

```bash
npx skills add arthuraef/cerne-design-system --skill cerne-consumidor
```

Sem o instalador de skills, baixe o arquivo publicado para o diretório
de skills do seu agente (`.claude/skills/cerne-consumidor/SKILL.md` ou
`.agents/skills/cerne-consumidor/SKILL.md`):

```bash
mkdir -p .claude/skills/cerne-consumidor
curl -fsSL https://arthuraef.github.io/cerne-design-system/skills/cerne-consumidor/SKILL.md \
  -o .claude/skills/cerne-consumidor/SKILL.md
```

A skill é um ponteiro fino: o contexto vivo fica na fonte publicada,
gerada das fontes a cada deploy — manifesto
https://arthuraef.github.io/cerne-design-system/cerne.manifest.json e
resumo https://arthuraef.github.io/cerne-design-system/llms.txt.
Cópia local envelhece; a fonte publicada, não.

## Conectar CLI e MCP sem clonar

```bash
# MCP (stdio) sempre da versão publicada do repositório:
npx -y --package=github:arthuraef/cerne-design-system cerne-mcp
# CLI, idem:
npx -y --package=github:arthuraef/cerne-design-system cerne component dialog
```

Configuração MCP típica do projeto consumidor:

```json
{
  "mcpServers": {
    "cerne": {
      "command": "npx",
      "args": ["-y", "--package=github:arthuraef/cerne-design-system", "cerne-mcp"]
    }
  }
}
```

Antes de confiar no contexto servido, confira a atualidade: tool MCP
`cerne_atualidade` ou CLI `cerne atualidade` comparam o hash das
fontes desta cópia com o manifesto publicado. Estado diferente de
`atual` significa contexto possivelmente velho: avise e atualize
(reinstale a skill / rode o npx de novo) em vez de construir sobre ele.

## Consumir tokens e componentes

```html
<link rel="stylesheet" href="cerne/tokens.css">
<link rel="stylesheet" href="cerne/fonts.css">
<link rel="stylesheet" href="cerne/cerne.css">
<body data-brand="cerne"><!-- data-mode="dark" força o escuro -->
  <button class="ds-button ds-button--primary" type="button">Agir</button>
</body>
```

- Marcas: `cerne` (mãe), `demo-terracota`, `demo-floresta` (demos
  declaradas). Marca escolhe valores; nunca redefine semântica,
  comportamento ou acessibilidade.
- Use classes `ds-*` e variáveis `--ds-*` existentes. **Nunca invente**
  classe, token ou cor: se não achou, consulte antes de escrever
  (`cerne components`, `cerne component <slug>`, `cerne tokens`,
  `cerne token <caminho>` ou as tools MCP equivalentes).
- Componente consome token semântico ou de componente, nunca valor bruto
  (hex, px solto de raio/espaçamento fora da escala).
- Antes de montar uma tela do zero, procure um **exemplo de composição**
  (MCP `cerne_list_examples` com `busca`/`componente`, depois
  `cerne_get_example`; ou CLI `cerne examples [termo]` /
  `cerne example <slug>`): são fluxos completos com nome de uso+estado e
  código copiável. Adapte o exemplo mais próximo em vez de inventar a
  composição.
- Antes de escolher um componente, consulte a orientação de escolha dele
  (`cerne component <slug>` ou MCP `cerne_get_component`): **quando usar**,
  **quando não usar** (com o componente que resolve no lugar) e
  **relacionados**. Se o caso cair no "quando não usar", troque pelo
  componente apontado em vez de forçar o primeiro.
- Ao compor com um componente, respeite o **faça** e o **não faça**
  dele (mesma consulta): são as regras de uso certo/errado — rótulo,
  foco, estado, texto — e valem mesmo quando a escolha do componente
  já está certa.
- Button executa ação e exige `type` explícito; navegação usa link.
  Uma ação primária por contexto. Campo sempre com rótulo associado.
- Tema de um site consumidor = sobrescrever tokens semânticos `--ds-*`
  depois do import, nunca editar os arquivos do Cerne nem criar classes
  paralelas com o mesmo papel.

## Regra de desconfiança (obrigatória)

1. Antes de afirmar "está conforme o Cerne", rode a verificação sobre o
   conteúdo final:
   - CLI: `cerne verify <arquivo>` (instalada ou via npx do repositório), ou
   - MCP: tool `cerne_verify` com o conteúdo.
2. Cite o resultado (ok/problemas com códigos) na resposta. Sem
   verificação executada, diga "não verificado" — nunca presuma.
3. Trabalhando no repositório do Cerne, após qualquer mudança rode
   `npm run test:changed` (testa só o que mudou, dependentes incluídos,
   com acessibilidade das páginas afetadas e saída compacta). Corrija só
   as falhas da sua mudança e repita até verde antes de entregar para
   revisão humana; `npm run ci` é o gate completo antes de publicar.
4. Mudança visual no repositório do Cerne termina em revisão agrupada:
   rode `npm run revisao-visual` (superfícies afetadas agrupadas por tipo
   de mudança, com `--nota`/`--grupo` explicando o que mudou e por quê),
   confira `/revisao/` renderizada e entregue o link para aprovação
   humana antes de publicar. Teste verde prova funcionamento; a revisão
   prova a aparência.
5. Contexto (`cerne context`, `llms.txt`, manifesto) orienta a escrita;
   quem prova é o verificador. Iterar até `ok: true` é o fluxo esperado.
6. Não invente métricas, compatibilidade, benchmark ou garantia de
   acessibilidade além dos pares de contraste declarados e dos testes
   existentes.

## Exceções

Desvio de regra só existe registrado em `governance/exceptions/` como
JSON com `id`, `regra`, `escopo`, `responsavel`, `aprovadoPor`,
`expiraEm` (AAAA-MM-DD) e `motivo`. Exceção ativa gera aviso na
auditoria; vencida ou incompleta bloqueia.

- Agente pode **propor** exceção; aprovação é sempre do mantenedor.
- Sem exceção aprovada e vigente, o desvio não entra — escale o
  julgamento em vez de improvisar.
- Confira o estado com `npm run cerne -- exceptions`.

## Limites honestos

Versão 0.1.0 experimental: fixe a versão que consome; contratos e APIs
podem mudar em minor 0.x.
MCP testado com o SDK oficial via stdio; clientes específicos não
foram executados neste ambiente. Acessibilidade AA garantida nos pares
declarados e regras testadas, não conformidade global.
