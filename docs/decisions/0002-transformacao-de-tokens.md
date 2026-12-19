# ADR-0002 — Transformação de tokens

- **Status:** Aceita — decidida pelo mantenedor em 18 de dezembro de 2026 (decisão 3: "Style Dictionary")
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 11, 12, 13 e 23
- **Decisão relacionada:** DP-02

## Contexto

Tokens canônicos precisam ser validados e transformados em artefatos consumíveis, inicialmente CSS Custom Properties por marca e metadados para documentação e validação. O transformador não deve definir o significado dos tokens nem se tornar uma dependência conceitual irreversível.

As principais preocupações são determinismo, qualidade das mensagens de erro, suporte ao formato escolhido no ADR-0001, controle sobre nomes e escopos CSS, custo de manutenção e possibilidade de substituir a ferramenta.

## Decisão proposta

Usar **Style Dictionary** como transformador candidato no MVP, atrás de comandos e interfaces próprias do projeto.

Regras decorrentes:

1. O consumidor e os agentes usam comandos do Design System, não comandos internos do transformador como contrato público.
2. A configuração do transformador fica isolada no pacote de tokens.
3. Validações de schema, alias, cobertura, allowlist, faixas e contraste acontecem antes ou durante o build, com falhas bloqueantes e mensagens acionáveis.
4. Tema inválido não gera artefato parcialmente válido de forma silenciosa.
5. A saída deve ser determinística: mesmas entradas e mesma versão produzem os mesmos artefatos, salvo metadados explicitamente excluídos dessa garantia.
6. Nenhuma versão específica da ferramenta é aprovada por este ADR; a versão do spike e suas limitações devem ser registradas antes da aprovação.
7. Substituir o transformador não deve exigir renomear tokens públicos nem alterar contratos de componentes.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Style Dictionary | Ferramenta especializada e ecossistema existente | Pode exigir adaptações para DTCG, erros e escopos desejados | **Recomendada para spike** |
| Transformador próprio | Controle total sobre regras e mensagens | Custo contínuo de manutenção e testes | Alternativa se o spike revelar atrito alto |
| Scripts ad hoc por saída | Início rápido | Duplicação, inconsistência e baixa governança | Rejeitada |
| Build manual de CSS por marca | Simples para uma demonstração | Não prova o pipeline nem escala para validação | Rejeitada |

## Consequências

### Positivas

- Evita construir infraestrutura genérica antes de provar o vertical slice.
- Mantém a fonte canônica separada das saídas.
- Permite concentrar esforço próprio nas regras do Design System.

### Negativas e riscos

- A ferramenta pode impor convenções incompatíveis com nomes, escopos ou metadados necessários.
- Erros internos podem ser pouco acionáveis para designers e agentes.
- Atualizações podem alterar saídas e exigir testes de regressão.
- Configuração excessivamente customizada pode anular o benefício de usar uma ferramenta pronta.

## Validação necessária

O spike deve executar o pipeline completo com Button e três marcas e verificar:

- resolução de aliases e detecção de ciclos;
- geração de CSS escopado por marca;
- preservação dos nomes públicos esperados;
- falha bloqueante para tema incompleto ou contraste inválido;
- mensagens que identifiquem marca, token/par afetado, esperado, obtido e correção provável;
- repetição do build com saídas equivalentes;
- tempo de build e tamanho dos artefatos como baseline, sem meta inventada;
- facilidade de isolar a configuração e substituir a ferramenta.

## Critério de aprovação

Aprovar se o spike atender ao pipeline do MVP com customização compreensível e erros acionáveis. Se for necessário contornar a ferramenta em pontos centrais, comparar o custo real com um transformador próprio mínimo.

## Reversão ou revisão

Revisar se o suporte ao formato canônico for insuficiente, se a saída deixar de ser determinística, se os erros prejudicarem agentes e mantenedores ou se o custo de atualização superar o benefício.

## Registro de aceitação (18/12/2026)

Implementado: **Style Dictionary 5.8.1** (devDependency com versão fixada e
lockfile) é o transformador oficial que gera o CSS por marca/modo a partir
dos tokens DTCG, atrás do comando próprio `npm run build:tokens`. Gates
próprios rodam antes (cobertura, contraste AA claro/escuro, justificativa
de token de componente, forma DTCG) e a saída do Style Dictionary é
conferida por equivalência contra os valores validados — divergência falha
o build. Equivalência com o build anterior: Demo Terracota/Floresta no
claro idênticas (só a fonte mudou); a marca-mãe Cerne mudou de propósito
(identidade própria, decisão 6).
