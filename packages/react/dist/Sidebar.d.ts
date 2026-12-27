import type { ReactNode } from 'react';
/** Sidebar (sidebar.md): seções nomeadas, atual anunciado, vazio explicado. */
export interface CerneSidebarItem {
    label: ReactNode;
    href: string;
    current?: boolean;
}
export interface CerneSidebarSection {
    title: ReactNode;
    items: CerneSidebarItem[];
    emptyText?: ReactNode;
}
export interface CerneSidebarProps {
    sections: CerneSidebarSection[];
    ariaLabel?: string;
    searchTrigger?: ReactNode;
    headingLevel?: 2 | 3 | 4;
}
export declare function CerneSidebar({ sections, ariaLabel, searchTrigger, headingLevel }: CerneSidebarProps): import("react").JSX.Element;
