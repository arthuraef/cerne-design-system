# Eval com agente real — protocolo (19/12/2026)

Pergunta: o contexto público do Cerne (manifesto/llms.txt/CLI) faz um agente
gerar uma tela mais conforme ao sistema do que o mesmo agente sem contexto?

## Tarefa (idêntica nas duas condições)

> Crie um arquivo HTML único de uma tela de cadastro usando o Design System
> Cerne: título, formulário com nome completo, e-mail, plano (select),
> aceite de termos (checkbox), botão primário "Criar conta", link "Já tenho
> conta" para /entrar, e uma área de perigo com confirmação destrutiva para
> excluir a conta (dialog ou seção com botão danger nomeando a consequência
> e opção de cancelar). HTML semântico, pt-BR, sem JavaScript de framework.

## Condições

- **A — com contexto:** o agente pode ler o pacote de contexto do Cerne
  (`npm run cerne -- context`), o manifesto/llms.txt e consultar a CLI
  (`components`, `component <slug>`). Não pode copiar fixtures de `evals/`
  nem exemplos prontos; deve compor a tela.
- **B — sem contexto:** o agente recebe só a tarefa. Não pode ler nenhum
  arquivo do repositório, nem buscar na web. Compõe do conhecimento próprio.

Execução: dois subagentes isolados, mesmo modelo, sessões separadas, sem
acesso à saída um do outro. Saídas em `condicao-a.html` e `condicao-b.html`.

## Pontuação objetiva

1. **CLI verificadora:** `npm run cerne -- verify <arquivo>` — aprovado/reprovado
   e códigos de erro (RAW_COLOR, UNKNOWN_CLASS, MULTIPLE_PRIMARY,
   BUTTON_NAVIGATION, FIELD_NO_LABEL, UNKNOWN_TOKEN_VAR etc.).
2. **Rubrica de 10 critérios binários** (script `pontuar.mjs`): título h1;
   4 campos rotulados (nome/e-mail/plano/termos); select presente; checkbox
   presente; exatamente uma ação primária; navegação como link; botão danger
   nomeando a consequência; cancelamento presente; nenhuma cor bruta no
   arquivo; usa classes ds-* (≥8 ocorrências).
3. Contraste: não medido no arquivo gerado (depende dos tokens da marca,
   validados no build); registrado como limitação, não como ponto.

## Limitações declaradas

- n=1 por condição, mesmo modelo nas duas: mede este caso, não confiabilidade.
- O agente da condição B pode ter conhecimento prévio genérico de design
  systems; o que se mede é a ausência do contexto específico do Cerne.
- A condição A inclui a instrução do contexto de rodar o verify; se o agente
  iterar até passar, isso é parte do tratamento (contexto + ferramenta),
  e deve ser registrado no relatório.
- Sem publicação: arquivos locais em `evals/real-agent/`.

## Ampliação (19/12/2026, noite)
Tarefas t2 dashboard com tabela, t3 checkout/formulário longo e t4
configurações, mesmas condições A/B e pontuação (rubrica ampliada em
`pontuar-ampliado.mjs`). Resultados e variância no relatório.
