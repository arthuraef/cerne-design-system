# Benchmark — Cerne × IBM Carbon × Adobe Spectrum 2

19/12/2026, a pedido do mantenedor, durante a revisão no Mac. Critério:
arquitetura, tokens, componentes, documentação, acessibilidade, governança e
prontidão para agentes. Carbon e Spectrum têm times dedicados e anos de
produção; o Cerne é 0.1.0 experimental de um mantenedor — a comparação mede
qualidade de desenho do sistema, não escala de operação.

## Os três em uma linha

- **Carbon (IBM):** o modelo de governança aberta. Quatro temas
  (White/Gray 10/90/100), tokens por papel em dez grupos (background, layer,
  field, border, text, link, icon, support, focus, skeleton), React e web
  components, definição de pronto em uso/estilo/código/acessibilidade, MCP
  oficial atrás de login IBMid.
- **Spectrum 2 (Adobe):** o modelo de comportamento acessível. Mais de 100
  aplicativos, tokens em três camadas (primitivo, semântico, componente),
  React Aria como primitivas de teclado/foco/ARIA reutilizáveis, escalas de
  densidade (medium/large), especificação pública de dados de design legível
  por máquina e MCP oficial.
- **Cerne:** o modelo de contrato verificável. 39 componentes, 266 tokens de
  componente com justificativa obrigatória, DTCG 2025.10 + Style Dictionary,
  marca-mãe + 2 demos em claro/escuro com contraste AA validado no build,
  verbete com schema, CLI verificadora, MCP local sem login, evals e auditor
  de drift.

## Por dimensão (0–5, julgamento do benchmark)

| Dimensão | Carbon | Spectrum 2 | Cerne | Leitura |
|---|---:|---:|---:|---|
| Arquitetura de tokens | 5 | 5 | 4 | Cerne está no mesmo desenho (3 camadas, papel, justificativa); falta modelo de camadas de superfície do Carbon e densidade do Spectrum |
| Componentes | 5 | 5 | 3 | 39 cobrem portfólio+Grimoar, mas sem primitivas de comportamento testadas em produção nem React |
| Documentação | 5 | 4 | 4 | Verbete gerado da fonte é forte; falta guia de escrita e exemplos vivos por estado |
| Acessibilidade | 5 | 5 | 3 | Contraste AA por construção é real; falta axe, tecnologia assistiva manual e evidência com usuários |
| Temas/marcas | 4 | 5 | 4 | 3 marcas × claro/escuro validados; sem alto contraste nem densidade |
| Governança | 5 | 4 | 3 | ADRs e exceções com expiração existem; sem usuários externos, deprecação nunca foi exercitada |
| Prontidão para agentes | 3 | 4 | 5 | MCP virou piso; o diferencial do Cerne é verificar (CLI/auditor/evals) sem login, não só entregar contexto |
| Distribuição/adoção | 5 | 5 | 1 | Não publicado, sem pacote, sem usuários — o maior buraco, e é decisão do mantenedor, não defeito de desenho |
| Identidade visual | 4 | 4 | 4 | Quiet luxury coerente; fontes e símbolo ainda aguardam aprovação do mantenedor |

## Veredito

O desenho está bom — e em um ponto está à frente dos dois: nenhum deles
entrega, sem login, uma ferramenta que o agente roda para provar que o que
gerou está dentro do sistema. Carbon e Spectrum entregam contexto excelente;
o Cerne entrega contexto + verificação.

Onde o Cerne perde, perde por maturidade, não por arquitetura: comportamento
acessível provado em produção (React Aria), evidência com usuários, pacote
publicado e usuários reais exercitando deprecação e governança. São os
próximos degraus naturais depois da publicação, nesta ordem: publicar,
rodar axe + revisão manual, camada React sobre primitivas, eval com agente
real publicado.

## Fontes

- Carbon, temas e tokens: https://carbondesignsystem.com/guidelines/themes/overview/
- Spectrum, tokens em três camadas: https://opensource.adobe.com/spectrum-design-data/articles/understanding-spectrum-tokens
- Estudo de referências do projeto: `docs/referencias.md`
