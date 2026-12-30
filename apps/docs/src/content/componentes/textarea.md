---
titulo: "Textarea"
resumo: "Texto longo com rótulo visível, ajuda, erro em texto e contador opcional."
status: "experimental"
anatomia:
  - "label — sempre visível, nomeia o que escrever"
  - "help — formato, tamanho ou exemplo antes do erro"
  - "textarea — área nativa de texto longo, resize vertical controlado"
  - "counter — caracteres usados do limite, sem anunciar cada tecla"
  - "error — erro em texto ligado por aria-describedby"
variantes:
  - "padrão — sem limite declarado"
  - "com contador — maxlength com contador acessível via aria-describedby"
  - "com erro — aria-invalid e mensagem junto do campo"
tamanhos:
  - "único — altura mínima de 120px, cresce por resize vertical da pessoa"
estados:
  - "default"
  - "focus-visible — anel de foco de 3px"
  - "aria-invalid — borda de erro com mensagem em texto"
  - "disabled — indisponível, sem resize, com motivo em texto"
acessibilidade:
  - "Rótulo associado por for/id; placeholder nunca substitui rótulo"
  - "Contador ligado por aria-describedby e sem aria-live: lido ao focar, não a cada tecla"
  - "Erro descrito em texto e associado ao campo, nunca só cor"
  - "Resize vertical preservado: quem escreve controla a altura"
tokens:
  - "component.textarea.background"
  - "component.textarea.text"
  - "component.textarea.label"
  - "component.textarea.help"
  - "component.textarea.counter"
  - "component.textarea.border"
  - "component.textarea.borderError"
  - "component.textarea.errorText"
  - "component.textarea.disabled.background"
  - "component.textarea.disabled.text"
  - "component.textarea.radius"
quandoUsar:
  - "Texto longo de vários parágrafos: descrição, comentário, mensagem, observação"
  - "Conteúdo que a pessoa revisa antes de enviar, com contador quando há limite"
  - "Resposta aberta em formulário, onde uma linha só apertaria a escrita"
quandoNaoUsar:
  - "Para dado curto de uma linha, como nome ou e-mail — use Input"
  - "Para escolher entre opções prontas em vez de escrever — use Select ou Radio"
  - "Para código com copiar e formatação mono — use CodeBlock para exibir, não coletar"
relacionados:
  - "input — quando o dado é curto e de uma linha"
  - "code-block — quando o texto é código para ler e copiar, não para editar"
  - "autocomplete — quando escrever filtra sugestões de uma lista"
faca:
  - "Diga o tamanho esperado na ajuda antes de a pessoa escrever"
  - "Use contador só quando existe limite real"
  - "Preserve o texto digitado quando houver erro de validação"
naoFaca:
  - "Não use Textarea para resposta de uma linha — isso é Input"
  - "Não bloqueie colar texto nem conte caracteres de forma punitiva"
  - "Não anuncie o contador a cada tecla com live region"
---

## Anatomia

Rótulo, ajuda, área nativa, contador opcional e erro — a mesma gramática
do Input, para texto que não cabe numa linha.

## Variantes

Com contador quando há limite real; sem limite, sem contador decorativo.
Erro segue o padrão dos campos: texto junto, associado, foco no problema.

## Estados

Focus visível, inválido com mensagem e disabled com motivo. O resize é
vertical e da pessoa, nunca removido.

## Acessibilidade

O contador entra no `aria-describedby` e não tem live region: é lido ao
focar o campo, sem interromper a escrita a cada tecla.

## Tokens

Fundo, texto, borda, erro, contador e raio são tokens de componente sobre
semânticos, validados claro e escuro nas três marcas.

## Faça / Não faça

Faça o limite ser conhecido antes da escrita. Resposta curta é Input;
escolha fechada é Select ou Radio.
