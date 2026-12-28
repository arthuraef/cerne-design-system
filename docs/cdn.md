# Consumo via CDN (versão fixa + SRI)

Para sites estáticos sem build, o Cerne pode ser consumido do jsDelivr
servindo a **tag** do GitHub. Regras:

- **Sempre versão fixa** (`@v0.1.0`), nunca `@main` ou `@latest` em
  produção: CDN sem versão fixa faz seu site mudar porque outra pessoa publicou.
- **Sempre SRI** (`integrity` + `crossorigin="anonymous"`): se o arquivo
  servido divergir do hash, o navegador recusa.
- Ordem: tokens → componentes → fontes; `cerne.js` com `defer`.
- Atualizar = trocar a tag, regenerar os hashes com `npm run sri` no
  repositório do Cerne, rodar `cerne verify` nos seus arquivos.

## Exemplo (v0.1.0)

```html
<!-- Cerne v0.1.0 via jsDelivr (versão fixa + SRI) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/arthuraef/cerne-design-system@v0.1.0/packages/tokens/dist/themes.css" integrity="sha384-v4EmZVOflPAHt4uWoZE5wU4X/if63f/eqoLjnNfYwNw1yqd6tVB+TteKvtTroR90" crossorigin="anonymous">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/arthuraef/cerne-design-system@v0.1.0/packages/components/src/cerne.css" integrity="sha384-IKkZZ3NJlTuNuM2QRrP2kKVUX5mIJ3KojaXzIn7DRtUDkPWoqo/QuaBRrUDPWAJM" crossorigin="anonymous">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/arthuraef/cerne-design-system@v0.1.0/packages/components/src/fonts.css" integrity="sha384-9evKMjDDgI1UtYVXKNLpoknn8J4bUVPTEewZ6ZOjdKwTt+RFETfh2sYb6t77f1CF" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/gh/arthuraef/cerne-design-system@v0.1.0/packages/components/src/cerne.js" integrity="sha384-Q0ePIrGxYUDlMfk8TzQWW/WEP8jWv8phSv0OqxDx1SyJg1w8H3me7NSqidUnI+7c" crossorigin="anonymous" defer></script>
<html data-brand="cerne" data-mode="light">
```

Os hashes acima foram gerados dos arquivos locais atuais com
`npm run sri` (script `scripts/sri.mjs`, sha384). **Confira de novo após
publicar a tag**: se qualquer arquivo mudar entre a geração e a tag, o hash
precisa ser regenerado — é exatamente para isso que o SRI existe.

Nota honesta: este caminho só funciona depois que o repositório público e a
tag `v0.1.0` existirem (passo do mantenedor, ver `docs/publicacao.md`).
Até lá, o consumo suportado é o pacote local/git.
