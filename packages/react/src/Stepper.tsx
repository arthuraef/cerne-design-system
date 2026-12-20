/** Stepper (stepper.md): sem primitiva Aria equivalente — lista ordenada
 * do núcleo. Informa; navegar é Button/link separado. */
export interface CerneStep { label: string; description?: string }
export interface CerneStepperProps {
  steps: CerneStep[];
  /** Índice (0-based) da etapa atual. */
  current: number;
  orientation?: 'horizontal' | 'vertical';
  ariaLabel?: string;
}
export function CerneStepper({ steps, current, orientation = 'horizontal', ariaLabel = 'Etapas' }: CerneStepperProps) {
  return (
    <ol className={`ds-stepper${orientation === 'vertical' ? ' ds-stepper--vertical' : ''}`} aria-label={ariaLabel}>
      {steps.map((step, i) => {
        const state = i < current ? 'completed' : i === current ? 'current' : 'future';
        return (
          <li key={step.label} className={`ds-stepper__step${state !== 'future' ? ` ds-stepper__step--${state}` : ''}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="ds-stepper__marker" aria-hidden="true">{state === 'completed' ? '✓' : i + 1}</span>
            <span className="ds-stepper__body">
              <span className="ds-stepper__label">{step.label}{state === 'completed' ? <span className="ds-visually-hidden"> (concluída)</span> : null}</span>
              {step.description ? <span className="ds-stepper__description">{step.description}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
