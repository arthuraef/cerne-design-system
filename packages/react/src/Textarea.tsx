import { useId, useState } from 'react';
import { FieldError, Label, Text, TextArea, TextField } from 'react-aria-components';

/**
 * Textarea do Cerne (contrato: componentes/textarea.md).
 * Texto longo, resize vertical da pessoa, contador só com limite real,
 * ligado por aria-describedby e sem aria-live.
 */
export interface CerneTextareaProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  help?: string;
  error?: string;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  isDisabled?: boolean;
  isRequired?: boolean;
  name?: string;
}

export function CerneTextarea({
  label,
  value,
  defaultValue,
  onChange,
  help,
  error,
  placeholder,
  maxLength,
  rows,
  isDisabled = false,
  isRequired = false,
  name,
}: CerneTextareaProps) {
  const counterId = useId();
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = value ?? inner;
  return (
    <TextField
      className="ds-field ds-field--textarea"
      value={value}
      defaultValue={defaultValue}
      onChange={(v) => {
        setInner(v);
        onChange?.(v);
      }}
      isDisabled={isDisabled}
      isRequired={isRequired}
      isInvalid={Boolean(error)}
      name={name}
    >
      <Label className="ds-field__label">{label}</Label>
      <TextArea
        className="ds-textarea"
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        aria-describedby={maxLength ? counterId : undefined}
      />
      {help ? (
        <Text slot="description" className="ds-field__help">
          {help}
        </Text>
      ) : null}
      {maxLength ? (
        <span id={counterId} className="ds-field__counter">
          {current.length} de {maxLength} caracteres
        </span>
      ) : null}
      {error ? <FieldError className="ds-field__error">{error}</FieldError> : null}
    </TextField>
  );
}
