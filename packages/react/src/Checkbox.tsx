import type { ReactNode } from 'react';
import { CheckboxButton, CheckboxField, Text } from 'react-aria-components';

/**
 * Checkbox do Cerne (contrato: componentes/checkbox.md).
 * Escolha binária independente; rótulo inteiro clicável, ajuda opcional.
 * A ajuda fica fora do botão, no slot de descrição do CheckboxField:
 * vira aria-describedby, fora do nome acessível (nome é só o rótulo) —
 * mesmo contrato do Switch (30/12/2026).
 * O Aria esconde o input nativo e expõe data-selected/data-indeterminate;
 * a caixa visual é .ds-checkbox__box (adaptada em react.css).
 */
export interface CerneCheckboxProps {
  isSelected?: boolean;
  defaultSelected?: boolean;
  isIndeterminate?: boolean;
  isDisabled?: boolean;
  onChange?: (isSelected: boolean) => void;
  help?: string;
  children: ReactNode;
}

export function CerneCheckbox({
  isSelected,
  defaultSelected,
  isIndeterminate = false,
  isDisabled = false,
  onChange,
  help,
  children,
}: CerneCheckboxProps) {
  return (
    <CheckboxField
      className="ds-checkbox"
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      isIndeterminate={isIndeterminate}
      isDisabled={isDisabled}
      onChange={onChange}
    >
      <CheckboxButton className="ds-checkbox__button">
        <span className="ds-checkbox__box" aria-hidden="true" />
        <span className="ds-checkbox__label">{children}</span>
      </CheckboxButton>
      {help ? (
        <Text slot="description" className="ds-checkbox__help">
          {help}
        </Text>
      ) : null}
    </CheckboxField>
  );
}
