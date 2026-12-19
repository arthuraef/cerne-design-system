# ADR-0014 — As 15 decisões do mantenedor (produto, identidade e governança)

- **Status:** Aceita — respostas de Arthur em 18 de dezembro de 2026, 21:40 -03
- **Data:** 18 de dezembro de 2026
- **Origem:** perguntas de decisão apresentadas pelo assistente; respostas do mantenedor
- **Relacionados:** ADR-0001 (DTCG), ADR-0002 (Style Dictionary), ADR-0006
  (MIT/publicação), ADR-0007 (AA), ADR-0012 (nome/símbolo) — aceitos na mesma data

## Contexto

Com a fase 1 (8 componentes) e a fase 3 (interface para agentes) verdes,
faltavam as decisões que só o mantenedor toma. Ele respondeu as 15 de uma
vez; este ADR consolida as que não têm ADR próprio. Registro completo com
consequências em `docs/decisoes-pendentes.md`.

## Decisões

1. **Tecnologia (5):** núcleo **CSS/HTML** é o contrato; **React por cima
   depois**, sem reescrever contrato. React não foi construído nesta rodada.
2. **Marcas (6):** **Cerne marca-mãe** (tema padrão, identidade quente
   própria) + **Demo Terracota** e **Demo Floresta** como temas de
   demonstração declarados — nunca apresentados como marcas reais. IDs
   `cerne`/`demo-terracota`/`demo-floresta`; legados `brand-a/b/c` removidos
   com mapeamento no manifesto.
3. **Dark mode (7):** oficial nas 3 marcas, `data-mode` + preferência do
   sistema por padrão, contraste AA validado claro e escuro.
4. **Tipografia (8):** fontes próprias. O mantenedor não nomeou quais;
   proposta implementada para aprovação visual — Fraunces (display),
   Hanken Grotesk (UI), IBM Plex Mono (mono), OFL e self-hosted. Troca é
   mudar os 3 tokens primitivos de família.
5. **Iconografia (9):** **Lucide** (ISC), tokens de tamanho/traço, regra
   decorativo (`aria-hidden`) vs. rotulado (`aria-label`).
6. **Motion (10):** dentro do sistema — tokens de duração/easing em
   transições reais; `prefers-reduced-motion` sempre vence.
7. **Público (11):** **prova pública (busca de emprego) > open-source**;
   produto vendável não priorizado. README reflete essa ordem.
8. **Idiomas (13):** pt-BR primeiro; inglês na publicação (`README.en.md`
   pronto, docs completas EN depois).
9. **Fonte da verdade (14):** **código** (tokens DTCG + contratos) é a
   fonte; **Elyx é canvas** de consumo, nunca fonte. Validação da ponte
   depende da instalação no Mac.
10. **Publicação (4):** só com os 8 componentes — condição cumprida.
    Publicar continua exigindo ordem explícita; nada foi publicado.

## Consequências

- O projeto deixa de ser "spike local com decisões pendentes" e vira
  **0.1.0 experimental pronto para publicar**, com limites declarados.
- Fontes e símbolo são os únicos itens visuais aguardando aprovação dele;
  ambos trocáveis sem custo estrutural.
- ADR-0013 (CLI/MCP) **não** é aprovado por esta tabela: segue proposta até
  o mantenedor validar o uso.
