/**
 * Textarea do Cerne (contrato: componentes/textarea.md).
 * Texto longo, resize vertical da pessoa, contador só com limite real,
 * ligado por aria-describedby e sem aria-live.
 */
export interface CerneTextareaProps {
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    help?: string;
    error?: string;
    placeholder?: string;
    maxLength?: number;
    rows?: number;
    isDisabled?: boolean;
    isRequired?: boolean;
    name?: string;
}
export declare function CerneTextarea({ label, value, defaultValue, onChange, help, error, placeholder, maxLength, rows, isDisabled, isRequired, name, }: CerneTextareaProps): import("react").JSX.Element;
