---
titulo: "Badge"
resumo: "Rótulo de status em palavras, nunca clicável e nunca só cor."
status: "experimental"
anatomia:
  - "root — elemento de texto em cápsula, sem interação"
  - "dot — ponto opcional que reforça o status"
  - "label — o status escrito por extenso, obrigatório"
variantes:
  - "neutral — estado sem valência (Rascunho, Arquivado)"
  - "info — informação de contexto (Novo, Beta)"
  - "success — concluído ou saudável (Publicado, Ativo)"
  - "warning — atenção sem bloqueio (Expira em breve)"
  - "error — falha ou bloqueio (Falhou, Vencido)"
  - "com ponto — reforço visual opcional em qualquer variante"
tamanhos:
  - "único — cápsula compacta alinhada ao texto vizinho"
estados:
  - "estático — Badge não tem hover, foco nem estado pressionado"
acessibilidade:
  - "Status sempre em palavras: cor e ponto são reforço, nunca o canal"
  - "Badge não é botão nem link: sem tabindex, sem cursor de clique"
  - "Texto legível sobre o fundo da variante, contraste AA validado"
tokens:
  - "component.badge.neutral.background"
  - "component.badge.neutral.text"
  - "component.badge.neutral.border"
  - "component.badge.info.background"
  - "component.badge.info.text"
  - "component.badge.info.border"
  - "component.badge.success.background"
  - "component.badge.success.text"
  - "component.badge.success.border"
  - "component.badge.warning.background"
  - "component.badge.warning.text"
  - "component.badge.warning.border"
  - "component.badge.error.background"
  - "component.badge.error.text"
  - "component.badge.error.border"
  - "component.badge.radius"
quandoUsar:
  - "Mostrar status em palavras junto a um item: novo, pendente, aprovado, expirado"
  - "Sinalizar estado que não é clicável e nunca depende só de cor"
  - "Etiquetar metadado curto ao lado de título, linha de lista ou cartão"
quandoNaoUsar:
  - "Para categoria ou filtro que a pessoa pode tocar e remover — use Tag"
  - "Para número de destaque com rótulo — use Stat"
  - "Para aviso que precisa de frase e contexto — use Callout"
relacionados:
  - "tag — quando a cápsula é interativa ou removível"
  - "stat — quando o destaque é uma métrica"
  - "avatar — quando a identidade é de pessoa ou equipe, não um status"
faca:
  - "Escreva o status como a pessoa falaria: Publicado, Vencido"
  - "Use uma variante por significado, consistente no produto inteiro"
  - "Coloque o Badge junto do título ou registro que ele qualifica"
naoFaca:
  - "Não torne Badge clicável — ação é Button, navegação é link"
  - "Não use Badge como filtro ou aba disfarçada"
  - "Não resuma status complexo num Badge sem explicação perto"
---

## Anatomia

Cápsula de texto com ponto opcional. Não há parte interativa: se precisa
clicar, não é Badge.

## Variantes

Neutro, info, sucesso, aviso e erro mapeiam os papéis de feedback do
sistema. O ponto é reforço; a palavra carrega o significado.

## Estados

Estático por contrato. Hover, foco ou cursor de clique num Badge são
defeito de composição, e o verificador reprova Badge clicável.

## Acessibilidade

Quem não distingue cor lê o mesmo status. Contraste de cada variante é
validado no build, claro e escuro.

## Tokens

Fundo, texto, borda e ponto de cada variante são tokens de componente
sobre os semânticos de feedback.

## Faça / Não faça

Faça o status ser lido sem a cor. Não use Badge para ação, filtro ou
contagem que pede clique — contagem de notificações é outro padrão.
