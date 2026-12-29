import type { ReactNode } from 'react';
import { SwitchButton, SwitchField, Text } from 'react-aria-components';

/**
 * Switch do Cerne (contrato: componentes/switch.md).
 * Liga/desliga com efeito imediato, sem salvar. Se precisa confirmar,
 * o contrato manda Checkbox. Aria expõe role=switch e data-selected.
 * A ajuda fica fora do botão, no slot de descrição do SwitchField:
 * vira aria-describedby, fora do nome acessível (nome é só o rótulo).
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
    <SwitchField
      className="ds-switch"
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      isDisabled={isDisabled}
      onChange={onChange}
    >
      <SwitchButton className="ds-switch__button">
        <span className="ds-switch__track" aria-hidden="true" />
        <span className="ds-switch__label">{children}</span>
      </SwitchButton>
      {help ? (
        <Text slot="description" className="ds-switch__help">
          {help}
        </Text>
      ) : null}
    </SwitchField>
  );
}
