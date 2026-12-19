# Evals determinísticas

`npm run evals` pontua o **verificador** do Cerne contra fixtures válidas e
inválidas (`cases.json` + `fixtures/`): composição correta é aceita e cada
anti-padrão (cor bruta, variante inventada, duas primárias, Button de
navegação, campo sem rótulo, token inventado, dialog/toast sem nome) é
detectado com o código esperado.

Limite honesto: nenhum modelo de linguagem roda aqui, então isto **não mede
desempenho de agente**. Os casos de julgamento (ação destrutiva ambígua,
exceção sem aprovação) ficam como "não executado" até um agente real
executá-los com registro de tarefa, contexto, validações e escalação —
uma única execução não prova confiabilidade.

Primeira execução com agente real registrada em `real-agent/` (19/12/2026):
mesma tarefa com e sem contexto do Cerne, pontuada pela CLI verificadora e
rubrica objetiva — com contexto 10/10 e verify OK; sem contexto 6/10 e 40
erros. n=1, mesmo modelo: evidência inicial, não prova de confiabilidade.
