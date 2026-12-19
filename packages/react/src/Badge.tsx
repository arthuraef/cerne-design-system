import type { ReactNode } from 'react';

/**
 * Badge do Cerne (contrato: componentes/badge.md).
 * Status em palavras, nunca clicável, nunca só cor. Sem Aria: é texto.
 */
export interface CerneBadgeProps {
  variant?: 'neutral' | 'info' | 'success' | 'warning' | 'error';
  withDot?: boolean;
  children: ReactNode;
}

export function CerneBadge({ variant = 'neutral', withDot = false, children }: CerneBadgeProps) {
  return (
    <span className={`ds-badge ds-badge--${variant}`}>
      {withDot ? <span className="ds-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
