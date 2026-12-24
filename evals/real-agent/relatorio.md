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

A condição A consultou `cerne context`, `components` e páginas de componente de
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
  repetir com mais tarefas (ex.: lista de dados, página de componente), mais modelos e
  registrar variância.
- Contraste não foi medido nos arquivos: na condição A ele vem dos tokens da
  marca (validados no build); na B, as cores inventadas não têm garantia.
- Nada foi publicado; execução e arquivos são locais.

## Ampliação — 3 tarefas novas (19/12/2026, noite)

Mesmo protocolo, mesmo modelo, subagentes isolados por condição. Rubrica
ampliada em `pontuar-ampliado.mjs` (8 genéricos + 2 por tarefa).

| Tarefa | A com contexto: verify / rubrica / linhas | B sem contexto: verify / rubrica / linhas |
|---|---|---|
| t2 dashboard (tabela) | OK 0 erros · 9/10 · 180 | 16 erros · 5/10 · 234 |
| t3 checkout (form longo) | OK 0 erros · 10/10 · 257 | 12 erros · 6/10 · 101 |
| t4 configurações | OK 0 erros · 10/10 · 165 | 32 erros · 5/10 · 214 |
| t1 cadastro (original) | OK 0 erros · 10/10 · 197 | 40 erros · 6/10 · 447 |

A aprovou de primeira nas 3 tarefas novas (1 iteração cada; t3 teve um
refinamento preventivo e reverificou OK). B reprovou nas 4 tarefas, sempre
pelo mesmo modo de falha: paleta e classes inventadas (RAW_COLOR/RAW_VALUE),
acertando o conhecimento genérico de interface.

**Variância registrada:** rubrica A entre 9–10/10 (média 9,75 nas 4 tarefas);
B entre 5–6/10 (média 5,5). Erros de verify em B: 12–40 por tarefa,
crescendo com a superfície visual da tela. Linhas não correlacionam com
qualidade (B variou 101–447).

**Limitações (continuam):** mesmo modelo nas duas condições, n=1 por
tarefa/condição, tarefas escritas pelo mantenedor do sistema, contraste não
medido nos arquivos gerados. É evidência inicial consistente em 4 tarefas,
não prova de confiabilidade nem generalização para outros modelos.
