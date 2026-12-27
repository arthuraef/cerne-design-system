import type { ReactNode } from 'react';
/** Drawer (drawer.md): Modal do Aria ancorado na lateral — Esc fecha,
 * foco preso, retorno de foco e clique no véu fecha (contrato do Drawer,
 * diferente do Dialog de confirmação). Título nomeia o painel. */
export interface CerneDrawerProps {
    title: string;
    side?: 'right' | 'left';
    triggerLabel?: string;
    isOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
    actions?: ReactNode;
    children: ReactNode;
}
export declare function CerneDrawer({ title, side, triggerLabel, isOpen, onOpenChange, actions, children }: CerneDrawerProps): import("react").JSX.Element;
