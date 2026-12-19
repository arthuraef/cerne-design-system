import type { ReactNode } from 'react';
import { Button, Input, Label, SearchField } from 'react-aria-components';

/**
 * SearchField do Cerne (contrato: componentes/search-field.md).
 * Busca com ícone decorativo, limpar que devolve o foco ao campo
 * (comportamento do Aria) e dica de atalho opcional.
 * A variante gatilho (abre CommandPalette) é um Button no consumidor.
 */
export interface CerneSearchFieldProps {
  /** Nomeia o escopo: "Buscar verbetes". */
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  /** Dica de atalho, ex.: <kbd className="ds-kbd">⌘K</kbd>. */
  hint?: ReactNode;
  isDisabled?: boolean;
}

export function CerneSearchField({
  label,
  value,
  defaultValue,
  onChange,
  onSubmit,
  placeholder,
  hint,
  isDisabled = false,
}: CerneSearchFieldProps) {
  return (
    <SearchField
      className="ds-search-field"
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onSubmit={onSubmit}
      isDisabled={isDisabled}
    >
      <Label className="ds-search-field__label">{label}</Label>
      <div className="ds-search-field__control">
        <span className="ds-search-field__icon" aria-hidden="true">
          ⌕
        </span>
        <Input className="ds-search-field__input" placeholder={placeholder} />
        <Button className="ds-search-field__clear" aria-label="Limpar busca">
          <span aria-hidden="true">×</span>
        </Button>
        {hint ? <span className="ds-search-field__hint">{hint}</span> : null}
      </div>
    </SearchField>
  );
}
