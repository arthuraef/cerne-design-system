import type { ReactNode } from 'react';
/** Header (header.md): marca ao início, nav principal, atual anunciado. */
export interface CerneHeaderLink { label:ReactNode; href:string; current?:boolean }
export interface CerneHeaderProps { brand:ReactNode; brandHref?:string; links?:CerneHeaderLink[]; actions?:ReactNode; navLabel?:string }
export function CerneHeader({brand,brandHref='/',links=[],actions,navLabel='Principal'}:CerneHeaderProps){
  return <header className="ds-header">
    <a className="ds-header__brand" href={brandHref}>{brand}</a>
    <nav className="ds-header__nav" aria-label={navLabel}>
      {links.map((l,i)=><a key={i} className="ds-header__link" href={l.href} aria-current={l.current?'page':undefined}>{l.label}</a>)}
      {actions}
    </nav></header>;
}
