import type { ReactNode } from 'react';
import { Checkbox } from 'react-aria-components';

/**
 * Checkbox do Cerne (contrato: componentes/checkbox.md).
 * Escolha binária independente; rótulo inteiro clicável, ajuda opcional.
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
    <Checkbox
      className="ds-checkbox"
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      isIndeterminate={isIndeterminate}
      isDisabled={isDisabled}
      onChange={onChange}
    >
      <span className="ds-checkbox__box" aria-hidden="true" />
      <span>
        <span className="ds-checkbox__label">{children}</span>
        {help ? (
          <>
            <br />
            <span className="ds-checkbox__help">{help}</span>
          </>
        ) : null}
      </span>
    </Checkbox>
  );
}
