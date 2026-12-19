# Decisões do mantenedor — Cerne (tomadas em 18/12/2026)

As 15 decisões foram respondidas por Arthur em **18/12/2026 às 21:40 -03** e
implementadas localmente na mesma noite. Este arquivo guarda o registro:
resposta, consequência e onde foi implementada. Nada foi publicado —
publicação exige um "publica" explícito dele depois de ver o pacote pronto
(checklist em `docs/publicacao.md`). Nome do arquivo mantido por histórico.

| # | Decisão | Resposta do Arthur | Consequência / implementação |
|---|---|---|---|
| 1 | Licença | **MIT** — "pois quero me posicionar no mercado logo" | `LICENSE` na raiz (© 2026 Arthur Adolpho Elias Ferreira), `license` nos package.json, auditoria em `docs/licencas.md`. ADR-0006 aceita. |
| 2 | Formato de tokens | **DTCG: sim** | Fonte canônica migrada para DTCG 2025.10 (`*.tokens.json`, valores estruturados de cor/dimensão/duração), gate de forma no build. ADR-0001 aceita. Spike removido. |
| 3 | Transformador | **Style Dictionary** | Style Dictionary 5.8.1 (devDependency fixada) gera o CSS por marca/modo; equivalência com os valores validados é conferida no build. ADR-0002 aceita. |
| 4 | Publicação | **Só com os 8 componentes** | Condição cumprida e superada na mesma noite: ordens de 21:48/21:50 expandiram para 39 componentes com cobertura de portfólio+Grimoar. Pacote 0.1.0 pronto: workflow CI ativado localmente, changelog, README EN, teste externo. **Não publicado** — falta a ordem dele. Repo proposto: `arthuraef/cerne` (proposta, não criado). |
| 5 | Tecnologia | **O recomendado**: CSS/HTML núcleo + React depois | Núcleo CSS/HTML é o contrato; React registrado como camada futura, não construído agora. |
| 6 | Marcas | **Como recomendado**: Cerne mãe + 2 demos | `cerne` (mãe, padrão), `demo-terracota`, `demo-floresta` (demonstração, não marcas reais). IDs antigos `brand-a/b/c` removidos; mapeamento no manifesto. Cerne ganhou identidade quente própria (papel/madeira); demos mantêm os valores claros anteriores (só a fonte mudou). |
| 7 | Dark mode | **Sim** | Modo escuro oficial nas 3 marcas (`data-mode`, `prefers-color-scheme` por padrão), contraste AA validado nos mesmos 16 pares. |
| 8 | Tipografia | **Fontes próprias** — "pois qlqr ds de marca tem fontes próprias" | Ele não nomeou as fontes. Proposta implementada para aprovação visual: **Fraunces** (display) + **Hanken Grotesk** (UI) + **IBM Plex Mono** (mono), OFL, self-hosted, tokens de família/escala/peso/altura. Trocar é mudar 3 tokens primitivos. |
| 9 | Iconografia | **Lucide** | Lucide ISC em `assets/icons/`, tokens de tamanho/traço, uso real em toast/busca/modo/preview, regra decorativo vs. rotulado documentada. |
| 10 | Motion | **Dentro** | Tokens de duração/easing aplicados em transições reais; `prefers-reduced-motion` desliga. |
| 11 | Público | **Prova pública > open-source** | README reposicionado (prova primeiro, MIT depois); produto vendável não priorizado. |
| 12 | Acessibilidade | **AA** | Meta WCAG 2.2 AA declarada; matriz em `docs/acessibilidade.md`. ADR-0007 aceita quanto à meta. |
| 13 | Idiomas | **Como recomendado**: pt-BR primeiro, inglês na publicação | Docs pt-BR; `README.en.md` pronto para a publicação. |
| 14 | Fonte da verdade | **Como recomendado**: código + Elyx como canvas | Código/tokens são a fonte; Elyx é canvas de consumo (ponte em `docs/ponte-elyx.md`, validação no Mac pendente). |
| 15 | Nome e marca | **Sim e sim** | "Cerne = núcleo vivo da madeira" é leitura oficial (ADR-0012 atualizado). Símbolo A1 (anéis abertos, grade 48) aprovado pelo mantenedor em 19/12/2026, aplicado em header/favicon/README; fontes aprovadas na mesma data: Sora + Gabarito + Chivo Mono. |

## O que continua aberto (não é decisão pendente, é trabalho/validação)

- Publicar (ordem do Arthur) e, depois, ativar Pages se ele quiser o site público.
- Aprovar/trocar fontes e símbolo (propostas visuais desta implementação).
- React sobre o núcleo, Storybook, axe em navegador, revisão manual com
  tecnologia assistiva, MCP num cliente real, ponte Elyx no Mac, evals com
  agente real.
- ADR-0013 (CLI/MCP) segue **proposta**: as respostas não a aprovam por
  tabela; o critério dela é o uso validado pelo mantenedor.
