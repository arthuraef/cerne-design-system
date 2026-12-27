import type { ReactNode } from 'react';
/** Breadcrumb (breadcrumb.md): ancestrais linkáveis, atual sem link. */
export interface CerneBreadcrumbItem {
    label: ReactNode;
    href?: string;
}
export interface CerneBreadcrumbProps {
    items: CerneBreadcrumbItem[];
    ariaLabel?: string;
}
export declare function CerneBreadcrumb({ items, ariaLabel }: CerneBreadcrumbProps): import("react").JSX.Element;
