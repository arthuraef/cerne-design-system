import { type ReactNode } from 'react';
/** Accordion (accordion.md): details/summary nativos do contrato — estado
 * expandido anunciado pela plataforma, sem primitiva Aria. */
export interface CerneAccordionItem {
    id: string;
    title: ReactNode;
    content: ReactNode;
    defaultOpen?: boolean;
}
export interface CerneAccordionProps {
    items: CerneAccordionItem[];
    single?: boolean;
    headingLevel?: 2 | 3 | 4;
}
export declare function CerneAccordion({ items, single, headingLevel }: CerneAccordionProps): import("react").JSX.Element;
