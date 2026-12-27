import type { ReactNode } from 'react';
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
export declare function CerneLink({ href, isExternal, isPending, pendingExplanation, children, }: CerneLinkProps): import("react").JSX.Element;
