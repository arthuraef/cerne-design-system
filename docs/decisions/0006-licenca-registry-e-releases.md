# ADR-0006 — Licença, registry e releases

- **Status:** Aceita quanto a licença e versão — decidida pelo mantenedor em 18 de dezembro de 2026 (decisão 1: MIT, "pois quero me posicionar no mercado logo"; decisão 4: publicar só com os 8 componentes). Registry/publicação aguardam ordem explícita dele.
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 6, 18, 19 e 23
- **Decisões relacionadas:** DE-02, DP-12 e DP-13; pendências D-01, D-03 e D-04

## Contexto

O projeto será open-source e gratuito e também servirá como prova pública de competência em Product Design, Design Systems, Design Engineering e desenvolvimento assistido por IA. Licença, nome público, registry, escopo de pacotes e processo de release afetam adoção, confiança e manutenção.

Essas decisões ainda estão pendentes. Nomes candidatos, incluindo “Aegis DS”, não estão aprovados e não devem ser tratados como identidade oficial.

## Decisão proposta

Adotar **MIT** como licença inicial recomendada, publicar artefatos em registry público apropriado ao ecossistema escolhido e usar **SemVer** para contratos públicos, com processo de release reproduzível.

Regras decorrentes:

1. Confirmar nome público, disponibilidade e escopo de pacotes antes de anunciar identidade ou comandos de instalação.
2. Verificar compatibilidade das licenças de dependências, fontes e ativos das marcas simuladas.
3. Em versões `0.x`, comunicar instabilidade sem usar isso como desculpa para quebra silenciosa.
4. Correções que restauram contrato, adições compatíveis e mudanças incompatíveis devem seguir classificação explícita de versão.
5. Remoção ou renomeação de token, prop ou contrato público exige versão incompatível, changelog e migração, salvo risco de segurança devidamente comunicado.
6. Changesets é candidato para gerenciar versões e changelog, sujeito a validação no fluxo real.
7. Release só ocorre com gates obrigatórios aprovados; teste não executado não conta como aprovado.
8. Nenhum agente publica release autonomamente.
9. A prova de adoção inicial inclui instalar e usar o pacote fora do monorepo, seguindo apenas a documentação pública.

## Alternativas consideradas

| Decisão | Alternativas | Avaliação proposta |
|---|---|---|
| Licença | MIT, Apache-2.0, outra licença permissiva ou copyleft | MIT como ponto de partida pela simplicidade de adoção; revisar objetivos e dependências |
| Registry | Registry público do ecossistema, GitHub Packages, tarballs ou apenas código-fonte | Registry público após nome e escopo definidos |
| Versionamento | SemVer, versionamento por data ou versões sincronizadas sem semântica | SemVer para contratos públicos |
| Changelog | Changesets, changelog manual ou notas geradas de commits | Changesets como candidato, sem aprovar antes do fluxo |
| Pacotes | Um pacote ou pacotes independentes | Depende das fronteiras reais do ADR-0003 |

## Consequências

### Positivas

- Licença permissiva reduz atrito de avaliação e adoção.
- SemVer comunica impacto de mudanças em contratos públicos.
- Instalação externa prova que documentação e artefatos funcionam fora do ambiente do autor.
- Processo reproduzível aumenta confiança de avaliadores e contribuidores.

### Negativas e riscos

- MIT pode não atender a objetivos futuros de proteção ou governança.
- Nome ou escopo indisponível pode forçar mudanças tardias.
- Publicar cedo demais pode cristalizar APIs experimentais.
- Versionamento independente de vários pacotes pode sobrecarregar um mantenedor inicial.

## Validação necessária

- Revisão dos objetivos de adoção e das implicações da licença.
- Auditoria de licenças de dependências, fontes e ativos.
- Verificação de nome público e escopo de pacotes.
- Build de artefatos a partir de clone limpo.
- Instalação em projeto externo de teste usando somente a documentação.
- Simulação de patch, minor e major com changelog e migração quando aplicável.
- Confirmação de que gates bloqueantes impedem release inválida.

## Critério de aprovação

Aprovar somente após nome, licença, registry e escopo serem confirmados e a instalação externa funcionar. Até lá, comandos de instalação e identidade pública devem ser marcados como provisórios.

## Reversão ou revisão

Licença e nome são difíceis de reverter após adoção externa; por isso exigem aprovação explícita. Registry e automação de release podem ser revisados com plano de migração e comunicação.

## Registro de aceitação (18/12/2026)

Licença **MIT** criada na raiz (© 2026 Arthur Adolpho Elias Ferreira),
auditoria de terceiros em `docs/licencas.md` (Style Dictionary Apache-2.0,
Lucide ISC, fontes OFL, Astro/Pagefind MIT). Versão inicial **0.1.0**
experimental com `CHANGELOG.md`; consumo fora do monorepo testado só com
artefatos copiados. Nome de repositório proposto: `arthuraef/cerne` —
**não criado**: publicação exige um "publica" explícito do mantenedor
(checklist em `docs/publicacao.md`). Registry de pacotes continua em aberto
e não é pré-condição da primeira publicação.
