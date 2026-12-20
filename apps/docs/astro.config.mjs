import { defineConfig } from 'astro/config';

// Site estático, custo zero. Base path opcional via CERNE_BASE
// (ex.: CERNE_BASE=/cerne-design-system para GitHub Pages de projeto).
// Sem a variável, o build local continua servindo na raiz.
const base = process.env.CERNE_BASE || undefined;

export default defineConfig(base ? { base } : {});
