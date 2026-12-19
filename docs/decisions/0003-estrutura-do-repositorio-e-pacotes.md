# ADR-0003 — Estrutura do repositório e pacotes

- **Status:** Proposta — aguardando scaffold e aprovação
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 12, 18, 19 e 23
- **Decisão relacionada:** DP-04; pendências D-04 e D-16

## Contexto

O MVP precisa separar especificação, tokens, contratos, implementação React, validação e documentação sem criar uma estrutura maior do que o problema exige. Ao mesmo tempo, a separação deve deixar claro que React é a primeira implementação, não a definição conceitual do sistema.

Também é necessário evitar pacotes vazios criados apenas para sinalizar uma arquitetura futura. MCP, por exemplo, não deve ganhar um pacote vazio no MVP.

## Decisão proposta

Usar um **monorepo enxuto**, criando pacotes apenas quando houver responsabilidade, ciclo de vida ou fronteira de consumo reais.

Estrutura inicial proposta:

```text
.
├── AGENTS.md
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── PRD.md
├── docs/
│   ├── principles/
│   ├── architecture/
│   ├── accessibility/
│   ├── governance/
│   └── decisions/
├── packages/
│   ├── tokens/
│   ├── contracts/
│   ├── react/
│   └── validator/
├── apps/
│   └── docs/
├── examples/
│   ├── valid/
│   └── invalid/
├── governance/
│   ├── exceptions/
│   └── evals/
└── .github/workflows/
```

Responsabilidades:

| Área | Responsabilidade |
|---|---|
| `packages/tokens` | Fonte canônica, marcas, validação de tema e build de artefatos |
| `packages/contracts` | Schemas e contratos independentes de React |
| `packages/react` | Implementação de referência em React e TypeScript |
| `packages/validator` | CLI central e regras de enforcement |
| `apps/docs` | Storybook, matriz de marcas/estados e composição demonstrativa |
| `examples` | Exemplos válidos e inválidos verificáveis |
| `governance` | Exceções e evals versionados |
| `docs/decisions` | ADRs aprovados e histórico de decisões |

Regras decorrentes:

1. Não criar pacote MCP vazio no MVP.
2. Não duplicar contratos ou tokens em documentação, Storybook ou implementação.
3. Dependências devem apontar das implementações para especificações, nunca o contrário.
4. Gerenciador de pacotes e ferramenta de monorepo permanecem pendentes até o spike; pnpm é apenas candidato a avaliar.
5. Publicação independente de pacotes só deve ser adotada se houver benefício real para consumidores e manutenção.
6. A estrutura exata pode mudar durante o scaffold, desde que as fronteiras de responsabilidade sejam preservadas e a mudança seja registrada.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Monorepo enxuto | Mudanças coordenadas, contratos e testes próximos, menor custo inicial | Exige disciplina de fronteiras e versionamento | **Recomendada** |
| Repositórios separados | Isolamento forte | Coordenação e rastreabilidade mais caras para um MVP pequeno | Rejeitada para o MVP |
| Pacote único | Simplicidade máxima | Mistura especificação, React, CLI e tokens; dificulta consumo parcial | Rejeitada |
| Muitos pacotes desde o início | Aparência de maturidade arquitetural | Sobrecarga e abstrações sem evidência | Rejeitada |

## Consequências

### Positivas

- Facilita provar o vertical slice de ponta a ponta.
- Mantém contratos e tokens independentes do React.
- Permite que agentes encontrem fontes normativas sem procurar em vários repositórios.
- Reduz custo de contribuição e revisão no início.

### Negativas e riscos

- Fronteiras podem erodir se imports internos não forem controlados.
- Versionamento conjunto ou independente pode gerar complexidade.
- Storybook e documentação podem virar fontes paralelas se não houver verificação.

## Validação necessária

O scaffold mínimo deve demonstrar:

- instalação e build a partir de um clone limpo;
- comandos documentados para validar, testar e executar a demonstração;
- Button consumindo contrato e tokens sem duplicação;
- CLI validando fixtures válidas e inválidas;
- Storybook exibindo três marcas e estados do Button;
- ausência de dependência conceitual de React nos pacotes de tokens e contratos;
- custo aceitável para um mantenedor inicial.

## Critério de aprovação

Aprovar após o scaffold provar o fluxo completo sem pacotes decorativos. Se alguma fronteira não tiver uso real, removê-la ou adiá-la em vez de mantê-la por estética arquitetural.

## Reversão ou revisão

Revisar quando houver múltiplas implementações, ciclos de release incompatíveis, necessidade de permissões separadas ou evidência de que o monorepo prejudica contribuidores e consumidores.
