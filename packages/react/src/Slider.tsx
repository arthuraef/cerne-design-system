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
}: CerneSliderProps) {
  return (
    <Slider
      className="ds-slider"
      value={value}
      defaultValue={defaultValue}
      minValue={minValue}
      maxValue={maxValue}
      step={step}
      isDisabled={isDisabled}
      onChange={(v) => onChange?.(Array.isArray(v) ? v[0] : v)}
    >
      <Label className="ds-slider__label">{label}</Label>
      <SliderOutput className="ds-slider__readout">
        {({ state }) =>
          formatValue ? formatValue(state.values[0]) : String(state.values[0])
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
    </Slider>
  );
}
