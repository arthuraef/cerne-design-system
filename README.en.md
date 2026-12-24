<p align="center"><img src="assets/brand/cerne-symbol.svg" width="72" alt="Cerne symbol: growth rings around a core"></p>

# Cerne — AI-native Design System

> **Cerne: the living core of the wood** (Portuguese for heartwood).
> Decision infrastructure and verifiable contracts for humans and AI
> agents — not just a component library.

**0.1.0 experimental · MIT license · not published yet** (package ready
locally; publishing requires the maintainer's explicit order).
Português: [README.md](README.md) — documentation is pt-BR first, English
at publication.

## Why this exists

I'm Arthur Adolpho Elias Ferreira, a Senior Product Designer (design since
2005, UX/Product since 2013). Cerne is, in this order: **(1) public proof**
of my work in Design Systems, Design Engineering and AI-assisted
development, and **(2) a usable open-source design system**.

What it demonstrates, verifiable in minutes:

- **Encoded decisions** — 15 foundation decisions answered and implemented,
  recorded as accepted ADRs.
- **Tokens as contract** — canonical **DTCG 2025.10** source, transformed
  by **Style Dictionary**, with custom gates: semantic coverage, **WCAG
  2.2 AA** contrast on declared pairs (light and dark), and component
  tokens only with justification. An invalid brand does not compile.
- **Real white-label** — Cerne as mother brand + 2 demonstration themes,
  official light/dark modes, same markup.
- **Verifiable AI-native** — machine-readable manifest, `llms.txt`, a CLI
  that audits consumer code, a local MCP server and deterministic evals.
  An agent doesn't guess: it queries, builds and **proves**.
- **Governance with teeth** — drift auditor, expiring exceptions, CI that
  fails on any divergence.

## Verify it yourself

Requires Node ≥ 22.11.

```bash
npm ci && npm --prefix apps/docs ci
npm run ci
npm run cerne -- components
npm run cerne -- verify examples/cabecalho-de-artigo/index.html
npm run mcp
```

## Inside

48 experimental components in dependency-free HTML/CSS + JS — from the
initial 8 (Button, Input, Select, Checkbox, Card, Dialog, Tabs, Toast)
through the portfolio/Design Grimoar coverage expansion (Radio, Switch,
Textarea, Badge, Avatar, Accordion, Breadcrumb, Table, Link, IconButton,
Tag, Kbd, Divider, Callout, CodeBlock, Figure, Slider, EmptyState,
Pagination, Menu, SearchField, CommandPalette, Header, Footer, Sidebar,
ListRow, SkipLink, MediaCard, Stat, Timeline, DescriptionList) plus the 9
added 2026-12-19 (Autocomplete, Skeleton, Progress, Stepper, DataGrid,
DatePicker, Rating, TreeView, Drawer) — each with a
schema-validated entry and live brand/mode preview; 3-layer tokens with 368
justified component tokens; 7 composition patterns; own typography proposal
(Sora / Gabarito / Chivo Mono, OFL, self-hosted), Lucide icons
(ISC), motion tokens with `prefers-reduced-motion`, and a monochrome SVG
symbol. Coverage matrix: docs/cobertura-portfolio-grimoar.md (pt-BR). React
is a future layer over this CSS/HTML core, not built yet.

## Honest limits

Not published or installable as a public library yet. AA guaranteed on
declared contrast pairs only; no browser axe or manual assistive-tech
review in this environment. MCP untested in a real client; Elyx bridge
unvalidated. Evals measure the verifier, not a model.

License: [MIT](LICENSE) © 2026 Arthur Adolpho Elias Ferreira.
