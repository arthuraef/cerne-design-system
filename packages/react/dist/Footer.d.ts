import type { ReactNode } from 'react';
/**
 * Footer (footer.md): sem logo (tagline + links), com logo (marca +
 * tagline) ou sitemap (marca + colunas nomeadas + linha de crédito).
 */
export interface CerneFooterLink {
    label: ReactNode;
    href: string;
}
export interface CerneFooterColumn {
    title: string;
    links: CerneFooterLink[];
}
export interface CerneFooterProps {
    tagline?: ReactNode;
    links?: CerneFooterLink[];
    navLabel?: string;
    /** Marca (logo + nome); sem logo, o footer fica só com tagline e links. */
    logo?: ReactNode;
    logoHref?: string;
    /** Colunas de sitemap; com colunas, tagline/links viram a linha de baixo. */
    columns?: CerneFooterColumn[];
    children?: ReactNode;
}
export declare function CerneFooter({ tagline, links, navLabel, logo, logoHref, columns, children, }: CerneFooterProps): import("react").JSX.Element;
