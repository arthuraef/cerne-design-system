import type { ReactNode } from 'react';
/** Header (header.md): marca ao início, nav principal, atual anunciado. */
export interface CerneHeaderLink {
    label: ReactNode;
    href: string;
    current?: boolean;
}
export interface CerneHeaderProps {
    brand: ReactNode;
    brandHref?: string;
    links?: CerneHeaderLink[];
    actions?: ReactNode;
    navLabel?: string;
}
export declare function CerneHeader({ brand, brandHref, links, actions, navLabel }: CerneHeaderProps): import("react").JSX.Element;
