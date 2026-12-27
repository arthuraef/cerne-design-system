import type { ReactNode } from 'react';
/** Figure (figure.md): mídia com legenda que diz o que olhar. */
export interface CerneFigureProps {
    caption: ReactNode;
    title?: ReactNode;
    src?: string;
    alt?: string;
    children?: ReactNode;
}
export declare function CerneFigure({ caption, title, src, alt, children }: CerneFigureProps): import("react").JSX.Element;
export declare function CerneFigureGallery({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
