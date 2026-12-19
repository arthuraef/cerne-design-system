import { useId } from 'react';

/**
 * Select do Cerne (contrato: componentes/select.md).
 * O verbete manda o select NATIVO da plataforma e proíbe recriar dropdown
 * customizado sem necessidade comprovada — por isso não usa o Select do
 * Aria. Rótulo visível, ajuda e erro em texto associados.
 */
export interface CerneSelectOption {
  value: string;
  label: string;
  isDisabled?: boolean;
}

export interface CerneSelectProps {
  label: string;
  options: CerneSelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  help?: string;
  error?: string;
  /** Opção vazia inicial, só quando não há padrão honesto. */
  placeholder?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  name?: string;
}

export function CerneSelect({
  label,
  options,
  value,
  defaultValue,
  onChange,
  help,
  error,
  placeholder,
  isDisabled = false,
  isRequired = false,
  name,
}: CerneSelectProps) {
  const id = useId();
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div className="ds-field ds-field--select">
      <label className="ds-field__label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="ds-select"
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={isDisabled}
        required={isRequired}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.isDisabled}>
            {option.label}
          </option>
        ))}
      </select>
      {help ? (
        <span id={helpId} className="ds-field__help">
          {help}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className="ds-field__error">
          {error}
        </span>
      ) : null}
    </div>
  );
}
