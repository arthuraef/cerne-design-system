import { useState } from 'react';
import { FieldError, Input, Label, Text, TextField } from 'react-aria-components';

/**
 * Input do Cerne (contrato: componentes/input.md).
 * Rótulo visível obrigatório, ajuda e erro em texto associados.
 * Placeholder nunca substitui rótulo. variant muda só onde o rótulo
 * mora (filled = dentro do box, underlined = linha embaixo,
 * label-left = à esquerda); uma variante por formulário.
 * format aplica máscara progressiva (telefone/moeda/documento) —
 * apresentação, não validação: dígito verificador é de quem consome.
 */
export type CerneInputFormat = 'telefone' | 'moeda' | 'documento';

const onlyDigits = (value: string) => value.replace(/\D/g, '');

export function formatTelefone(value: string): string {
  let d = onlyDigits(value);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  const rest = d.slice(2);
  const cut = rest.length > 8 ? 5 : 4;
  return rest.length > cut
    ? `(${d.slice(0, 2)}) ${rest.slice(0, cut)}-${rest.slice(cut)}`
    : `(${d.slice(0, 2)}) ${rest}`;
}

export function formatDocumento(value: string): string {
  const d = onlyDigits(value).slice(0, 14);
  if (d.length <= 11) {
    return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join('.')
      + (d.length > 9 ? `-${d.slice(9)}` : '');
  }
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}`
    + (d.length > 12 ? `-${d.slice(12)}` : '');
}

export function formatMoeda(value: string): string {
  const d = onlyDigits(value).replace(/^0+(?=\d)/, '').slice(0, 15);
  if (d === '') return '';
  const cents = d.padStart(3, '0');
  const reais = cents.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$ ${reais},${cents.slice(-2)}`;
}

const FORMATTERS: Record<CerneInputFormat, (value: string) => string> = {
  telefone: formatTelefone,
  moeda: formatMoeda,
  documento: formatDocumento,
};

/** Valor cru da máscara: dígitos (telefone/documento) ou decimal com ponto (moeda). */
export function rawFormatValue(format: CerneInputFormat, formatted: string): string {
  const d = onlyDigits(formatted);
  if (format !== 'moeda') return d;
  if (d === '') return '';
  const cents = d.replace(/^0+(?=\d)/, '').padStart(3, '0');
  return `${cents.slice(0, -2)}.${cents.slice(-2)}`;
}

export interface CerneInputProps {
  label: string;
  variant?: 'default' | 'filled' | 'underlined' | 'label-left';
  /** Máscara progressiva; onChange recebe o valor formatado. */
  format?: CerneInputFormat;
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
  format,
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
  const apply = format ? FORMATTERS[format] : (v: string) => v;
  const [inner, setInner] = useState(() => apply(defaultValue ?? ''));
  const shown = value !== undefined ? apply(value) : inner;
  return (
    <TextField
      className={`ds-field ds-field--input${variant !== 'default' ? ` ds-field--${variant}` : ''}`}
      type={format === 'telefone' ? 'tel' : type}
      value={shown}
      onChange={(next) => {
        const formatted = apply(next);
        if (value === undefined) setInner(formatted);
        onChange?.(formatted);
      }}
      isDisabled={isDisabled}
      isRequired={isRequired}
      isInvalid={Boolean(error)}
      name={name}
      autoComplete={autoComplete ?? (format === 'telefone' ? 'tel' : undefined)}
    >
      <Label className="ds-field__label">{label}</Label>
      <Input
        className="ds-input"
        placeholder={placeholder}
        inputMode={format ? (format === 'moeda' ? 'decimal' : 'numeric') : undefined}
        data-ds-format={format}
        data-ds-raw-value={format ? rawFormatValue(format, shown) : undefined}
      />
      {help ? (
        <Text slot="description" className="ds-field__help">
          {help}
        </Text>
      ) : null}
      {error ? <FieldError className="ds-field__error">{error}</FieldError> : null}
    </TextField>
  );
}
