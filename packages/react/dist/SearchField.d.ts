import type { ReactNode } from 'react';
/**
 * SearchField do Cerne (contrato: componentes/search-field.md).
 * Busca com ícone decorativo, limpar que devolve o foco ao campo
 * (comportamento do Aria) e dica de atalho opcional.
 * A variante gatilho (abre CommandPalette) é um Button no consumidor.
 */
export interface CerneSearchFieldProps {
    /** Nomeia o escopo: "Buscar artigos". */
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSubmit?: (value: string) => void;
    placeholder?: string;
    /** Dica de atalho, ex.: <kbd className="ds-kbd">⌘K</kbd>. */
    hint?: ReactNode;
    isDisabled?: boolean;
}
export declare function CerneSearchField({ label, value, defaultValue, onChange, onSubmit, placeholder, hint, isDisabled, }: CerneSearchFieldProps): import("react").JSX.Element;
