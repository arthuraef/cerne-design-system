# Prontidão de publicação — Cerne 0.1.0

Estado em 19/12/2026: **pronto para publicar, não publicado.** Identidade
aprovada (símbolo A1, Sora/Gabarito/Chivo Mono), 39 componentes, React
(Dialog/Menu e demais), axe/teclado, MCP com cliente real, eval com agente
real, consumo local provado em Grimoar e portfólio. O que falta é um passo
do mantenedor, porque o GitHub App do Muse não cria repositório (403) e o
push pelo conector não sobe arquivos binários (fontes woff2).

## Pronto

- [x] Licença MIT (`LICENSE`) e auditoria de terceiros (`docs/licencas.md`)
- [x] Versão `0.1.0` experimental + `CHANGELOG.md`; pacote com exports
      (`tokens.css`, `cerne.css`, `cerne.js`, `fonts.css`, `manifest.json`),
      sem `private`, `prepare` buildando tokens
- [x] README pt-BR + `README.en.md`; `CONTRIBUTING.md` e templates de
      issue/PR em `.github/` (workflow de CI já existe em
      `.github/workflows/ci.yml`, mas só o mantenedor sobe esse arquivo)
- [x] Governança exercitada: deprecações registradas com aviso na CLI e no
      manifesto (`docs/versionamento.md`), exceções com expiração
- [x] CDN documentado com versão fixa e SRI (`docs/cdn.md`, `npm run sri`)
- [x] Consumo fora do monorepo testado; Grimoar e portfólio consumindo
      localmente com builds verdes
- [x] Nenhuma métrica, benchmark ou compatibilidade inventada

## O passo exato que resta (mantenedor, ~5 minutos)

1. Criar repositório **público vazio** `arthuraef/cerne` em
   <https://github.com/new> — sem README, sem .gitignore, sem licença
   (tudo isso já está no projeto).
2. Descompactar o `cerne-publicar.zip` mais recente (Desktop) numa pasta e,
   no Terminal, dentro dela:

   ```bash
   git init -b main
   git add -A
   git commit -m "Cerne 0.1.0 — Design System AI-native"
   git remote add origin https://github.com/arthuraef/cerne.git
   git push -u origin main
   git tag v0.1.0
   git push origin v0.1.0
   ```

3. Conferir o primeiro run do CI no GitHub (aba Actions). Se o workflow não
   tiver subido no zip, colar `.github/workflows/ci.yml` pela interface web.
4. Avisar o Muse: ele troca Grimoar e portfólio de `file:` local para
   `github:arthuraef/cerne#v0.1.0`, regenera os hashes SRI da tag publicada
   (`npm run sri`) e confere o CDN respondendo.

## Decisões que podem vir depois

- [x] GitHub Pages para o site de docs: build estático na branch
      `gh-pages` (endereço https://arthuraef.github.io/cerne-design-system/).
      Republicar: em `apps/docs`, `CERNE_BASE=/cerne-design-system npm run build`,
      depois `node scripts/preparar-gh-pages.mjs` e empurrar a saída para a
      branch `gh-pages`. Limitação desse caminho: o índice binário do
      Pagefind não sobe, então a busca do site fica inativa até existir
      deploy via workflow do GitHub Actions.
- [ ] Publicar também no npm (nome `cerne` livre em 19/12/2026; exige conta
      e token do mantenedor) — o consumo por git/CDN não depende disso
- [ ] Onboarding com uma pessoa sem orientação informal (MVP-506)
- [ ] Revisão manual com tecnologia assistiva
