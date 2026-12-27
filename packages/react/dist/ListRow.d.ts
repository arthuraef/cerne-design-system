import type { ReactNode } from 'react';
/** ListRow (list-row.md): linha editorial; vazia não é link. */
export interface CerneListRowProps {
    title: ReactNode;
    description?: ReactNode;
    number?: ReactNode;
    meta?: ReactNode;
    href?: string;
    empty?: boolean;
    headingLevel?: 2 | 3 | 4;
}
export declare function CerneListRow({ title, description, number, meta, href, empty, headingLevel }: CerneListRowProps): import("react").JSX.Element;
