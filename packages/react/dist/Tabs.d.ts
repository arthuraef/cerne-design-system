import { type ReactNode } from 'react';
/**
 * Tabs do Cerne (contrato: componentes/tabs.md).
 * Um contrato, duas apresentações estéticas: 'underline' (abas com
 * sublinhado, padrão) e 'segmented' (trilho com pílula). Semântica,
 * teclado, estados e seleção são idênticos — só o desenho muda.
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
    /**
     * Apresentação estética do mesmo contrato: 'underline' (abas) ou
     * 'segmented' (segmentado). A marca define o padrão dela no arquivo
     * da marca (realizacoes.navegacaoSecundaria); aqui é a escolha local.
     */
    variant?: 'underline' | 'segmented';
    selectedId?: string;
    defaultSelectedId?: string;
    onSelectionChange?: (id: string) => void;
}
export declare function CerneTabs({ label, items, variant, selectedId, defaultSelectedId, onSelectionChange, }: CerneTabsProps): import("react").JSX.Element;
