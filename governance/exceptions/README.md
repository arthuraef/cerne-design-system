# Exceções registradas

Desvio de regra do Cerne só existe aqui, como JSON com `id`, `regra`,
`escopo`, `responsavel`, `aprovadoPor`, `expiraEm` (AAAA-MM-DD) e `motivo`
(schema em `schemas/exception.schema.json`).

- Exceção ativa gera aviso na auditoria; vencida ou incompleta **bloqueia**.
- Agente pode propor exceção; aprovação é sempre do mantenedor.
- Veja `exemplo.example.json` (arquivos `.example.json` não são carregados).
- Confira com `npm run cerne -- exceptions`.
