# ADR-0009 — Escopo CSS e distribuição por marca

- **Status:** Proposta — aguardando demonstração multimarcas e medição de payload
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 12, 13, 16 e 23
- **Decisões relacionadas:** DP-03 e DP-14

## Contexto

O MVP precisa demonstrar três marcas usando o mesmo Button e a mesma composição, sem duplicar componentes. Também precisa permitir que marcas diferentes coexistam na mesma página para comparação, sem colisão de estilos.

Ao mesmo tempo, um produto de marca única não deveria ser obrigado a baixar CSS de todas as marcas. A estratégia de distribuição afeta payload, cache, ordem de carregamento, especificidade e experiência de instalação.

## Decisão proposta

Usar **CSS Custom Properties escopadas por `data-brand`** como saída principal de temas e distribuir **um arquivo CSS por marca**, com bundle combinado opcional.

Modelo conceitual:

```html
<section data-brand="marca-a">
  <!-- componentes usam os tokens resolvidos da marca A -->
</section>

<section data-brand="marca-b">
  <!-- os mesmos componentes usam os tokens da marca B -->
</section>
```

Regras decorrentes:

1. Componentes consomem variáveis semânticas ou de componente, não valores brutos de marca.
2. Trocar `data-brand` altera o tema sem trocar a implementação do componente.
3. Marcas podem coexistir na mesma página sem vazar valores uma para a outra no caminho suportado.
4. Arquivo por marca é a distribuição principal; bundle combinado é conveniência opcional para demonstrações ou produtos multimarcas.
5. Tema inválido não é publicado; fallback silencioso não corrige marca ausente ou incompleta.
6. Comportamento quando `data-brand` está ausente ou desconhecido deve ser definido no contrato de consumo antes da publicação.
7. Nomes de variáveis públicas são contrato e seguem versionamento.
8. Especificidade e ordem de carregamento devem ser documentadas e testadas.
9. CSS-in-JS não é a saída principal do MVP.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| CSS variables + `data-brand` | Isolamento, troca em runtime e coexistência de marcas | Exige disciplina de escopo e nomes | **Recomendada** |
| Classes de tema geradas por componente | Controle fino | Multiplica CSS e acopla marca a componente | Rejeitada |
| CSS-in-JS | Integração com React | Acopla tema à implementação e pode prejudicar outras plataformas | Rejeitada como saída principal |
| Build separado por marca | Isolamento forte | Impede comparação e coexistência simples na mesma página | Alternativa para consumidores específicos |
| Um único CSS com todas as marcas | Instalação simples | Payload desnecessário para marca única | Apenas bundle opcional |

## Consequências

### Positivas

- Mesmo componente funciona em várias marcas.
- Demonstração multimarcas fica direta e convincente.
- Produto de marca única pode carregar apenas o tema necessário.
- Tokens continuam independentes do React.

### Negativas e riscos

- Escopos aninhados podem produzir herança inesperada se não forem especificados.
- Ordem de carregamento e especificidade podem gerar conflitos com CSS do consumidor.
- Variáveis ausentes podem falhar de forma pouco visível se não houver validação e testes.
- Bundle combinado pode crescer e esconder custo de payload.

## Validação necessária

- Mesma composição renderizada nas três marcas.
- Duas ou três marcas coexistindo na mesma página sem vazamento.
- Troca de marca sem remontar ou duplicar componentes.
- Estados do Button validados em cada marca.
- Arquivo individual e bundle combinado gerados a partir da mesma fonte.
- Baseline de tamanho e tempo de build, sem meta inventada.
- Comportamento testado para marca ausente, desconhecida e escopos aninhados.
- Instalação externa seguindo a documentação.

## Critério de aprovação

Aprovar quando isolamento, coexistência, estados e distribuição forem demonstrados e o payload for medido. Se o bundle combinado prejudicar o consumo principal, ele pode ser removido sem invalidar o escopo por `data-brand`.

## Reversão ou revisão

Revisar se navegadores suportados, performance, conflitos de especificidade ou necessidades de outras plataformas exigirem outra estratégia. Renomear variáveis públicas exige migração e versionamento incompatível quando aplicável.
