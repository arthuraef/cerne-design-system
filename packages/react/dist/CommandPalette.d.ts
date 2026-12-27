import { type ReactNode } from 'react';
/** CommandPalette (command-palette.md): Modal + SearchField + ListBox do
 * Aria — filtro local sem acento/caixa, teclado da lista, Esc fecha,
 * vazio explicado. Filtros em Tag combinam com o termo. */
export interface CerneCommandItem {
    id: string;
    title: string;
    excerpt?: string;
    category?: string;
}
export interface CerneCommandPaletteProps {
    items: CerneCommandItem[];
    onSelect: (item: CerneCommandItem) => void;
    triggerLabel?: ReactNode;
    isOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
    placeholder?: string;
    ariaLabel?: string;
    emptyText?: ReactNode;
}
export declare function CerneCommandPalette({ items, onSelect, triggerLabel, isOpen, onOpenChange, placeholder, ariaLabel, emptyText }: CerneCommandPaletteProps): import("react").JSX.Element;
