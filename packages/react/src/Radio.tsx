import type { ReactNode } from 'react';
import { Label, Radio, RadioGroup, Text } from 'react-aria-components';

/**
 * Radio do Cerne (contrato: componentes/radio.md).
 * Escolha única entre opções visíveis, grupo nomeado, erro no grupo.
 * Atrito: o Aria usa div[role=radiogroup] + Label, não fieldset/legend
 * do núcleo HTML — nome e descrição equivalentes, semântica de grupo
 * preservada; registrado no README.
 */
export interface CerneRadioOption {
  value: string;
  label: ReactNode;
  help?: string;
  isDisabled?: boolean;
}

export interface CerneRadioGroupProps {
  /** A pergunta/decisão que nomeia o grupo. */
  legend: string;
  options: CerneRadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  help?: string;
  error?: string;
  isDisabled?: boolean;
}

export function CerneRadioGroup({
  legend,
  options,
  value,
  defaultValue,
  onChange,
  help,
  error,
  isDisabled = false,
}: CerneRadioGroupProps) {
  return (
    <RadioGroup
      className="ds-radio-group"
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      isDisabled={isDisabled}
      isInvalid={Boolean(error)}
    >
      <Label className="ds-radio-group__legend">{legend}</Label>
      {options.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          className="ds-radio"
          isDisabled={option.isDisabled}
        >
          <span className="ds-radio__circle" aria-hidden="true" />
          <span>
            <span className="ds-radio__label">{option.label}</span>
            {option.help ? (
              <>
                <br />
                <span className="ds-radio__help">{option.help}</span>
              </>
            ) : null}
          </span>
        </Radio>
      ))}
      {help ? (
        <Text slot="description" className="ds-radio-group__help">
          {help}
        </Text>
      ) : null}
      {error ? (
        <Text slot="errorMessage" className="ds-radio-group__error">
          {error}
        </Text>
      ) : null}
    </RadioGroup>
  );
}
