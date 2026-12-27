import type { ReactNode } from 'react';
/** Toast (toast.md): role=status, role=alert só no erro; nunca rouba foco.
 * O Toast do Aria segue UNSTABLE — aqui o contrato é cumprido com a
 * semântica nativa, sem depender de API instável. */
export interface CerneToastProps {
    variant?: 'success' | 'warning' | 'error' | 'info';
    title?: ReactNode;
    text: ReactNode;
    icon?: ReactNode;
    onDismiss?: () => void;
    dismissLabel?: string;
}
export declare function CerneToast({ variant, title, text, icon, onDismiss, dismissLabel }: CerneToastProps): import("react").JSX.Element;
export declare function CerneToastRegion({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
