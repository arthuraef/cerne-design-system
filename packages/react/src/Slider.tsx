import {
  Label,
  Slider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
} from 'react-aria-components';

/**
 * Slider do Cerne (contrato: componentes/slider.md).
 * Valor com readout em texto e unidade. O Aria renderiza trilho/polegar
 * próprios (não input range); react.css veste com os tokens do núcleo.
 * Mínimo e máximo sempre visíveis sob o trilho (contrato: não esconder).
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
  /**
   * Formata o readout visível com unidade/consequência. Ex.: (v) => `${v}%`.
   * Só muda a tela: quem anuncia a unidade ao leitor é `formatOptions`.
   */
  formatValue?: (value: number) => string;
  /**
   * Formato do valor anunciado (aria-valuetext) e do readout padrão.
   * Sem ele, a tela mostra "50%" e o leitor anuncia só "50".
   * Ex. percentual: { style: 'unit', unit: 'percent' } anuncia "50%".
   * Ex. moeda: { style: 'currency', currency: 'BRL' }.
   */
  formatOptions?: Intl.NumberFormatOptions;
}

export function CerneSlider({
  label,
  value,
  defaultValue,
  minValue = 0,
  maxValue = 100,
  step,
  isDisabled = false,
  onChange,
  formatValue,
  formatOptions,
}: CerneSliderProps) {
  const formatBound = (bound: number) =>
    formatValue
      ? formatValue(bound)
      : new Intl.NumberFormat('pt-BR', formatOptions).format(bound);
  return (
    <Slider
      className="ds-slider"
      value={value}
      defaultValue={defaultValue}
      minValue={minValue}
      maxValue={maxValue}
      step={step}
      isDisabled={isDisabled}
      formatOptions={formatOptions}
      onChange={(v) => onChange?.(Array.isArray(v) ? v[0] : v)}
    >
      <Label className="ds-slider__label">{label}</Label>
      <SliderOutput className="ds-slider__readout">
        {({ state }) =>
          formatValue
            ? formatValue(state.values[0])
            : state.getThumbValueLabel(0)
        }
      </SliderOutput>
      <SliderTrack className="ds-slider__track">
        {({ state }) => (
          <>
            <div className="ds-slider__rail" />
            <div
              className="ds-slider__fill"
              style={{ width: `${state.getThumbPercent(0) * 100}%` }}
            />
            <SliderThumb className="ds-slider__thumb" />
          </>
        )}
      </SliderTrack>
      {/* Limites visíveis; aria-hidden porque o slider já anuncia
          mínimo/máximo ao leitor (aria-valuemin/max). */}
      <div className="ds-slider__bounds" aria-hidden="true">
        <span className="ds-slider__min">{formatBound(minValue)}</span>
        <span className="ds-slider__max">{formatBound(maxValue)}</span>
      </div>
    </Slider>
  );
}
