import type { ReactNode } from 'react';
/**
 * Badge do Cerne (contrato: componentes/badge.md).
 * Status em palavras, nunca clicável, nunca só cor. Sem Aria: é texto.
 */
export interface CerneBadgeProps {
    variant?: 'neutral' | 'info' | 'success' | 'warning' | 'error';
    withDot?: boolean;
    children: ReactNode;
}
export declare function CerneBadge({ variant, withDot, children }: CerneBadgeProps): import("react").JSX.Element;
