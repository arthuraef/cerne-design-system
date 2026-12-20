import type { ReactNode } from 'react';
/** Pagination (pagination.md): anterior/próximo nomeados, ordem do DOM. */
export interface CernePaginationLink { href:string; title:ReactNode }
export interface CernePaginationProps { previous?:CernePaginationLink; next?:CernePaginationLink; ariaLabel?:string }
export function CernePagination({previous,next,ariaLabel='Anterior e próximo'}:CernePaginationProps){
  return <nav className="ds-pagination" aria-label={ariaLabel}>
    {previous?<a className="ds-pagination__link" href={previous.href}><span className="ds-pagination__direction"><span aria-hidden="true">←</span> Anterior</span><span className="ds-pagination__title">{previous.title}</span></a>:<span/>}
    {next?<a className="ds-pagination__link ds-pagination__link--next" href={next.href}><span className="ds-pagination__direction">Próximo <span aria-hidden="true">→</span></span><span className="ds-pagination__title">{next.title}</span></a>:null}
  </nav>;
}
