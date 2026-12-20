import type { ReactNode } from 'react';
/** SkipLink (skip-link.md): primeiro focável, destino é o main. */
export interface CerneSkipLinkProps { href?:string; children?:ReactNode }
export function CerneSkipLink({href='#conteudo',children='Pular para o conteúdo'}:CerneSkipLinkProps){
  return <a className="ds-skip-link" href={href}>{children}</a>;
}
