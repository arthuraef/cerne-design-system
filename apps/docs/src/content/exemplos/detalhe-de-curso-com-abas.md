---
titulo: "Detalhe de curso com abas de conteúdo e avaliações"
resumo: "Quando serve: página de um curso em que a pessoa decide se matricula. O que demonstra: Breadcrumb, Badge de nível, DescriptionList de metadados, Tabs com três painéis reais e um único botão primário de matrícula."
ordem: "6"
componentes:
  - breadcrumb
  - badge
  - description-list
  - tabs
  - button
---

```html
<article class="ds-stack" aria-labelledby="curso-titulo">
  <nav aria-label="Trilha de navegação">
    <ol class="ds-breadcrumb__list">
      <li class="ds-breadcrumb__item">
        <a class="ds-breadcrumb__link" href="/cursos/">Cursos</a>
        <span class="ds-breadcrumb__separator" aria-hidden="true">/</span>
      </li>
      <li class="ds-breadcrumb__item">
        <a class="ds-breadcrumb__link" href="/cursos/design-de-produto/">Design de produto</a>
        <span class="ds-breadcrumb__separator" aria-hidden="true">/</span>
      </li>
      <li class="ds-breadcrumb__item">
        <span class="ds-breadcrumb__current" aria-current="page">Pesquisa com usuários na prática</span>
      </li>
    </ol>
  </nav>
  <h2 id="curso-titulo">Pesquisa com usuários na prática</h2>
  <p><span class="ds-badge ds-badge--info"><span class="ds-badge__dot" aria-hidden="true"></span>Nível intermediário</span></p>
  <p>Planeje, conduza e analise entrevistas e testes de usabilidade sem transformar a pesquisa em confirmação do que o time já acredita.</p>
  <dl class="ds-description-list" style="width:100%">
    <div class="ds-description-list__item">
      <dt class="ds-description-list__term">Carga horária</dt>
      <dd class="ds-description-list__value">24 horas em 6 semanas</dd>
    </div>
    <div class="ds-description-list__item">
      <dt class="ds-description-list__term">Formato</dt>
      <dd class="ds-description-list__value">Online, com aulas gravadas e encontros ao vivo às quartas</dd>
    </div>
    <div class="ds-description-list__item">
      <dt class="ds-description-list__term">Certificado</dt>
      <dd class="ds-description-list__value">Sim, ao concluir o projeto final</dd>
    </div>
    <div class="ds-description-list__item">
      <dt class="ds-description-list__term">Investimento</dt>
      <dd class="ds-description-list__value">R$ 1.490,00 em até 6 vezes</dd>
    </div>
  </dl>
  <p><button class="ds-button ds-button--primary" type="button">Matricular-se</button></p>
  <div class="ds-tabs" data-ds-tabs>
    <div class="ds-tabs__list" role="tablist" aria-label="Seções do curso">
      <button class="ds-tabs__tab" type="button" role="tab" id="curso-tab-conteudo" aria-controls="curso-painel-conteudo" aria-selected="true">Conteúdo</button>
      <button class="ds-tabs__tab" type="button" role="tab" id="curso-tab-avaliacoes" aria-controls="curso-painel-avaliacoes" aria-selected="false" tabindex="-1">Avaliações</button>
      <button class="ds-tabs__tab" type="button" role="tab" id="curso-tab-requisitos" aria-controls="curso-painel-requisitos" aria-selected="false" tabindex="-1">Requisitos</button>
    </div>
    <div class="ds-tabs__panel" role="tabpanel" id="curso-painel-conteudo" aria-labelledby="curso-tab-conteudo" tabindex="0">
      <h3>O que você vai estudar</h3>
      <ol>
        <li>Perguntas de pesquisa e hipóteses testáveis</li>
        <li>Recrutamento e triagem de participantes</li>
        <li>Roteiro de entrevista sem perguntas indutoras</li>
        <li>Teste de usabilidade moderado e não moderado</li>
        <li>Análise, síntese e apresentação de achados</li>
        <li>Projeto final com estudo completo revisado</li>
      </ol>
    </div>
    <div class="ds-tabs__panel" role="tabpanel" id="curso-painel-avaliacoes" aria-labelledby="curso-tab-avaliacoes" tabindex="0" hidden>
      <h3>Avaliações de quem fez</h3>
      <p>Nota média de 4,8 em 312 avaliações da turma anterior.</p>
      <blockquote>
        <p>“O módulo de roteiro mudou minhas entrevistas: parei de coletar elogio e comecei a coletar evidência.”</p>
        <p>— Marina Costa, Product Designer</p>
      </blockquote>
      <blockquote>
        <p>“Exigente no projeto final, mas a revisão individual vale o curso inteiro.”</p>
        <p>— Rafael Almeida, UX Researcher</p>
      </blockquote>
    </div>
    <div class="ds-tabs__panel" role="tabpanel" id="curso-painel-requisitos" aria-labelledby="curso-tab-requisitos" tabindex="0" hidden>
      <h3>O que você precisa</h3>
      <ul>
        <li>Experiência prévia com produto digital, em qualquer função</li>
        <li>Computador com câmera e microfone para os encontros ao vivo</li>
        <li>Cerca de 4 horas por semana para aulas e projeto</li>
        <li>Nenhuma ferramenta paga é exigida</li>
      </ul>
    </div>
  </div>
</article>
```
