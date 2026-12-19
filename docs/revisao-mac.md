# Revisão do Cerne no Mac — antes de publicar

Combinado com Arthur em 18/12/2026: ele quer ver o Cerne no Mac antes de
publicar. Sessão combinada com a instalação do Elyx (lembrete 19/12/2026,
manhã). Nada é publicado sem o "publica" explícito dele depois desta revisão.

## Roteiro da sessão

1. Abrir o MacBook Air com o app do Muse rodando.
2. Instalar o Elyx (https://elyx.design/) — pedido de 18/12/2026.
3. Servir o site de docs do Cerne localmente e navegar com Arthur:
   - Home: tese, símbolo, fontes propostas (Fraunces / Hanken Grotesk /
     IBM Plex Mono) — aprovação visual pendente.
   - Índice de componentes: 39 componentes.
   - Amostra representativa com seletor de marca (cerne / demo-terracota /
     demo-floresta) e claro/escuro: Button (danger/loading), Table,
     CommandPalette, MediaCard overlay, Header/Footer/Sidebar, padrões.
   - Página /agentes/ e llms.txt.
   - Matriz de cobertura portfólio + Grimoar
     (docs/cobertura-portfolio-grimoar.md).
4. Testar a ponte Elyx com os tokens exportados (docs/ponte-elyx.md) —
   validação real só é possível com o Elyx instalado.
5. Decisões de Arthur ao fim da revisão: aprovar/trocar fontes e símbolo;
   publicar ou não, e com que nome (proposto: arthuraef/cerne); GitHub
   Pages para os docs ou não.

## Estado ao entrar na revisão (18/12/2026 à noite)

- Versão 0.1.0 experimental, MIT, local, não publicada.
- 39 componentes, 266 tokens de componente, 7 padrões.
- Cobertura: 120 elementos auditados (62 portfólio + 58 Grimoar),
  10 exceções declaradas de conteúdo/arte.
- npm run ci verde, 69/69 testes, evals 17/17 executadas.
- Limites: sem screenshot prévio do site, sem axe/manual com tecnologia
  assistiva, MCP sem cliente real, Elyx não validado.
