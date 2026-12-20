import { Label, Radio, RadioGroup } from 'react-aria-components';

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
export function CerneRating({ legend, value, defaultValue, onChange, isDisabled, readOnly = false, max = 5 }: CerneRatingProps) {
  const current = value ?? defaultValue ?? 0;
  if (readOnly) {
    return (
      <div className="ds-rating ds-rating--readonly">
        <span className="ds-rating__legend">{legend}</span>
        <span role="img" aria-label={`${current} de ${max} estrelas`} className="ds-rating__stars">
          {Array.from({ length: max }, (_, i) => (
            <span key={i} aria-hidden="true" className={`ds-rating__star${i < current ? ' ds-rating__star--filled' : ''}`}>★</span>
          ))}
        </span>
        <span className="ds-rating__value">{current} de {max}</span>
      </div>
    );
  }
  return (
    <RadioGroup
      className="ds-rating"
      value={value !== undefined ? String(value) : undefined}
      defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
      onChange={(v) => onChange?.(Number(v))}
      isDisabled={isDisabled}
    >
      <Label className="ds-rating__legend">{legend}</Label>
      <span className="ds-rating__stars">
        {Array.from({ length: max }, (_, i) => max - i).map((n) => (
          <Radio key={n} value={String(n)} className="ds-rating__radio" aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}>
            <span aria-hidden="true" className="ds-rating__star">★</span>
          </Radio>
        ))}
      </span>
      {current > 0 ? <span className="ds-rating__value">{current} de {max}</span> : null}
    </RadioGroup>
  );
}
