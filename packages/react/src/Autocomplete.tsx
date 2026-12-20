import { Button, ComboBox, Input, Label, ListBox, ListBoxItem, Popover, Text } from 'react-aria-components';

/** Autocomplete (autocomplete.md): ComboBox do Aria — foco no campo,
 * setas/Enter/Esc, aria-expanded/activedescendant da plataforma Aria.
 * Filtro ignora acentos/caixa via defaultFilter customizado abaixo. */
export interface CerneAutocompleteOption { id: string; label: string; isDisabled?: boolean }
export interface CerneAutocompleteProps {
  label: string;
  options: CerneAutocompleteOption[];
  help?: string;
  error?: string;
  placeholder?: string;
  /** Valor livre fora da lista, quando o domínio permite. */
  allowsCustomValue?: boolean;
  isDisabled?: boolean;
  onSelectionChange?: (id: string | null) => void;
  onInputChange?: (value: string) => void;
}
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function CerneAutocomplete({ label, options, help, error, placeholder, allowsCustomValue = false, isDisabled, onSelectionChange, onInputChange }: CerneAutocompleteProps) {
  return (
    <ComboBox
      className="ds-autocomplete"
      allowsCustomValue={allowsCustomValue}
      isDisabled={isDisabled}
      isInvalid={Boolean(error)}
      onSelectionChange={(key) => onSelectionChange?.(key == null ? null : String(key))}
      onInputChange={onInputChange}
      defaultFilter={(textValue, inputValue) => norm(textValue).includes(norm(inputValue))}
    >
      <Label className="ds-autocomplete__label">{label}</Label>
      <div className="ds-autocomplete__control">
        <Input className="ds-autocomplete__input" placeholder={placeholder} />
        <Button className="ds-autocomplete__toggle" aria-label={`Mostrar sugestões de ${label}`}>▾</Button>
      </div>
      {help ? <Text slot="description" className="ds-autocomplete__help">{help}</Text> : null}
      {error ? <Text slot="errorMessage" className="ds-autocomplete__error">{error}</Text> : null}
      <Popover className="ds-autocomplete__popover">
        <ListBox className="ds-autocomplete__listbox" renderEmptyState={() => <div className="ds-autocomplete__empty">Nenhuma sugestão. Tente outro termo.</div>}>
          {options.map((o) => (
            <ListBoxItem key={o.id} id={o.id} textValue={o.label} isDisabled={o.isDisabled} className="ds-autocomplete__option">
              {o.label}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </ComboBox>
  );
}
