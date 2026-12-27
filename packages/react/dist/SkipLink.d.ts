import type { ReactNode } from 'react';
/** SkipLink (skip-link.md): primeiro focável, destino é o main. */
export interface CerneSkipLinkProps {
    href?: string;
    children?: ReactNode;
}
export declare function CerneSkipLink({ href, children }: CerneSkipLinkProps): import("react").JSX.Element;
