# ADR-0004 — Herança, fallback e tokens obrigatórios de tema

- **Status:** Proposta — aguardando fixtures e aprovação
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 8, 13, 17 e 23
- **Decisões relacionadas:** DE-03, DE-04, DE-09 e DE-14

## Contexto

White-label e multimarcas são centrais ao produto. Uma marca deve poder expressar identidade sem redefinir semântica, comportamento, acessibilidade ou contratos. Para isso, o sistema precisa definir quais valores são obrigatórios, o que pode ser herdado, quando existe fallback e o que acontece quando um tema está incompleto ou inválido.

Fallback silencioso é especialmente perigoso: ele pode fazer uma marca parecer válida enquanto usa valores de outra identidade, esconde contraste insuficiente ou produz uma experiência diferente da aprovada.

## Decisão proposta

Exigir **cobertura completa dos tokens semânticos obrigatórios** para cada marca e modo declarado. Não usar fallback silencioso para corrigir tema incompleto ou inválido no caminho suportado.

Regras decorrentes:

1. Cada marca possui manifesto declarativo com identificador, nome, versão do schema, modos e status.
2. Marcas fornecem valores para significados semânticos existentes; não criam significados paralelos sem governança.
3. Tokens semânticos obrigatórios sem valor causam falha de validação e bloqueiam a geração do tema.
4. Herança só é permitida quando for explícita no manifesto, rastreável e validada no resultado final.
5. Fallback de fonte tipográfica é obrigatório e deve ser declarado; isso é diferente de fallback silencioso de tema.
6. Tokens de componente não são editáveis pela marca por padrão. Slots futuros `customizable: true` exigem contrato, allowlist e validação; no MVP permanecem desativados, salvo exceção aprovada.
7. Valores fora das faixas suportadas, aliases inválidos, ciclos e pares de contraste insuficientes bloqueiam o build do tema.
8. Modo declarado incompleto, como um modo escuro parcial, não deve ser publicado como suportado.
9. Erros devem identificar marca, modo, token ou par afetado, valor esperado, valor obtido e correção provável.
10. A garantia de acessibilidade vale apenas para marcas, modos, pares e condições efetivamente validados.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Cobertura completa sem fallback silencioso | Previsibilidade, governança e garantias condicionais claras | Cadastro de marca mais rigoroso | **Recomendada** |
| Herdar automaticamente de uma marca-base | Cadastro mais rápido | Esconde omissões e mistura identidades | Rejeitada como padrão silencioso |
| Fallback em runtime | Evita quebra visual imediata | Mascara erro e enfraquece validação | Rejeitada para tema inválido |
| Permitir qualquer token de componente por marca | Flexibilidade visual máxima | Fragmenta contratos e multiplica combinações a testar | Rejeitada no MVP |
| Tema parcial publicado com aviso | Entrega mais rápida | Consumidor não sabe o que está garantido | Rejeitada |

## Consequências

### Positivas

- A marca escolhe valores; o sistema garante resultados dentro do caminho suportado.
- Erros aparecem no build, antes de chegar ao consumidor.
- Agentes conseguem corrigir temas a partir de mensagens estruturadas.
- Três marcas podem ser comparadas sob o mesmo contrato.

### Negativas e riscos

- Criar uma marca exige mais trabalho inicial.
- A lista de tokens obrigatórios pode crescer e tornar migrações mais caras.
- Herança explícita mal modelada pode criar acoplamento entre marcas.
- Validação completa não cobre fundos, gradientes ou composições desconhecidas.

## Validação necessária

Criar fixtures para:

- três marcas válidas com personalidades perceptivelmente diferentes;
- token semântico obrigatório ausente;
- alias inexistente, ciclo e tipo incompatível;
- tentativa de alterar token ou comportamento fora da allowlist;
- raio, espaçamento, duração ou tamanho fora da faixa;
- contraste insuficiente em texto, borda essencial e foco;
- fonte sem fallback ou licença não verificada;
- modo declarado incompleto;
- herança explícita válida e herança que produz resultado inválido.

## Critério de aprovação

Aprovar quando as três marcas passarem, cada fixture inválida falhar pelo motivo correto e nenhuma falha gerar artefato parcialmente válido sem aviso bloqueante.

## Reversão ou revisão

Revisar se a cobertura completa impedir adoção legítima ou se surgirem casos reais de herança que não possam ser expressos com segurança. Qualquer relaxamento deve declarar impacto em acessibilidade, compatibilidade e garantias.
