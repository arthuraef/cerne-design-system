---
titulo: "Avatar"
resumo: "Identidade de uma pessoa ou grupo: foto, iniciais ou contagem, com nome acessível."
status: "experimental"
anatomia:
  - "root — círculo com foto ou iniciais"
  - "image — foto com alt correto ou vazio quando o nome está ao lado"
  - "initials — fallback quando não há foto ou ela falha"
  - "presence — ponto de estado com texto para leitor de tela"
  - "overflow — contagem excedente do grupo, com nome acessível do grupo"
variantes:
  - "foto — imagem recortada no círculo"
  - "iniciais — fallback sem foto, sem inventar pessoa"
  - "presença — online, ausente, ocupado ou offline, sempre com texto"
  - "grupo — avatares sobrepostos com excedente acessível"
tamanhos:
  - "sm — 32px, listas densas"
  - "md — 40px, padrão"
  - "lg — 56px, perfil e destaque"
estados:
  - "com foto"
  - "fallback de iniciais — inclusive quando a imagem falha ao carregar"
  - "presença online/ausente/ocupado/offline"
acessibilidade:
  - "Foto com alt do nome, ou alt vazio quando o nome visível está ao lado"
  - "Iniciais decorativas quando o nome está no texto; sozinhas, exigem nome acessível"
  - "Presença tem texto visually-hidden: o ponto sozinho não diz nada"
  - "Grupo anuncia quantas pessoas são, não só o número excedente"
tokens:
  - "component.avatar.background"
  - "component.avatar.text"
  - "component.avatar.border"
  - "component.avatar.presence.online"
  - "component.avatar.presence.away"
  - "component.avatar.presence.busy"
  - "component.avatar.presence.offline"
  - "component.avatar.presence.ring"
  - "component.avatar.overflow.background"
  - "component.avatar.overflow.text"
  - "component.avatar.radius"
faca:
  - "Use iniciais reais da pessoa como fallback"
  - "Mantenha o nome visível ao lado em listas e comentários"
  - "Descreva o grupo: Ana, Bruno e mais 3 pessoas"
naoFaca:
  - "Não invente foto de pessoa para preencher Avatar"
  - "Não use Avatar como botão sem rótulo de ação"
  - "Não sinalize presença só pela cor do ponto"
---

## Anatomia

Círculo com foto ou iniciais, ponto de presença opcional e, em grupo,
contagem excedente. O preview mostra foto (retrato ilustrado de exemplo — nenhuma pessoa
real), iniciais e o símbolo do Cerne.

## Variantes

Foto quando existe; iniciais quando não há ou a imagem falha. Grupo
sobrepõe com anel de separação e excedente nomeado.

## Estados

Presença tem quatro estados e todos têm texto para leitor de tela. A
falha de imagem cai para iniciais sem quebrar o layout.

## Acessibilidade

Avatar sem nome acessível é defeito: ou o nome está visível ao lado, ou o
componente carrega o nome. O verificador reprova Avatar mudo.

## Tokens

Fundo, iniciais, anel, presença e excedente são tokens de componente;
presença usa os papéis de feedback validados.

## Faça / Não faça

Faça a identidade ser lida, não só vista. Avatar clicável para perfil é
link com nome da pessoa, não o círculo solto.
