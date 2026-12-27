import type { ReactNode } from 'react';
/**
 * Checkbox do Cerne (contrato: componentes/checkbox.md).
 * Escolha binária independente; rótulo inteiro clicável, ajuda opcional.
 * O Aria esconde o input nativo e expõe data-selected/data-indeterminate;
 * a caixa visual é .ds-checkbox__box (adaptada em react.css).
 */
export interface CerneCheckboxProps {
    isSelected?: boolean;
    defaultSelected?: boolean;
    isIndeterminate?: boolean;
    isDisabled?: boolean;
    onChange?: (isSelected: boolean) => void;
    help?: string;
    children: ReactNode;
}
export declare function CerneCheckbox({ isSelected, defaultSelected, isIndeterminate, isDisabled, onChange, help, children, }: CerneCheckboxProps): import("react").JSX.Element;
