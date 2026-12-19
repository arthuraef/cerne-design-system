import type { ReactNode } from 'react';
import { Button } from 'react-aria-components';

/**
 * Button do Cerne (contrato: componentes/button.md).
 * Executa ação — navegação usa CerneLink. Loading: aria-busy, spinner
 * decorativo, largura estável e ativação bloqueada sem disabled (foco fica).
 */
export interface CerneButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isDisabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onPress?: () => void;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
}

export function CerneButton({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  type = 'button',
  onPress,
  leadingIcon,
  trailingIcon,
  children,
}: CerneButtonProps) {
  return (
    <Button
      type={type}
      className={`ds-button ds-button--${variant}${size !== 'md' ? ` ds-button--${size}` : ''}`}
      isDisabled={isDisabled}
      /* isPending é o loading do Aria: mantém foco, bloqueia ativação e
         expõe data-pending. aria-busy do contrato não passa pelo Aria. */
      isPending={isLoading}
      onPress={() => {
        if (!isLoading) onPress?.();
      }}
    >
      {isLoading ? <span className="ds-button__spinner" aria-hidden="true" /> : null}
      {leadingIcon ? <span aria-hidden="true">{leadingIcon}</span> : null}
      {children}
      {trailingIcon ? <span aria-hidden="true">{trailingIcon}</span> : null}
    </Button>
  );
}
