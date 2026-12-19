import type { ReactNode } from 'react';
import { Button, Link, ToggleButton } from 'react-aria-components';

/**
 * IconButton do Cerne (contrato: componentes/icon-button.md).
 * Nome acessível obrigatório nomeando a ação. Variantes: fantasma, com
 * borda, toggle (aria-pressed) e link (href navega).
 */
export interface CerneIconButtonProps {
  /** Nome da ação: "Fechar", "Alternar tema". Obrigatório. */
  label: string;
  bordered?: boolean;
  size?: 'sm' | 'md';
  isDisabled?: boolean;
  /** Toggle: estado pressionado controlado. */
  isPressed?: boolean;
  onPressedChange?: (isPressed: boolean) => void;
  /** Com href vira link com a mesma forma. */
  href?: string;
  onPress?: () => void;
  children: ReactNode;
}

export function CerneIconButton({
  label,
  bordered = false,
  size = 'md',
  isDisabled = false,
  isPressed,
  onPressedChange,
  href,
  onPress,
  children,
}: CerneIconButtonProps) {
  const className = `ds-icon-button${bordered ? ' ds-icon-button--bordered' : ''}${size === 'sm' ? ' ds-icon-button--sm' : ''}`;
  const icon = <span aria-hidden="true">{children}</span>;
  if (href) {
    return (
      <Link className={className} href={href} aria-label={label} isDisabled={isDisabled}>
        {icon}
      </Link>
    );
  }
  if (isPressed !== undefined) {
    return (
      <ToggleButton
        className={className}
        aria-label={label}
        isDisabled={isDisabled}
        isSelected={isPressed}
        onChange={onPressedChange}
        onPress={onPress}
      >
        {icon}
      </ToggleButton>
    );
  }
  return (
    <Button
      className={className}
      aria-label={label}
      isDisabled={isDisabled}
      onPress={onPress}
    >
      {icon}
    </Button>
  );
}
