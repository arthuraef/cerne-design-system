import type { ReactNode } from 'react';
/** Pagination (pagination.md): anterior/próximo nomeados, ordem do DOM. */
export interface CernePaginationLink {
    href: string;
    title: ReactNode;
}
export interface CernePaginationProps {
    previous?: CernePaginationLink;
    next?: CernePaginationLink;
    ariaLabel?: string;
}
export declare function CernePagination({ previous, next, ariaLabel }: CernePaginationProps): import("react").JSX.Element;
