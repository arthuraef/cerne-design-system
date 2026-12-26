/**
 * Input do Cerne (contrato: componentes/input.md).
 * Rótulo visível obrigatório, ajuda e erro em texto associados.
 * Placeholder nunca substitui rótulo. variant muda só onde o rótulo
 * mora (filled = dentro do box, underlined = linha embaixo,
 * label-left = à esquerda); uma variante por formulário.
 * format aplica máscara progressiva (telefone/moeda/documento) —
 * apresentação, não validação: dígito verificador é de quem consome.
 */
export type CerneInputFormat = 'telefone' | 'moeda' | 'documento';
export declare function formatTelefone(value: string): string;
export declare function formatDocumento(value: string): string;
export declare function formatMoeda(value: string): string;
/** Valor cru da máscara: dígitos (telefone/documento) ou decimal com ponto (moeda). */
export declare function rawFormatValue(format: CerneInputFormat, formatted: string): string;
export interface CerneInputProps {
    label: string;
    variant?: 'default' | 'filled' | 'underlined' | 'label-left';
    /** Máscara progressiva; onChange recebe o valor formatado. */
    format?: CerneInputFormat;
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
export declare function CerneInput({ label, variant, format, type, value, defaultValue, onChange, help, error, placeholder, autoComplete, isDisabled, isRequired, name, }: CerneInputProps): import("react").JSX.Element;
