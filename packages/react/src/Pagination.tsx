import type { ReactNode } from 'react';

/**
 * Pagination (pagination.md): anterior/próximo nomeados, ordem do DOM.
 * Nas pontas da sequência, `index` ocupa o lado que falta como
 * "Voltar ao índice" (variante --index, borda tracejada). Com anterior
 * e próximo presentes, o índice não aparece: ele é saída, não capítulo.
 * Setas são Lucide (arrow-left/arrow-right, ISC), iguais às do núcleo.
 */
export interface CernePaginationLink {
  href: string;
  title: ReactNode;
}
export interface CernePaginationProps {
  previous?: CernePaginationLink;
  next?: CernePaginationLink;
  /** Destino do índice, mostrado só numa ponta da sequência. */
  index?: CernePaginationLink;
  ariaLabel?: string;
}

function ArrowLeft() {
  return (
    <svg
      className="ds-pagination__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      className="ds-pagination__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function CernePagination({
  previous,
  next,
  index,
  ariaLabel = 'Anterior e próximo',
}: CernePaginationProps) {
  const indexAsPrevious = !previous && index ? index : undefined;
  const indexAsNext = previous && !next && index ? index : undefined;
  return (
    <nav className="ds-pagination" aria-label={ariaLabel}>
      {previous ? (
        <a className="ds-pagination__link" href={previous.href} rel="prev">
          <span className="ds-pagination__direction">
            <ArrowLeft /> Anterior
          </span>
          <span className="ds-pagination__title">{previous.title}</span>
        </a>
      ) : indexAsPrevious ? (
        <a
          className="ds-pagination__link ds-pagination__link--index"
          href={indexAsPrevious.href}
        >
          <span className="ds-pagination__direction">
            <ArrowLeft /> Voltar ao índice
          </span>
          <span className="ds-pagination__title">{indexAsPrevious.title}</span>
        </a>
      ) : (
        <span className="ds-pagination__spacer" aria-hidden="true" />
      )}
      {next ? (
        <a
          className="ds-pagination__link ds-pagination__link--next"
          href={next.href}
          rel="next"
        >
          <span className="ds-pagination__direction">
            Próximo <ArrowRight />
          </span>
          <span className="ds-pagination__title">{next.title}</span>
        </a>
      ) : indexAsNext ? (
        <a
          className="ds-pagination__link ds-pagination__link--next ds-pagination__link--index"
          href={indexAsNext.href}
        >
          <span className="ds-pagination__direction">
            <ArrowLeft /> Voltar ao índice
          </span>
          <span className="ds-pagination__title">{indexAsNext.title}</span>
        </a>
      ) : null}
    </nav>
  );
}
