import { FieldError, Input, Label, Text, TextField } from 'react-aria-components';

/**
 * Input do Cerne (contrato: componentes/input.md).
 * Rótulo visível obrigatório, ajuda e erro em texto associados.
 * Placeholder nunca substitui rótulo. variant muda só onde o rótulo
 * mora (filled = dentro do box, underlined = linha embaixo,
 * label-left = à esquerda); uma variante por formulário.
 */
export interface CerneInputProps {
  label: string;
  variant?: 'default' | 'filled' | 'underlined' | 'label-left';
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
  variant = 'default',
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
      className={`ds-field ds-field--input${variant !== 'default' ? ` ds-field--${variant}` : ''}`}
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
