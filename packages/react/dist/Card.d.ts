import type { ReactNode } from 'react';
/** Card (card.md): agrupa conteúdo; não é botão nem clicável no todo. */
export interface CerneCardProps {
    title?: ReactNode;
    headingLevel?: 2 | 3 | 4;
    text?: ReactNode;
    actions?: ReactNode;
    children?: ReactNode;
}
export declare function CerneCard({ title, headingLevel, text, actions, children }: CerneCardProps): import("react").JSX.Element;
