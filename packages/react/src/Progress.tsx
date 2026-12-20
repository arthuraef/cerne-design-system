import { Label, ProgressBar } from 'react-aria-components';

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
export function CerneProgress({ label, value, maxValue = 100, valueText }: CerneProgressProps) {
  const indeterminate = value === undefined;
  const pct = indeterminate ? undefined : Math.round((value / maxValue) * 100);
  return (
    <ProgressBar className="ds-progress" value={value} maxValue={maxValue} isIndeterminate={indeterminate} aria-label={label}>
      {({ percentage }) => (
        <>
          <div className="ds-progress__head">
            <Label className="ds-progress__label">{label}</Label>
            <span className="ds-progress__value">{valueText ?? (indeterminate ? 'Em andamento' : `${pct}%`)}</span>
          </div>
          <div className="ds-progress__track" aria-hidden="true">
            <div className="ds-progress__fill" style={{ width: indeterminate ? undefined : `${percentage}%` }} />
          </div>
        </>
      )}
    </ProgressBar>
  );
}
