# Guia de escrita — Cerne

Como o Cerne escreve para pessoas e agentes. Este guia não inventa regra
nova: ele reúne, num lugar só, o que os contratos dos componentes já
exigem — Button, Dialog, Toast, Input, Badge, EmptyState e Link são as
fontes. Se guia e contrato discordarem, o contrato vence e o guia é
corrigido (divergência é defeito).

## Voz

- **Direta e responsável.** Diga o que acontece, o que a pessoa pode fazer
  e o que não volta. Sem rodeio, sem entusiasmo de marketing.
- **O julgamento é humano, o texto deixa isso visível.** Quando algo exige
  decisão, o texto nomeia a decisão — não a esconde atrás de um "OK".
- **Limite declarado é parte do texto.** "Experimental", "ainda não
  publicado", "sem garantia global" aparecem por escrito, não em nota
  escondida. O Cerne não promete o que não verificou.
- **Português brasileiro primeiro.** Termo técnico consagrado pode ficar em
  inglês (token, drift, verbete é nosso), com explicação na primeira vez
  que aparece para quem está chegando.

## Gramática e forma

- **Verbo no infinitivo ou imperativo claro nos rótulos de ação:**
  Continuar, Voltar, Cancelar, Excluir, Manter projeto. Rótulo de botão é
  o verbo da decisão, nunca "OK" ou "Sim" (contrato do Dialog).
- **Frases curtas, uma ideia por frase.** Resultado e próximo passo cabem
  numa frase só no Toast; se não cabem, provavelmente são duas mensagens.
- **Título diz a decisão ou o destino.** Título de Dialog é pergunta ou
  afirmação da decisão; texto de link nomeia o destino — nada de
  "clique aqui" (contrato do Link).
- **Status em palavras, como a pessoa falaria:** Publicado, Vencido,
  Rascunho. Badge nunca é só cor nem ponto (contrato do Badge).
- **Números e datas sem ambiguidade** quando a consequência depende deles;
  nada de métrica inventada para parecer preciso.

## Linguagem inclusiva

- **Não culpe a pessoa.** Vazio, erro e falha são do sistema ou da
  situação, nunca "você fez errado" (contrato do EmptyState).
- **Nomeie pessoas sem presumir gênero** quando o gênero não é conhecido:
  prefira construções neutras ("quem mantém o projeto") a masculino
  genérico quando a frase permite sem ficar artificial.
- **Nunca só cor, só ícone ou só posição.** Erro, status e tipo de aviso
  são nomeados em texto (Input, Badge, Toast). Ícone decorativo fica fora
  do nome acessível; ícone com significado ganha nome próprio.
- **Explique o porquê do bloqueio.** Campo desabilitado, ação indisponível
  e permissão negada vêm com o motivo em texto próximo (contrato do Input).
- **Sem jargão como barreira.** Se o termo é necessário, ele é definido no
  lugar; se não é, ele sai.

## Microcopy

### Erro de campo

Erro mora junto do campo, em texto, dizendo como corrigir — não só que
errou (contrato do Input). A ajuda diz o formato esperado **antes** do
erro acontecer; placeholder nunca substitui rótulo.

- Faça: "Informe um e-mail válido, como nome@empresa.com."
- Não faça: "Erro!" / "Campo inválido." / só a borda vermelha.

### Confirmação e ação destrutiva

Título nomeia a decisão, texto nomeia a consequência: o que some, o que
fica, se volta. Botões com o verbo da decisão, foco inicial na ação
segura, Esc sempre cancela (contrato do Dialog). Danger é só para
destrutivo de verdade — perigo banalizado deixa de sinalizar (Button).

- Faça: "Excluir o projeto?" + "O projeto e seus verbetes somem para toda
  a equipe. Não há como desfazer." + [Manter projeto] [Excluir]
- Não faça: "Tem certeza?" + [Não] [Sim]

### Resultado (Toast)

Resultado e próximo passo numa frase; o tipo é nomeado no texto, não só
na cor. Erro persiste até ser dispensado e o botão de dispensar tem nome
próprio: "Dispensar aviso de erro" (contrato do Toast).

- Faça: "Projeto publicado. Ele já aparece na lista pública."
- Não faça: "Sucesso!" sem dizer o que aconteceu.

### Vazio

Diga por que está vazio e o que fazer, diferenciando primeiro uso de
busca sem resultado (contrato do EmptyState).

- Faça: "Nenhum verbete encontrado. Ajuste a busca ou limpe os filtros."
- Não faça: tela em branco, tabela fantasma ou "Nada aqui :(".

### Rótulos e ajuda

Rótulo é o nome do dado: "E-mail", "Nome completo". Ajuda vem antes do
campo e diz o formato; erro vem depois, perto de onde a correção
acontece (contrato do Input).

## Para agentes

O mesmo texto que a pessoa lê é o contexto do agente: manifesto,
`llms.txt` e verbetes usam esta voz. Agente que escreve interface com o
Cerne segue este guia e prova conformidade com a CLI verificadora — a
regra de escrita também é contrato, não gosto pessoal de quem gerou.
