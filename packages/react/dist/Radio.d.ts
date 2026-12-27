import type { ReactNode } from 'react';
/**
 * Radio do Cerne (contrato: componentes/radio.md).
 * Escolha única entre opções visíveis, grupo nomeado, erro no grupo.
 * Atrito: o Aria usa div[role=radiogroup] + Label, não fieldset/legend
 * do núcleo HTML — nome e descrição equivalentes, semântica de grupo
 * preservada; registrado no README.
 */
export interface CerneRadioOption {
    value: string;
    label: ReactNode;
    help?: string;
    isDisabled?: boolean;
}
export interface CerneRadioGroupProps {
    /** A pergunta/decisão que nomeia o grupo. */
    legend: string;
    options: CerneRadioOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    help?: string;
    error?: string;
    isDisabled?: boolean;
}
export declare function CerneRadioGroup({ legend, options, value, defaultValue, onChange, help, error, isDisabled, }: CerneRadioGroupProps): import("react").JSX.Element;
