import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Formato "verbete" de componente: markdown canônico com frontmatter validado.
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
    faca: z.array(z.string().min(1)).min(1),
    naoFaca: z.array(z.string().min(1)).min(1),
  }),
});

export const collections = { componentes };
