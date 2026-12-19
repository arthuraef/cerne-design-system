import { FieldError, Input, Label, Text, TextField } from 'react-aria-components';

/**
 * Input do Cerne (contrato: componentes/input.md).
 * Rótulo visível obrigatório, ajuda e erro em texto associados.
 * Placeholder nunca substitui rótulo.
 */
export interface CerneInputProps {
  label: string;
  type?: 'text' | 'email' | 'tel' | 'url' | 'search' | 'password';
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  help?: string;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  name?: string;
}

export function CerneInput({
  label,
  type = 'text',
  value,
  defaultValue,
  onChange,
  help,
  error,
  placeholder,
  autoComplete,
  isDisabled = false,
  isRequired = false,
  name,
}: CerneInputProps) {
  return (
    <TextField
      className="ds-field ds-field--input"
      type={type}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      isDisabled={isDisabled}
      isRequired={isRequired}
      isInvalid={Boolean(error)}
      name={name}
      autoComplete={autoComplete}
    >
      <Label className="ds-field__label">{label}</Label>
      <Input className="ds-input" placeholder={placeholder} />
      {help ? (
        <Text slot="description" className="ds-field__help">
          {help}
        </Text>
      ) : null}
      {error ? <FieldError className="ds-field__error">{error}</FieldError> : null}
    </TextField>
  );
}
