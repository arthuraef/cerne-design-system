import type { ReactNode } from 'react';
import { Link, ToggleButton } from 'react-aria-components';

/**
 * Tag do Cerne (contrato: componentes/tag.md).
 * Categoria/filtro em cápsula. Variantes: estática, link, filtro
 * (aria-pressed) e removível (remover nomeado com a categoria).
 */
export interface CerneTagProps {
  href?: string;
  /** Filtro: estado pressionado controlado. */
  isPressed?: boolean;
  onPressedChange?: (isPressed: boolean) => void;
  /** Removível: ação de remover; nome acessível inclui o rótulo. */
  onRemove?: () => void;
  children: ReactNode;
}

export function CerneTag({ href, isPressed, onPressedChange, onRemove, children }: CerneTagProps) {
  if (onRemove) {
    const name = typeof children === 'string' ? children : 'categoria';
    return (
      <span className="ds-tag">
        {children}
        <button
          type="button"
          className="ds-tag__remove"
          aria-label={`Remover ${name}`}
          onClick={onRemove}
        >
          <span aria-hidden="true">×</span>
        </button>
      </span>
    );
  }
  if (isPressed !== undefined) {
    return (
      <ToggleButton
        className="ds-tag"
        isSelected={isPressed}
        onChange={onPressedChange}
      >
        {children}
      </ToggleButton>
    );
  }
  if (href) {
    return (
      <Link className="ds-tag" href={href}>
        {children}
      </Link>
    );
  }
  return <span className="ds-tag">{children}</span>;
}
