import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Formato da página de componente: markdown canônico com frontmatter validado.
// O build FALHA se faltar qualquer campo obrigatório — é o portão de qualidade
// herdado do Design Grimoar (schema rígido antes da publicação).
const componentes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/componentes' }),
  schema: z.object({
    titulo: z.string().min(1),
    resumo: z.string().min(1),
    status: z.enum(['proposta', 'experimental', 'estavel', 'depreciado']),
    anatomia: z.array(z.string().min(1)).min(1),
    variantes: z.array(z.string().min(1)).min(1),
    tamanhos: z.array(z.string().min(1)).min(1),
    estados: z.array(z.string().min(1)).min(1),
    acessibilidade: z.array(z.string().min(1)).min(1),
    // Caminhos de tokens reais (ex.: color.action.primary.background).
    // O auditor (npm run audit) verifica se cada um existe em packages/tokens.
    tokens: z.array(z.string().regex(/^[a-z]+(\.[a-zA-Z0-9]+)+$/)).min(1),
    // Orientação de escolha (ponto 1 da análise AI-ready, 30/12/2026):
    // quando usar / quando não usar (apontando a alternativa) / relacionados
    // no formato "slug — quando preferir". Servida ao agente via MCP/manifesto.
    quandoUsar: z.array(z.string().min(1)).min(2).max(4),
    quandoNaoUsar: z.array(z.string().min(1)).min(2),
    relacionados: z.array(z.string().regex(/^[a-z-]+ — .+/)).min(2),
    // Faça / Não faça (ponto 2 da análise AI-ready, 30/12/2026): regras
    // curtas de uso certo/errado, 3–4 por lado, servidas ao agente junto
    // da orientação de escolha. O auditor barra item genérico repetido.
    faca: z.array(z.string().min(1)).min(3).max(4),
    naoFaca: z.array(z.string().min(1)).min(3).max(4),
  }),
});

// Exemplos de composição (ponto 3 da análise AI-ready, 30/12/2026):
// tela real com nome descritivo (uso + estado), código HTML copiável na
// cerca do corpo (React opcional em cerca tsx). A mesma fonte renderiza
// vivo em /exemplos/ e é servida ao agente via MCP/CLI/manifesto.
const exemplos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/exemplos' }),
  schema: z.object({
    titulo: z.string().min(12),
    resumo: z.string().min(20),
    ordem: z.coerce.number().int().positive(),
    componentes: z.array(z.string().regex(/^[a-z-]+$/)).min(2),
  }),
});

export const collections = { componentes, exemplos };
