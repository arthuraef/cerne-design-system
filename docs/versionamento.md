# Versionamento e deprecação

O Cerne usa **semver**. Enquanto estiver em `0.x` (experimental), a regra é
a mesma com um deslocamento: o que seria *major* vira *minor*.

| Mudança | Versão |
|---|---|
| Correção sem quebra (bug, contraste, documentação) | patch (`0.1.0 → 0.1.1`) |
| Adição compatível (componente, variante, token novo) e **deprecações anunciadas** | minor (`0.1.0 → 0.2.0` em 0.x anuncia; ver abaixo) |
| Remoção do que foi depreciado, quebra de contrato | em 0.x: minor seguinte à deprecação; a partir de 1.0: major |

## Deprecação, passo a passo

1. **Registrar** em `governance/deprecations.json`: `id`, `tipo`
   (`marca`/`token`/`classe`/`componente`), `desde`, `remocaoEm`,
   `substituto` e `motivo` (schema: `schemas/deprecation.schema.json`).
   `remocaoEm` precisa ser posterior a `desde` — validado em teste.
2. **Avisar**: a partir do registro, `cerne verify` emite aviso
   `[DEPRECATED]` com substituto e versão de remoção em qualquer arquivo
   consumidor que use o item. Aviso **não reprova**; é o tempo de migração.
   O manifesto (`cerne.manifest.json`) publica a lista em `depreciacoes`.
3. **Migrar**: consumidor troca pelo substituto e roda `cerne verify` até o
   aviso sumir. O teste de migração em `tests/governance.test.mjs` simula
   esse ciclo inteiro.
4. **Remover** na versão `remocaoEm`: o item sai do código e do registro;
   uso restante vira erro do verificador (classe/token/marca desconhecidos).

Confira o registro com `npm run cerne -- deprecations`.

## Exercitado de verdade

Os IDs genéricos de marca `brand-a`/`brand-b`/`brand-c` estão depreciados
desde `0.1.0`, com remoção em `0.2.0` e substitutos `cerne`,
`demo-terracota` e `demo-floresta`. Como eles já não são suportados, o
verificador emite o aviso de deprecação **e** o erro de marca desconhecida —
o caminho completo, do aviso à remoção, está provado em teste.

## Consumidor: como fixar versão

- **Pacote**: `"cerne": "github:arthuraef/cerne#v0.1.0"` (tag fixa, nunca
  branch solta em produção).
- **CDN**: jsDelivr sobre a tag, com SRI — ver
  [`docs/cdn.md`](cdn.md) e `npm run sri`.
- Atualizar é decisão do consumidor: subir a tag, rodar `cerne verify` nos
  arquivos, corrigir avisos de deprecação, só então publicar.
