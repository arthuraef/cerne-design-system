import type { ReactNode } from 'react';
/**
 * IconButton do Cerne (contrato: componentes/icon-button.md).
 * Nome acessível obrigatório nomeando a ação. Variantes: fantasma, com
 * borda, toggle (aria-pressed) e link (href navega).
 */
export interface CerneIconButtonProps {
    /** Nome da ação: "Fechar", "Alternar tema". Obrigatório. */
    label: string;
    bordered?: boolean;
    size?: 'sm' | 'md';
    isDisabled?: boolean;
    /** Toggle: estado pressionado controlado. */
    isPressed?: boolean;
    onPressedChange?: (isPressed: boolean) => void;
    /** Com href vira link com a mesma forma. */
    href?: string;
    onPress?: () => void;
    children: ReactNode;
}
export declare function CerneIconButton({ label, bordered, size, isDisabled, isPressed, onPressedChange, href, onPress, children, }: CerneIconButtonProps): import("react").JSX.Element;
