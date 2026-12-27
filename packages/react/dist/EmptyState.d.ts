import type { ReactNode } from 'react';
/** EmptyState (empty-state.md): vazio explicado com próximo passo. */
export interface CerneEmptyStateProps {
    title: ReactNode;
    text?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    headingLevel?: 2 | 3 | 4;
}
export declare function CerneEmptyState({ title, text, icon, action, headingLevel }: CerneEmptyStateProps): import("react").JSX.Element;
