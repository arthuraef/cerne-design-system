# ADR-0001 — Formato canônico de tokens

- **Status:** Aceita — decidida pelo mantenedor em 18 de dezembro de 2026 (decisão 2: "DTCG: sim")
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 11, 12, 13 e 23
- **Decisão relacionada:** DP-01; pendência D-02

## Contexto

O Design System precisa de uma fonte canônica de tokens independente do Figma e de qualquer implementação específica. Essa fonte deve representar a hierarquia **primitive → semantic → component**, permitir aliases, validar tipos e cobertura, gerar temas para múltiplas marcas e ser compreensível por humanos e agentes de IA.

Criar um formato próprio daria controle total, mas também criaria custo permanente de especificação, validação, migração e interoperabilidade. Adotar um padrão emergente pode reduzir esse custo, desde que ele cubra as necessidades reais do MVP sem extensões opacas.

## Decisão proposta

Adotar o formato do **Design Tokens Community Group (DTCG)** como candidato prioritário para a fonte canônica dos tokens, sujeito a um spike antes da aprovação final.

Regras decorrentes:

1. Arquivos de tokens versionados no repositório são a fonte canônica.
2. Figma pode consumir representações dos tokens, mas alterações feitas apenas no Figma não alteram a fonte oficial.
3. A hierarquia primitive → semantic → component deve ser explícita e validável.
4. Componentes consomem tokens semânticos ou de componente no caminho suportado, não primitivos diretamente.
5. Tokens de componente são seletivos e justificados; nem toda propriedade vira token.
6. Extensões ao DTCG só são permitidas quando houver necessidade demonstrada, schema próprio, documentação e teste de validação.
7. A versão exata da especificação DTCG adotada deve ser registrada neste ADR antes da aprovação.
8. Nenhuma compatibilidade pública deve ser anunciada antes de ser verificada na versão efetivamente adotada.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| DTCG | Interoperabilidade potencial, semântica compartilhada e menor custo de especificação | Especificação e ferramentas ainda precisam ser validadas para o escopo | **Recomendada para spike** |
| Formato JSON próprio | Controle total e simplicidade inicial | Custo de manutenção, migração e documentação; menor interoperabilidade | Alternativa se o DTCG falhar no spike |
| Figma como fonte canônica | Familiar para designers | Acopla governança a uma ferramenta e dificulta validação independente | Rejeitada pelo PRD |
| CSS como fonte canônica | Saída direta para web | Mistura significado com implementação e limita outras plataformas | Rejeitada como fonte; CSS continua sendo saída |
| Tokens definidos no código React | Integração simples com a primeira implementação | Torna React dependência conceitual da especificação | Rejeitada |

## Consequências

### Positivas

- Separa significado de design da implementação.
- Facilita validação automática de aliases, tipos, cobertura e contraste.
- Permite gerar CSS e, futuramente, outras saídas sem redefinir os tokens.
- Dá a agentes uma fonte estruturada e versionada para consultar.

### Negativas e riscos

- Pode exigir extensões para metadados de governança, pares de contraste ou regras de personalização.
- Ferramentas podem interpretar partes da especificação de forma diferente.
- Mudanças futuras da especificação podem exigir migração.
- Um formato padronizado não garante, por si só, bons nomes ou boas decisões semânticas.

## Validação necessária

O spike deve demonstrar, com o Button e três marcas simuladas:

- primitivos, semânticos e tokens de componente seletivos;
- aliases válidos, referência inexistente, ciclo e tipo incompatível;
- cobertura obrigatória de tokens semânticos por marca;
- metadados necessários para pares de contraste e allowlist de personalização;
- mensagens de erro compreensíveis e acionáveis;
- geração determinística das saídas;
- ausência de dependência do Figma para alterar a fonte canônica.

## Critério de aprovação

Aprovar somente se o spike cobrir o MVP sem extensões que descaracterizem o formato. Se as extensões forem extensas ou frágeis, registrar a evidência e comparar novamente com um formato próprio mínimo.

## Reversão ou revisão

Revisar se a especificação mudar de forma incompatível, se as ferramentas não suportarem os casos necessários ou se o custo de extensões superar o benefício de interoperabilidade. Qualquer migração de tokens públicos deve seguir versionamento e guia de migração.

## Registro de aceitação (18/12/2026)

Implementado: fonte canônica em **DTCG 2025.10** — arquivos
`packages/tokens/src/*.tokens.json` (primitivos, fundação, marcas claro/
escuro, componente), valores estruturados de cor (`colorSpace`/`components`/
`hex`), dimensão e duração (`value`/`unit`), `fontFamily` como lista,
`cubicBezier` como 4 números; metadados do Cerne em `$extensions.com.cerne`.
Gate próprio valida a forma 2025.10 no build (cor como string legada é
rejeitada, com teste). O spike anterior foi removido: a fonte real é DTCG,
não uma exportação. Limite honesto: suporte de ferramentas ao 2025.10 ainda
é parcial no ecossistema; o que o Cerne garante é a forma validada aqui e a
saída CSS conferida por equivalência.
