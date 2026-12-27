import type { ReactNode } from 'react';
/**
 * Button do Cerne (contrato: componentes/button.md).
 * Executa ação — navegação usa CerneLink. Loading: aria-busy, spinner
 * decorativo, largura estável e ativação bloqueada sem disabled (foco fica).
 */
export interface CerneButtonProps {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    isDisabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    onPress?: () => void;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    children: ReactNode;
}
export declare function CerneButton({ variant, size, isLoading, isDisabled, type, onPress, leadingIcon, trailingIcon, children, }: CerneButtonProps): import("react").JSX.Element;
