import type { ReactNode } from 'react';
/**
 * Switch do Cerne (contrato: componentes/switch.md).
 * Liga/desliga com efeito imediato, sem salvar. Se precisa confirmar,
 * o contrato manda Checkbox. Aria expõe role=switch e data-selected.
 */
export interface CerneSwitchProps {
    isSelected?: boolean;
    defaultSelected?: boolean;
    isDisabled?: boolean;
    onChange?: (isSelected: boolean) => void;
    help?: string;
    children: ReactNode;
}
export declare function CerneSwitch({ isSelected, defaultSelected, isDisabled, onChange, help, children, }: CerneSwitchProps): import("react").JSX.Element;
