/** Progress (progress.md): ProgressBar do Aria (role=progressbar com
 * valores). Atrito: o núcleo usa <progress> nativo; o Aria renderiza
 * div — rótulo e valor em texto preservados, barra vestida em react.css.
 * Sem value = indeterminado honesto, sem percentual inventado. */
export interface CerneProgressProps {
    label: string;
    value?: number;
    maxValue?: number;
    /** Texto do valor; padrão: percentual calculado de value/max. */
    valueText?: string;
}
export declare function CerneProgress({ label, value, maxValue, valueText }: CerneProgressProps): import("react").JSX.Element;
