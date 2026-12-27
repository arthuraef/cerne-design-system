import type { ReactNode } from 'react';
/** MediaCard (media-card.md): cartão inteiro clicável, um único link. */
export interface CerneMediaCardProps {
    href: string;
    title: ReactNode;
    eyebrow?: ReactNode;
    text?: ReactNode;
    tags?: string[];
    media?: ReactNode;
    variant?: 'default' | 'featured' | 'horizontal' | 'overlay';
    tagsAsText?: boolean;
}
export declare function CerneMediaCard({ href, title, eyebrow, text, tags, media, variant, tagsAsText }: CerneMediaCardProps): import("react").JSX.Element;
