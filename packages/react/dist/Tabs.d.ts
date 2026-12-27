import type { ReactNode } from 'react';
/**
 * Tabs do Cerne (contrato: componentes/tabs.md).
 * Aria: setas movem e selecionam, Home/End, roving tabindex,
 * painel associado e focável.
 */
export interface CerneTabItem {
    id: string;
    label: string;
    panel: ReactNode;
    isDisabled?: boolean;
}
export interface CerneTabsProps {
    /** Rótulo do grupo de abas. */
    label: string;
    items: CerneTabItem[];
    selectedId?: string;
    defaultSelectedId?: string;
    onSelectionChange?: (id: string) => void;
}
export declare function CerneTabs({ label, items, selectedId, defaultSelectedId, onSelectionChange, }: CerneTabsProps): import("react").JSX.Element;
