# Cerne no Penpot — canvas visual, código como fonte da verdade

O Penpot é o **canvas de ajuste visual** do Cerne, do Design Grimoar e do
portfólio. Ele não substitui o código: a decisão do mantenedor (18/12/2026,
ADR-0014) continua valendo — **código é a fonte da verdade**. O Penpot serve
para o Arthur ver, arrastar e ajustar; o Muse lê os ajustes via MCP e aplica
nos repositórios, com testes e verificação ao vivo.

Por que Penpot e não Figma/OpenDesign: tokens nativos no formato DTCG (o
mesmo formato canônico do Cerne), layout Flex/Grid que é CSS de verdade,
MCP oficial para agentes lerem/editarem o arquivo, grátis e open-source.
Figma usa variáveis próprias (não DTCG) e o Make reconstrói em vez de
importar código — viraria uma segunda fonte da verdade. OpenDesign é gerador
por agente, não editor visual de canvas.

## 1. Conta gratuita

1. Acesse [design.penpot.app](https://design.penpot.app) e crie a conta
   (plano Professional é gratuito).
2. Crie um arquivo, por exemplo **“Cerne — canvas”**. É nele que tokens,
   componentes e as páginas do Grimoar/portfólio vão morar. Se preferir,
   um arquivo por site, todos conectados à mesma biblioteca de tokens.

## 2. Importar os tokens do Cerne

Os tokens são gerados das fontes DTCG reais — nunca edite o JSON à mão:

```bash
npm run export:penpot            # regenera exports/penpot/tokens.json
npm run export:penpot -- --check # falha se estiver desatualizado
```

No Penpot, com o arquivo aberto:

1. Abra o painel **Tokens**.
2. No rodapé do painel, **Tools → Import**.
3. Selecione `exports/penpot/tokens.json` (arquivo único: cada chave de
   primeiro nível vira um set; `$themes` e `$metadata` são lidos junto).

Sets importados, nesta ordem:

| Set | Conteúdo | Tokens |
| --- | --- | ---: |
| `primitivo` | valores brutos (cor, fonte, raio) | 109 |
| `fundacao` | tipografia, ícone, densidade confortável, layout, pesos de borda | 60 |
| `cerne-claro` / `cerne-escuro` / `cerne-contraste` | semânticos da marca-mãe por modo | 51 / 48 / 48 |
| `demo-terracota-claro/escuro` | semânticos da demo Terracota | 51 / 48 |
| `demo-floresta-claro/escuro` | semânticos da demo Floresta | 51 / 48 |
| `componente` | tokens de componente (referenciam semânticos) | 368 |
| `densidade-compacta` | override de densidade | 9 |

Temas prontos no import: grupo **“Marca e modo”** (Cerne claro/escuro/
contraste AAA, demos claro/escuro — um ativo por vez) e grupo **“Densidade”**
(compacta liga/desliga por cima de qualquer marca).

Conversões que o importador do Penpot exige (valores derivados das fontes,
nenhum valor novo): cor DTCG `{hex, components}` vira `"#RRGGBB"`;
dimensão `{value, unit}` vira `"1rem"`/`"44px"`; família de fonte vira só a
principal (Sora/Gabarito/Chivo Mono — fallback é assunto do CSS). Aliases
`{caminho.do.token}` são preservados. Os 5 tokens de motion
(`duration`/`cubicBezier`) são omitidos porque o Penpot não tem esses tipos;
motion continua existindo só no código.

Total: 891 tokens exportados de 896 nas fontes (896 − 5 de motion).

> Reimportar depois de mudar token no código: rode `npm run export:penpot`
> e importe de novo (Tools → Import substitui os sets). Ajuste visual feito
> só no Penpot **não** volta sozinho para o código — quem aplica é o Muse,
> pelo fluxo abaixo.

## 3. Ativar o MCP do Penpot

É o MCP que deixa o Muse ler seus ajustes (e montar páginas/componentes)
sem você exportar nada à mão.

1. No Penpot: **Your account → Integrations** (sua conta → integrações).
2. Ative o **MCP Server** e gere a **chave MCP** (aparece uma vez só —
   guarde no gerenciador de senhas, nunca cole em chat/commit).
3. Com o arquivo aberto: menu **File → MCP Server** e conecte a sessão.
4. Passe a chave ao Muse pelo canal seguro combinado na hora (não neste
   documento). Com a sessão conectada, o Muse lê páginas, componentes e
   tokens do arquivo aberto e pode criar/editar conteúdo via plugin API.

Limitação honesta: a escrita de tokens via MCP/plugin API é mais limitada
que a leitura; por isso token novo/alterado entra pelo import do JSON
gerado, e o MCP é usado principalmente para ler ajustes e montar canvas.

## 4. Fluxo de trabalho

1. **Arthur ajusta visualmente** no Penpot: espaçamento, cor, hierarquia,
   composição das páginas do Grimoar e do portfólio, usando os tokens e
   componentes da biblioteca. Comentários no arquivo ajudam a dizer o porquê.
2. **Muse lê via MCP** o que mudou (valores, medidas, comentários) e
   traduz para o código: token no Cerne quando a mudança é do sistema,
   CSS/template no site quando é só daquele site. Mudança de token que
   quebra contraste ou contrato é sinalizada antes de aplicar — o
   verificador do Cerne continua sendo o juiz.
3. **Muse aplica, testa e publica**: CI do Cerne, build dos sites,
   verificação ao vivo. Depois regenera `exports/penpot/tokens.json` para o
   canvas voltar a espelhar o código.
4. Se o ajuste visual revelar uma decisão nova (ex.: raio de superfície
   diferente), ela vira decisão registrada no projeto, não só um número
   solto no canvas.

Regra de ouro: **divergência entre Penpot e código é defeito** — ou o
canvas está desatualizado (reimportar) ou o ajuste ainda não foi aplicado
(pedir ao Muse). Nunca os dois como verdade ao mesmo tempo.

## Limites e resiliência do MCP hospedado

403 do Penpot MCP **não é limite de taxa**: em 20/12/2026 ele veio de
User-Agent/`MCP-Protocol-Version` indevidos e de sessão não conectada.
Não repetir a chamada — conferir, nesta ordem: arquivo aberto com
File → MCP Server → Connect ativo; MCP habilitado em Your account →
Integrations; cliente enviando o próprio User-Agent e sem
`MCP-Protocol-Version`. Só 429/5xx/rede ganham retry com backoff
(`tools/lib/resiliencia.mjs`). Se o canvas estiver indisponível, o DS não
para: código é a fonte da verdade e os tokens trafegam pelo JSON gerado
(`npm run export:penpot`). Mapa completo em `docs/resiliencia.md`.
