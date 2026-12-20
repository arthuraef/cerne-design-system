import type { ReactNode } from 'react';
/** Footer (footer.md): tagline/crédito e navegação secundária nomeada. */
export interface CerneFooterLink { label:ReactNode; href:string }
export interface CerneFooterProps { tagline?:ReactNode; links?:CerneFooterLink[]; navLabel?:string; children?:ReactNode }
export function CerneFooter({tagline,links=[],navLabel='Rodapé',children}:CerneFooterProps){
  return <footer className="ds-footer">{tagline?<p>{tagline}</p>:null}
    {links.length?<nav className="ds-footer__nav" aria-label={navLabel}>{links.map((l,i)=><a key={i} href={l.href}>{l.label}</a>)}</nav>:null}
    {children}</footer>;
}
