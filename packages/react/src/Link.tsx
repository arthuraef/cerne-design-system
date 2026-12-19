import type { ReactNode } from 'react';
import { Link } from 'react-aria-components';

/**
 * Link do Cerne (contrato: componentes/link.md).
 * Navegação em texto sublinhado. Externo avisa no nome acessível;
 * pendente (WikiLink sem destino) não é link: sem href, sem foco.
 */
export interface CerneLinkProps {
  href?: string;
  isExternal?: boolean;
  /** Sem destino ainda: pontilhado, não clicável, com explicação. */
  isPending?: boolean;
  pendingExplanation?: string;
  children: ReactNode;
}

export function CerneLink({
  href,
  isExternal = false,
  isPending = false,
  pendingExplanation = 'Conceito em catalogação',
  children,
}: CerneLinkProps) {
  if (isPending || !href) {
    return (
      <span className="ds-link ds-link--pending" title={pendingExplanation}>
        {children}
      </span>
    );
  }
  return (
    <Link
      className={`ds-link${isExternal ? ' ds-link--external' : ''}`}
      href={href}
      {...(isExternal
        ? {
            target: '_blank',
            rel: 'noreferrer',
            'aria-label': `${typeof children === 'string' ? children : ''} (abre em nova guia)`.trim(),
          }
        : {})}
    >
      {children}
    </Link>
  );
}
