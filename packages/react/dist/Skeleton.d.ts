/** Skeleton (skeleton.md): bloco aria-hidden, anúncio único em role=status.
 * Sem primitiva Aria — presentacional puro do núcleo. */
export interface CerneSkeletonProps {
    variant?: 'text' | 'title' | 'circle' | 'block';
    /** O que está carregando, anunciado uma vez. Ex.: "Carregando cases…". */
    statusLabel?: string;
    lines?: number;
}
export declare function CerneSkeleton({ variant, statusLabel, lines }: CerneSkeletonProps): import("react").JSX.Element;
