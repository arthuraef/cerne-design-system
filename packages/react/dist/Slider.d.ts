/**
 * Slider do Cerne (contrato: componentes/slider.md).
 * Valor com readout em texto e unidade. O Aria renderiza trilho/polegar
 * próprios (não input range); react.css veste com os tokens do núcleo.
 */
export interface CerneSliderProps {
    label: string;
    value?: number;
    defaultValue?: number;
    minValue?: number;
    maxValue?: number;
    step?: number;
    isDisabled?: boolean;
    onChange?: (value: number) => void;
    /** Formata o readout com unidade/consequência. Ex.: (v) => `${v}%`. */
    formatValue?: (value: number) => string;
}
export declare function CerneSlider({ label, value, defaultValue, minValue, maxValue, step, isDisabled, onChange, formatValue, }: CerneSliderProps): import("react").JSX.Element;
