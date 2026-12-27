import type { ReactNode } from 'react';
/** DescriptionList (description-list.md): dl/dt/dd semânticos. */
export interface CerneDescriptionItem {
    term: ReactNode;
    value: ReactNode;
}
export interface CerneDescriptionListProps {
    items: CerneDescriptionItem[];
    surface?: boolean;
}
export declare function CerneDescriptionList({ items, surface }: CerneDescriptionListProps): import("react").JSX.Element;
