# Prontidão de publicação — Cerne 0.1.0

Estado em 18/12/2026: **pronto para publicar em um passo, não publicado.**
Decisão do mantenedor: publicar só com os 8 componentes (condição cumprida e
superada: expansão de 18/12/2026 levou o sistema a 39 componentes cobrindo
portfólio e Design Grimoar — ver `docs/cobertura-portfolio-grimoar.md`);
a publicação em si exige um "publica" explícito dele.

## Pronto

- [x] Licença MIT (`LICENSE`) e auditoria de terceiros (`docs/licencas.md`)
- [x] Versão inicial `0.1.0` experimental + `CHANGELOG.md`
- [x] README pt-BR (prova pública primeiro) + `README.en.md`
- [x] `.github/workflows/ci.yml` ativado localmente (espelha `npm run ci`)
- [x] `.gitignore` conferido (node_modules, dist, .astro fora)
- [x] Consumo fora do monorepo testado só com artefatos copiados
      (`npm run test:external`, também no CI)
- [x] Nenhuma métrica, benchmark ou compatibilidade inventada
- [x] Nome de repositório proposto: **`arthuraef/cerne`** (proposta — não criado)

## Falta (passo do mantenedor)

- [ ] Arthur dizer "publica" (e confirmar nome do repositório)
- [ ] Commit inicial local (repo ainda sem commits), criar o repositório público e dar push (Muse prepara; quem publica é ele)
- [ ] Conferir o primeiro run do CI no GitHub
- [ ] Decidir GitHub Pages para o site de docs (opcional)
- [ ] Aprovar ou trocar fontes e símbolo (propostas visuais) — pode ser
      antes ou depois de publicar; trocar fonte é mudar 3 tokens
- [ ] Onboarding com uma pessoa sem orientação informal (MVP-506)
