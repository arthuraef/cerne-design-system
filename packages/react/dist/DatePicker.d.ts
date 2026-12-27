import type { DateValue } from 'react-aria-components';
/** DatePicker (date-picker.md): DatePicker+Calendar do Aria em pt-BR —
 * segmentos dd/mm/aaaa digitáveis, setas/Home/End/PageUp/PageDown e Esc
 * com retorno de foco são do Aria. Valor é DateValue (@internationalized/date). */
export interface CerneDatePickerProps {
    label: string;
    help?: string;
    error?: string;
    value?: DateValue | null;
    defaultValue?: DateValue | null;
    minValue?: DateValue;
    maxValue?: DateValue;
    isDisabled?: boolean;
    onChange?: (value: DateValue | null) => void;
}
export declare function CerneDatePicker({ label, help, error, value, defaultValue, minValue, maxValue, isDisabled, onChange }: CerneDatePickerProps): import("react").JSX.Element;
