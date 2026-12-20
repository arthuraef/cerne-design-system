# Acessibilidade — meta WCAG 2.2 AA

Decisão do mantenedor (18/12/2026): **AA** como meta. Este documento separa
o que é garantido, o que é testado e o que não é — sem promessa global.

## Garantido por construção (gate de build)

- Os **16 pares de contraste declarados** (texto, ação, foco, borda
  essencial, feedback) são validados em `npm run build:tokens` para as
  **3 marcas × claro/escuro**. Abaixo do mínimo AA (4.5:1 texto, 3:1
  essencial), o build falha com par, esperado, obtido e correção.
- Token de componente só existe com justificativa e referência semântica;
  cor/raio/fonte/motion brutos no CSS dos componentes bloqueiam o auditor.
- `prefers-reduced-motion: reduce` desliga transições/animações dos
  componentes e do site.

## Testado deterministicamente

- HTML gerado: `lang`, um `h1`, ids únicos, `label[for]` válido, campo com
  nome acessível, referências aria para ids reais, `button` com `type`,
  `dialog` nomeado, padrão ARIA de Tabs.
- Verificador de consumidor (CLI/evals): campo sem rótulo, dialog sem nome,
  toast sem live region, Button de navegação, duas ações primárias, marca/
  modo desconhecidos.
- Comportamento nativo onde existe: `<dialog>` (Esc, foco preso e retorno),
  checkbox/select nativos, teclado completo nas Tabs.
- **Axe-core em jsdom** (`npm run test:axe`, também no CI) sobre o HTML
  gerado de home, tokens, verbetes Button/Tabs/Menu e padrões: zero
  violações. Teclado testado de verdade em jsdom: Tabs (setas/Home/End com
  roving tabindex), Menu (ArrowDown abre e foca, setas navegam, Escape fecha
  e devolve o foco), skip link presente e nenhum tabindex positivo.
  A primeira rodada encontrou e corrigiu: ícone Lucide aninhado engolindo o
  texto seguinte (link/botões sem nome acessível), `h3` de card pulando
  nível, `th` vazio na tabela de contraste, landmarks de breadcrumb
  duplicados e ausência de skip link no shell do docs.

## Não garantido / não testado neste ambiente

- Conformidade WCAG global de qualquer produto que consuma o Cerne.
- Auditoria em navegador real existe como script separado
  (`npm run test:axe:browser`, Chromium via Playwright, fora do CI pelo
  download do navegador): 13 rotas × claro/escuro/alto contraste com
  color-contrast e target-size medidos de verdade. Não roda a cada push;
  contraste de combinações fora das rotas amostradas segue só nos pares
  declarados do build.
- Revisão manual com tecnologia assistiva (leitor de tela, zoom, teclado
  físico) — pendente no Mac do mantenedor.
- Contraste de combinações fora dos pares declarados (ex.: texto sobre
  imagem, estados não listados).
