/** Rating (rating.md): RadioGroup do Aria — setas mudam, cada opção
 * nomeada "N estrela(s)". Somente leitura é imagem nomeada, sem foco. */
export interface CerneRatingProps {
    legend: string;
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
    isDisabled?: boolean;
    readOnly?: boolean;
    max?: number;
}
export declare function CerneRating({ legend, value, defaultValue, onChange, isDisabled, readOnly, max }: CerneRatingProps): import("react").JSX.Element;
