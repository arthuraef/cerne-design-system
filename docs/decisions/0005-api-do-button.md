# ADR-0005 — API e contrato do Button

- **Status:** Proposta — aguardando contrato detalhado, protótipo e aprovação
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 14, 17, 22 e 23; Apêndice A
- **Decisões relacionadas:** DE-11, DP-09 e DP-10; pendências D-07 e D-08

## Contexto

O Button é o primeiro vertical slice do MVP. Ele deve provar tokens, temas multimarcas, contrato estruturado, implementação React, documentação, testes, acessibilidade e consumo por agentes sem transformar o MVP em uma biblioteca extensa.

A API precisa distinguir hierarquia visual, intenção de risco, tamanho e estados sem permitir que aparência apague semântica. Em especial, **Button executa ação; navegação usa link**, mesmo quando o link recebe aparência semelhante.

## Decisão proposta

Definir o Button como componente de ação com contrato explícito, anatomia limitada e sem polimorfismo amplo no MVP.

### Anatomia proposta

- `root`
- `leadingIcon`
- `label`
- `trailingIcon`
- `spinner`, apenas durante loading

### API proposta

| Propriedade | Valores | Padrão | Observação |
|---|---|---|---|
| `variant` | `primary`, `secondary`, `ghost` | `primary` | Hierarquia visual |
| `intent` | `neutral`, `danger` | `neutral` | **Should**; risco ortogonal à hierarquia |
| `size` | `sm`, `md`, `lg` | `md` | Alturas propostas de 32, 40 e 48 px, a validar |
| `disabled` | boolean | `false` | Não executa ação |
| `loading` | boolean | `false` | Comunica progresso e impede ativação duplicada |
| `type` | `button`, `submit`, `reset` | `button` | Evita submissão acidental |
| `iconStart` / `iconEnd` | ícone suportado | — | Decorativo por padrão |
| `fullWidth` | boolean | `false` | Uso contextual |
| `children` | rótulo obrigatório | — | Sem Button somente com ícone no MVP |
| `onClick` | função | — | Evento de ativação na implementação React |

Regras decorrentes:

1. Não oferecer `asChild` irrestrito no MVP.
2. Não oferecer Button somente com ícone; um futuro `IconButton` exige problema, contrato e nome acessível próprios.
3. Ícone não substitui rótulo e, quando decorativo, fica fora do nome acessível.
4. `variant` expressa hierarquia; `intent=danger`, se entrar, expressa risco e não deve ser misturado à hierarquia.
5. Ação destrutiva exige julgamento sobre confirmação e reversibilidade; cor não resolve risco.
6. Estados mínimos: default, hover, active/pressed, focus-visible, disabled e loading.
7. Loading deve preservar dimensões, impedir ativação duplicada, comunicar progresso e não fazer o foco desaparecer. O comportamento exato com tecnologias assistivas ainda precisa ser validado.
8. Disabled deve ser perceptível, não acionável e compreensível no contexto.
9. No máximo uma ação primária dominante por contexto de decisão, salvo justificativa.
10. Não aninhar Button em outro elemento interativo.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| API limitada orientada a ação | Semântica clara e contrato verificável | Menos flexibilidade imediata | **Recomendada** |
| `asChild` polimórfico amplo | Reuso visual flexível | Confunde ação e navegação e enfraquece garantias | Adiar |
| `variant=danger` | API menor | Mistura hierarquia com risco | Rejeitada em favor de `intent` ortogonal |
| Button somente com ícone no MVP | Cobertura visual maior | Exige contrato próprio de nome, tooltip e alvo | Adiar para possível `IconButton` |
| Muitas variantes desde o início | Aparência de completude | Expande testes e governança sem evidência | Rejeitada |

## Consequências

### Positivas

- Contrato pequeno o bastante para ser testado de ponta a ponta.
- Agentes têm limites claros para decisões delegáveis e de julgamento.
- Três marcas podem variar visualmente sem alterar comportamento.
- A distinção entre ação e navegação vira regra operacional, não apenas recomendação editorial.

### Negativas e riscos

- Consumidores podem pedir flexibilidade que o MVP deliberadamente não oferece.
- `intent=danger` pode exigir tokens, contraste e padrões de confirmação adicionais.
- Loading e disabled têm nuances de teclado e leitor de tela que testes automatizados não resolvem sozinhos.
- Tamanhos propostos precisam ser validados com conteúdo real, zoom e marcas diferentes.

## Validação necessária

- Contrato estruturado revisado antes ou junto da implementação.
- Matriz de variantes, tamanhos e estados nas três marcas.
- Testes de teclado, foco visível, nome acessível e semântica nativa.
- Testes de loading sem ativação duplicada e sem perda indevida de foco.
- Testes de disabled sem ação e com percepção adequada.
- Contraste de texto, bordas essenciais e foco nos pares declarados.
- Composição realista com ação primária, secundária e link de navegação.
- Evals em que um agente escolha entre Button e link e escale ação destrutiva ambígua.

## Critério de aprovação

Aprovar quando contrato, implementação, documentação e testes concordarem e as pendências de loading/disabled tiverem evidência suficiente para o escopo declarado. A entrada de `intent=danger` no MVP pode ser aprovada separadamente como Should.

## Reversão ou revisão

Revisar se casos reais mostrarem que a API impede composições legítimas ou se evidências de acessibilidade exigirem outro comportamento. Ampliar polimorfismo ou adicionar variantes exige ADR ou revisão formal deste ADR.
