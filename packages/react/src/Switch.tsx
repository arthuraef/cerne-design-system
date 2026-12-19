import type { ReactNode } from 'react';
import { Switch } from 'react-aria-components';

/**
 * Switch do Cerne (contrato: componentes/switch.md).
 * Liga/desliga com efeito imediato, sem salvar. Se precisa confirmar,
 * o contrato manda Checkbox. Aria expõe role=switch e data-selected.
 */
export interface CerneSwitchProps {
  isSelected?: boolean;
  defaultSelected?: boolean;
  isDisabled?: boolean;
  onChange?: (isSelected: boolean) => void;
  help?: string;
  children: ReactNode;
}

export function CerneSwitch({
  isSelected,
  defaultSelected,
  isDisabled = false,
  onChange,
  help,
  children,
}: CerneSwitchProps) {
  return (
    <Switch
      className="ds-switch"
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      isDisabled={isDisabled}
      onChange={onChange}
    >
      <span className="ds-switch__track" aria-hidden="true" />
      <span>
        <span className="ds-switch__label">{children}</span>
        {help ? (
          <>
            <br />
            <span className="ds-switch__help">{help}</span>
          </>
        ) : null}
      </span>
    </Switch>
  );
}
