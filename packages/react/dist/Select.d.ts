/**
 * Select do Cerne (contrato: componentes/select.md).
 * O pagina manda o select NATIVO da plataforma e proíbe recriar dropdown
 * customizado sem necessidade comprovada — por isso não usa o Select do
 * Aria. Rótulo visível, ajuda e erro em texto associados.
 */
export interface CerneSelectOption {
    value: string;
    label: string;
    isDisabled?: boolean;
}
export interface CerneSelectProps {
    label: string;
    options: CerneSelectOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    help?: string;
    error?: string;
    /** Opção vazia inicial, só quando não há padrão honesto. */
    placeholder?: string;
    isDisabled?: boolean;
    isRequired?: boolean;
    name?: string;
}
export declare function CerneSelect({ label, options, value, defaultValue, onChange, help, error, placeholder, isDisabled, isRequired, name, }: CerneSelectProps): import("react").JSX.Element;
