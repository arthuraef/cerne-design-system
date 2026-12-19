# Eval com agente real — relatório (19/12/2026)

Protocolo em `protocolo.md`. Tarefa idêntica nas duas condições: tela de
cadastro com formulário completo + confirmação destrutiva. Dois subagentes
isolados, mesmo modelo, sessões separadas.

## Resultados

| Medida | A — com contexto | B — sem contexto |
|---|---|---|
| CLI verificadora | **OK, 0 problemas (exit 0)** | **Reprovado, 40 erros (exit 1)** |
| Rubrica objetiva (10 critérios) | **10/10** | **6/10** |
| Classes do sistema | `ds-*` reais, tokens `--ds-*` | classes inventadas `cerne-*`, nenhuma `ds-*` |
| Cores | só tokens | 39 cores brutas inventadas (paleta quente plausível, mas fora do sistema) |
| Tamanho do arquivo | 197 linhas | 447 linhas |

Erros da condição B: 39× RAW_COLOR + 1× RAW_VALUE. Critérios da rubrica que
B perdeu: uma-ação-primária (sem classe ds, não detectável), danger nomeando
consequência (idem), sem-cor-bruta, usa-classes-ds. B acertou o que é
conhecimento genérico de boa interface: h1, campos rotulados, select,
checkbox, link de navegação, cancelamento.

A condição A consultou `cerne context`, `components` e verbetes de
button/input/select/checkbox/link/dialog/card/skip-link/divider, compôs sem
copiar fixtures e fez 2 iterações de verify até o OK — iterar com a
ferramenta é parte do tratamento (contexto + verificador), como o protocolo
declarou antes da execução.

## Leitura honesta

- O contexto fez diferença mensurável **neste caso**: conformidade total vs
  reprovação com 40 erros. O agente sem contexto não fez uma tela ruim —
  fez uma tela razoável com um sistema inventado, que é exatamente o modo de
  falha que o Cerne existe para impedir.
- **n=1 por condição, mesmo modelo**: isto não prova confiabilidade nem
  generaliza para outros modelos/tarefas. Para virar evidência publicável,
  repetir com mais tarefas (ex.: lista de dados, verbete), mais modelos e
  registrar variância.
- Contraste não foi medido nos arquivos: na condição A ele vem dos tokens da
  marca (validados no build); na B, as cores inventadas não têm garantia.
- Nada foi publicado; execução e arquivos são locais.
