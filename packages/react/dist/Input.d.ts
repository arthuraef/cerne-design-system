/**
 * Input do Cerne (contrato: componentes/input.md).
 * Rótulo visível obrigatório, ajuda e erro em texto associados.
 * Placeholder nunca substitui rótulo. variant muda só onde o rótulo
 * mora (filled = dentro do box, underlined = linha embaixo,
 * label-left = à esquerda); uma variante por formulário.
 */
export interface CerneInputProps {
    label: string;
    variant?: 'default' | 'filled' | 'underlined' | 'label-left';
    type?: 'text' | 'email' | 'tel' | 'url' | 'search' | 'password';
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    help?: string;
    error?: string;
    placeholder?: string;
    autoComplete?: string;
    isDisabled?: boolean;
    isRequired?: boolean;
    name?: string;
}
export declare function CerneInput({ label, variant, type, value, defaultValue, onChange, help, error, placeholder, autoComplete, isDisabled, isRequired, name, }: CerneInputProps): import("react").JSX.Element;
