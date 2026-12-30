---
titulo: "Avatar"
resumo: "Identidade de uma pessoa ou equipe: foto, iniciais com cor do nome ou contagem, com nome acessível."
status: "experimental"
anatomia:
  - "root — círculo (pessoa) ou quadrado arredondado (equipe) com foto ou iniciais"
  - "image — foto com alt correto ou vazio quando o nome está ao lado"
  - "initials — duas iniciais a 40% do diâmetro, sobre a cor de identidade do hash do nome"
  - "presence — ponto de 1/4 do diâmetro no canto inferior direito, anel de 2px, com texto para leitor de tela"
  - "overflow — contagem excedente da pilha depois de quatro rostos, com nome acessível do grupo"
variantes:
  - "foto — imagem recortada na forma; se falhar, caem as iniciais"
  - "iniciais — sem foto: duas iniciais sobre a cor que o hash do nome escolhe (identity.01–08)"
  - "equipe — quadrado arredondado (ds-avatar--team); pessoa é sempre círculo"
  - "presença — online, ausente, ocupado ou offline, sempre com texto"
  - "pilha — sobreposição de 30% com anel de 2px; depois de quatro rostos, +N"
tamanhos:
  - "xs — 24px, metadados e pilhas densas"
  - "sm — 32px, listas densas"
  - "md — 40px, padrão"
  - "lg — 64px, perfil e destaque"
estados:
  - "com foto"
  - "fallback de iniciais — inclusive quando a imagem falha ao carregar"
  - "presença online/ausente/ocupado/offline"
acessibilidade:
  - "Foto com alt do nome, ou alt vazio quando o nome visível está ao lado"
  - "Iniciais decorativas quando o nome está no texto; sozinhas, exigem nome acessível"
  - "A cor de identidade nunca é o único identificador: nome ou iniciais sempre presentes"
  - "Presença tem texto visually-hidden: o ponto sozinho não diz nada"
  - "Grupo anuncia quantas pessoas são, não só o número excedente"
tokens:
  - "component.avatar.background"
  - "component.avatar.text"
  - "component.avatar.border"
  - "component.avatar.identity.01"
  - "component.avatar.identity.02"
  - "component.avatar.identity.03"
  - "component.avatar.identity.04"
  - "component.avatar.identity.05"
  - "component.avatar.identity.06"
  - "component.avatar.identity.07"
  - "component.avatar.identity.08"
  - "component.avatar.identityText"
  - "component.avatar.presence.online"
  - "component.avatar.presence.away"
  - "component.avatar.presence.busy"
  - "component.avatar.presence.offline"
  - "component.avatar.presence.ring"
  - "component.avatar.overflow.background"
  - "component.avatar.overflow.text"
  - "component.avatar.radius"
  - "component.avatar.radiusTeam"
quandoUsar:
  - "Identificar uma pessoa ou equipe por foto, iniciais com cor do nome ou contagem"
  - "Mostrar participantes empilhados com +N quando passam de quatro"
  - "Acompanhar nome, comentário ou responsável com presença visual e nome acessível"
quandoNaoUsar:
  - "Para imagem de conteúdo com legenda que explica o que olhar — use Figure"
  - "Para status em palavras ao lado de um item — use Badge"
  - "Para mídia de case ou artigo clicável — use MediaCard"
relacionados:
  - "figure — quando a imagem é conteúdo editorial com legenda"
  - "badge — quando o sinal é status, não identidade"
  - "media-card — quando a imagem lidera um cartão clicável"
faca:
  - "Use iniciais reais sobre a cor do hash do nome — mesmo nome, mesma cor, em qualquer plataforma"
  - "Círculo para pessoa, quadrado arredondado para equipe/time"
  - "Mantenha o nome visível ao lado em listas e comentários"
  - "Descreva o grupo: Ana, Bruno, Carla, Diego e mais 3 pessoas"
naoFaca:
  - "Não invente foto de pessoa para preencher Avatar"
  - "Não escolha a cor de identidade à mão nem mude a cor de uma pessoa entre telas"
  - "Não use Avatar como botão sem rótulo de ação"
  - "Não sinalize presença só pela cor do ponto"
---

## Anatomia

Pessoa é círculo; equipe é quadrado arredondado — a forma diz o tipo
antes de ler o nome. Sem foto, duas iniciais a 40% do diâmetro sobre a
cor de identidade que o hash do nome escolhe entre oito cores validadas
em contraste (≥4,5:1, 7:1 em alto contraste): o mesmo nome tem a mesma
cor em qualquer tela, tema, marca ou plataforma. O algoritmo é público
e idêntico no core e no React — FNV-1a do nome normalizado (minúsculas,
sem acentos) módulo 8. Em HTML, `data-ds-avatar-name="Nome"` aplica
iniciais e cor; a classe `ds-avatar--identity-N` fixa o resultado sem JS.

## Variantes

Foto quando existe; iniciais quando não há ou a imagem falha. Pilha
sobrepõe 30% do diâmetro com anel de 2px na cor da superfície e, depois
de quatro rostos, resume o resto em +N nomeado. Presença é um ponto de
1/4 do diâmetro no canto inferior direito, com o mesmo anel de 2px, e
escala com o tamanho — 6px no xs, 16px no lg.

## Estados

Com foto, fallback de iniciais e presença em quatro estados — todos com
texto para leitor de tela. A falha de imagem cai para iniciais sobre a
cor de identidade sem quebrar o layout.

## Tamanhos

Quatro tamanhos fixos — 24, 32, 40 e 64px. Nada entre eles: tamanho
novo é decisão de sistema, não ajuste local. Iniciais e presença derivam
do diâmetro, então a proporção se mantém em todos.

## Acessibilidade

Avatar sem nome acessível é defeito: ou o nome está visível ao lado, ou o
componente carrega o nome. O verificador reprova Avatar mudo. A cor de
identidade ajuda a reconhecer, nunca identifica sozinha.

## Tokens

Fundo neutro, iniciais, anel, presença e excedente são tokens de
componente; a paleta de identidade é semântica de marca
(`color.identity.01–08` + `color.identity.text`), então cada marca pode
ter a sua — desde que passe no gate de contraste em claro, escuro e alto
contraste.

## Faça / Não faça

Faça a identidade ser lida, não só vista. Avatar clicável para perfil é
link com nome da pessoa, não o círculo solto.
