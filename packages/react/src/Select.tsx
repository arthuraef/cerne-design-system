import { Button, Label, ListBox, ListBoxItem, Popover, Select, SelectValue, Text } from 'react-aria-components';

/**
 * Select do Cerne (contrato: componentes/select.md).
 * Painel de opções próprio (01/01/2027, ordem do mantenedor): nada de menu
 * do sistema. Comportamento do Select do React Aria — setas, busca por
 * letra, Enter/Esc, clique fora, foco devolvido ao gatilho — com as
 * classes ds-select__* e os tokens do núcleo. Rótulo visível, ajuda e
 * erro em texto associados; no compacto o painel vira folha na base.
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
  const allOptions: CerneSelectOption[] = placeholder
    ? [{ value: '', label: placeholder }, ...options]
    : options;
  return (
    <Select
      className="ds-field ds-field--select"
      selectedKey={value}
      defaultSelectedKey={defaultValue}
      onSelectionChange={(key) => onChange?.(key == null ? '' : String(key))}
      isDisabled={isDisabled}
      isRequired={isRequired}
      isInvalid={Boolean(error)}
      name={name}
      placeholder={placeholder}
    >
      <Label className="ds-field__label">{label}</Label>
      <Button className="ds-select ds-select__button">
        <SelectValue className="ds-select__value">
          {({ selectedText, isPlaceholder }) => (
            <span className={isPlaceholder ? 'ds-select__value--placeholder' : undefined}>
              {selectedText ?? placeholder}
            </span>
          )}
        </SelectValue>
        <span className="ds-select__chevron" aria-hidden="true">
          <svg className="ds-icon ds-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </Button>
      {help ? <Text slot="description" className="ds-field__help">{help}</Text> : null}
      {error ? <Text slot="errorMessage" className="ds-field__error">{error}</Text> : null}
      <Popover className="ds-select__popover">
        <span className="ds-select__title" aria-hidden="true">{label}</span>
        <ListBox className="ds-select__listbox">
          {allOptions.map((option) => (
            <ListBoxItem
              key={option.value || '__placeholder'}
              id={option.value}
              textValue={option.label}
              isDisabled={option.isDisabled}
              className="ds-select__option"
            >
              {({ isSelected }) => (
                <>
                  <span className="ds-select__check" aria-hidden="true">
                    {isSelected ? (
                      <svg className="ds-icon ds-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                    ) : null}
                  </span>
                  <span>{option.label}</span>
                </>
              )}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </Select>
  );
}
