/** Autocomplete (autocomplete.md): ComboBox do Aria — foco no campo,
 * setas/Enter/Esc, aria-expanded/activedescendant da plataforma Aria.
 * Filtro ignora acentos/caixa via defaultFilter customizado abaixo. */
export interface CerneAutocompleteOption {
    id: string;
    label: string;
    isDisabled?: boolean;
}
export interface CerneAutocompleteProps {
    label: string;
    options: CerneAutocompleteOption[];
    help?: string;
    error?: string;
    placeholder?: string;
    /** Valor livre fora da lista, quando o domínio permite. */
    allowsCustomValue?: boolean;
    isDisabled?: boolean;
    onSelectionChange?: (id: string | null) => void;
    onInputChange?: (value: string) => void;
}
export declare function CerneAutocomplete({ label, options, help, error, placeholder, allowsCustomValue, isDisabled, onSelectionChange, onInputChange }: CerneAutocompleteProps): import("react").JSX.Element;
