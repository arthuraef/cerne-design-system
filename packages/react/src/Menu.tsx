import {
  Button,
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
} from 'react-aria-components';
import type { Key, Selection } from 'react-aria-components';

/**
 * Menu do Cerne (contrato: apps/docs/src/content/componentes/menu.md).
 *
 * Comportamento: React Aria — setas percorrem, Home/End, typeahead, Esc
 * fecha e devolve o foco, clique fora fecha, aria-haspopup/aria-expanded e
 * aria-checked no item selecionado (variante escolha/idioma).
 * Visual: classes ds-menu__* e tokens do núcleo CSS/HTML.
 */
export interface CerneMenuItem {
  id: string;
  label: string;
  /** Texto secundário opcional, ex.: código do idioma. */
  description?: string;
  isDisabled?: boolean;
}

export interface CerneMenuProps {
  /** Nome do botão pelo contexto: "Idioma", "Opções". */
  label: string;
  items: CerneMenuItem[];
  /** Sem seleção = variante ações. Com selectedId = escolha/idioma. */
  selectedId?: string;
  /**
   * Adaptativo por contexto: no compacto (<640px) a seleção abre como
   * folha ancorada na base da tela; nas demais faixas, menu ancorado.
   * Teclado, Esc e aria-checked não mudam.
   */
  adaptive?: boolean;
  onAction?: (id: string) => void;
  onSelectionChange?: (id: string) => void;
}

export function CerneMenu({
  label,
  items,
  selectedId,
  adaptive = false,
  onAction,
  onSelectionChange,
}: CerneMenuProps) {
  const isChoice = selectedId !== undefined;
  return (
    <MenuTrigger>
      <Button className="ds-button ds-button--secondary" aria-label={label}>
        {label}
      </Button>
      <Popover className={`ds-menu__popover${adaptive ? ' ds-menu__popover--adaptive' : ''}`}>
        {adaptive ? (
          <span className="ds-menu__title" aria-hidden="true">{label}</span>
        ) : null}
        <Menu
          className={`ds-menu__list ds-menu__list--popover${adaptive ? ' ds-menu__list--adaptive' : ''}`}
          aria-label={label}
          selectionMode={isChoice ? 'single' : 'none'}
          selectedKeys={isChoice ? [selectedId] : undefined}
          onSelectionChange={
            isChoice
              ? (keys: Selection) => {
                  const [first] = keys === 'all' ? [] : [...keys];
                  if (first !== undefined) onSelectionChange?.(String(first));
                }
              : undefined
          }
          onAction={(key: Key) => onAction?.(String(key))}
        >
          {items.map((item) => (
            <MenuItem
              key={item.id}
              id={item.id}
              isDisabled={item.isDisabled}
              className="ds-menu__item"
              textValue={item.label}
            >
              <span>
                {item.description ? <strong>{item.description} </strong> : null}
                {item.label}
              </span>
              <span className="ds-menu__check" aria-hidden="true">
                ✓
              </span>
            </MenuItem>
          ))}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
