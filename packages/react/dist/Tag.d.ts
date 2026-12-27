import type { ReactNode } from 'react';
/**
 * Tag do Cerne (contrato: componentes/tag.md).
 * Categoria/filtro em cápsula. Variantes: estática, link, filtro
 * (aria-pressed) e removível (remover nomeado com a categoria).
 */
export interface CerneTagProps {
    href?: string;
    /** Filtro: estado pressionado controlado. */
    isPressed?: boolean;
    onPressedChange?: (isPressed: boolean) => void;
    /** Removível: ação de remover; nome acessível inclui o rótulo. */
    onRemove?: () => void;
    children: ReactNode;
}
export declare function CerneTag({ href, isPressed, onPressedChange, onRemove, children }: CerneTagProps): import("react").JSX.Element;
