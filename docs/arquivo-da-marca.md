# Arquivo da marca — o que a marca controla, separado do núcleo

Decisão do projeto: **marca escolhe valores dentro da superfície
configurável; não redefine semântica, comportamento ou acessibilidade.**
Este documento formaliza essa superfície num arquivo próprio, versionado e
validável: `brands/<id>.brand.json`, na raiz do repositório. O schema
normativo é `schemas/brand.schema.json`; a validação executável é
`tools/validate-brand.mjs` (`npm run validate:brand`, também etapa do CI).

O arquivo da marca é a **declaração** da marca. Os valores finais de cor,
raio e demais tokens continuam nos arquivos DTCG referenciados em
`packages/tokens/src/brands/` — o arquivo da marca referencia, não embute.

## Anatomia

| Bloco | O que declara |
|---|---|
| `schemaVersion` | Versão do formato (hoje `1`). Versão desconhecida é recusada, não adivinhada. |
| `identidade` | `id` (kebab-case, é o nome do arquivo), `nome`, `kind` (`marca-mae`, `marca` ou `demo` — demo é tema de demonstração declarado, nunca marca real) e `descricao` opcional com a intenção da identidade. |
| `estilo` | `campo` (`outline`, `filled`, `underlined`), `raio` (`pequeno`, `medio`, `amplo`, `pilula`) e `densidade` (`confortavel`, `compacta`). |
| `interacao` | `motion`: `discreto` ou `expressivo`. |
| `realizacoes` | `decisaoModal` (`dialog`, `bottom-sheet`), `navegacaoSecundaria` (`abas`, `segmentado`, `chips`) e `cantosDaTela` opcional (`adaptativo`, padrão, ou `fixo`): como padrões do núcleo se realizam nesta marca. |
| `plataformas` | Divergências opcionais de `web` e/ou `mobile` sobre `estilo`, `interacao` e `realizacoes`. Sobrescrita é parcial: chave ausente herda da raiz. Identidade, cores-base e tokens **não** divergem por plataforma. |
| `coresBase` | `primaria`, `superficie`, `texto` e `textoSobrePrimaria`, em hex sRGB `#RRGGBB` — a semente declarada da paleta. |
| `tokens` | `claro` e `escuro`: caminhos dos arquivos DTCG da marca em `packages/tokens/src/brands/`, relativos à raiz do repositório. |

Enums são **fechados** e chaves fora do espaço validado são **proibidas**
(`additionalProperties: false` em todo o schema). Não existe chave de escape:
se a marca precisa de algo que o formato não declara, isso é uma proposta de
mudança do núcleo (ADR), não um campo novo no arquivo da marca.

## O que a marca pode definir

- Sua identidade declarada e a intenção por trás das escolhas.
- Estilo de campo, caráter do raio e densidade padrão — inclusive divergindo
  entre web e mobile (ex.: densidade compacta no web, confortável no mobile).
- Caráter do motion e as realizações de decisão modal, navegação secundária e cantos da tela (superfície encostada na borda segue a curva do aparelho ou fica reta; o valor do raio é do hospedeiro/aproximação do núcleo, nunca inventado pela marca),
  também por plataforma (ex.: `dialog` no web, `bottom-sheet` no mobile).
- As cores-base da paleta e o par sobre a primária (branco ou tinta — abaixo).
- Quais arquivos de tokens DTCG a realizam, claro e escuro.

## O que a marca não pode definir

- **Semântica**: o que cada token, componente e padrão significa. Button
  executa ação, navegação usa link, erro é erro — em qualquer marca.
- **Comportamento e acessibilidade**: papéis ARIA, teclado, foco preso e
  retorno de foco no modal (vale para `dialog` e `bottom-sheet`), rótulo,
  ajuda e mensagem de erro de campo (valem para `outline`, `filled` e
  `underlined`), estados obrigatórios (hover, pressed, foco visível,
  desabilitado, inválido) e alvo de toque mínimo — densidade compacta nunca
  o reduz abaixo do mínimo do núcleo.
- **Motion contra a pessoa**: `expressivo` nunca anima contra
  `prefers-reduced-motion`; durações e curvas são tokens de fundação.
