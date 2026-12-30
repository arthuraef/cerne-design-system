import type { ReactNode } from 'react';
import { Label, RadioButton, RadioField, RadioGroup, Text } from 'react-aria-components';

/**
 * Radio do Cerne (contrato: componentes/radio.md).
 * Escolha única entre opções visíveis, grupo nomeado, erro no grupo.
 * A ajuda de cada opção fica fora do botão, no slot de descrição do
 * RadioField: vira aria-describedby da opção, fora do nome acessível
 * (nome é só o rótulo) — mesmo contrato do Switch/Checkbox (30/12/2026).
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
        <RadioField
          key={option.value}
          value={option.value}
          className="ds-radio"
          isDisabled={option.isDisabled}
        >
          <RadioButton className="ds-radio__button">
            <span className="ds-radio__circle" aria-hidden="true" />
            <span className="ds-radio__label">{option.label}</span>
          </RadioButton>
          {option.help ? (
            <Text slot="description" className="ds-radio__help">
              {option.help}
            </Text>
          ) : null}
        </RadioField>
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
