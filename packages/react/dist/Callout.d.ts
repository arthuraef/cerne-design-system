import type { ReactNode } from 'react';
/** Callout (callout.md): destaque estático; citação é blockquote com fonte. */
export interface CerneCalloutProps {
    variant?: 'info' | 'warning' | 'quote';
    title?: ReactNode;
    source?: ReactNode;
    children: ReactNode;
}
export declare function CerneCallout({ variant, title, source, children }: CerneCalloutProps): import("react").JSX.Element;