- **Contraste abaixo do mínimo** (abaixo) e qualquer valor bruto dentro de
  componente: componente consome token semântico ou de componente.
- Chaves, enums ou modos novos, e referência a tokens fora de
  `packages/tokens/src/brands/` ou de outra marca.

## Limites invioláveis do núcleo

1. **Semântica** — nomes e significados de tokens, componentes e padrões são
   do núcleo; a marca escolhe valores e realizações, não significados.
2. **Acessibilidade** — meta WCAG 2.2 AA (`docs/acessibilidade.md`): nome
   acessível, foco visível, teclado completo, `prefers-reduced-motion`.
3. **Estados obrigatórios** — toda realização entrega os mesmos estados;
   trocar `dialog` por `bottom-sheet`, ou `abas` por `segmentado`/`chips`, não remove
   estado, papel ou tecla.
4. **Contraste** — pares declarados validados em gate. No arquivo da marca,
   os pares documentados são:
   - `coresBase.texto` sobre `coresBase.superficie` ≥ **4,5:1**;
   - `coresBase.textoSobrePrimaria` sobre `coresBase.primaria` ≥ **4,5:1**,
     onde `textoSobrePrimaria` é o **branco** (`#FFFFFF`) ou a **tinta**
     (`coresBase.texto`) — o par que a marca usa como texto/ícone sobre o
     fundo primário, declarado no arquivo. Um terceiro valor é recusado.
   Os demais pares (hover, foco, borda essencial, feedback, modo escuro)
   continuam validados no build de tokens sobre os arquivos DTCG
   referenciados.

## Validação

```bash
npm run validate:brand                    # brands/*.brand.json
node tools/validate-brand.mjs <arquivo>   # um arquivo (ex.: import)
```

O validador confere estrutura e enums contra o schema, nome do arquivo ×
`identidade.id`, existência dos tokens referenciados, identidade declarada
nesses arquivos (`$extensions["com.cerne"].id` igual ao da marca; escuro com
`mode: "dark"`) e o contraste das cores-base. Recusa é **total** e em
pt-BR, listando todos os problemas: arquivo inválido não é aplicado
parcialmente, nem pelo CI nem pelo definidor.

## Definidor: exporta e importa exatamente este arquivo

O definidor (a ferramenta visual de definição de marca) não tem formato
próprio: **exporta e importa `brands/<id>.brand.json`**, byte a byte o
formato deste documento, acompanhado dos arquivos de tokens DTCG que o
campo `tokens` referencia.

- **Exportar**: gerar o `.brand.json` com as escolhas feitas na interface e
  os tokens claro/escuro correspondentes; antes de entregar, rodar a mesma
  validação (`tools/validate-brand.mjs`). Exportação que o validador recusa
  não é entregue como válida.
- **Importar**: ler o `.brand.json`, validar antes de aplicar qualquer
  escolha e, se recusado, mostrar os problemas sem aplicar nada. Importar
  não inventa chave, não completa enum desconhecido e não “corrige”
  contraste em silêncio — quem decide é a pessoa, no arquivo.
- Ida e volta sem perda: importar e exportar sem mexer devolve as mesmas
  escolhas; divergência de plataforma, par sobre a primária e referências
  de tokens sobrevivem ao ciclo.

## Exemplos no repositório

- `brands/demo-terracota.brand.json` — grafite e cor quente forte, raio
  pequeno: campo `filled`, raio `pequeno`, densidade `compacta` no web e
  `confortavel` no mobile, motion `expressivo`, `dialog` no web e
  `bottom-sheet` no mobile, navegação secundária em `chips`. Cores-base
  vindas dos tokens: primária `#9A3412` (`action.primary.background`),
  superfície `#FFF7ED` (`color.surface.default`), texto `#1C1917`
  (`color.text.primary`), branco sobre a primária.
- `brands/demo-floresta.brand.json` — verde profundo, superfícies suaves,
  raio amplo: campo `underlined`, raio `amplo`, densidade `confortavel`,
  motion `discreto`, `bottom-sheet` com `dialog` no web, navegação
  secundária em `abas`. Cores-base: primária `#166534`, superfície
  `#F0FDF4`, texto `#14532D`, branco sobre a primária.

As duas são `kind: "demo"`: prova do formato, nunca marcas reais.
