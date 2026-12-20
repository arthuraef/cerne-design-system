import type { ReactNode } from 'react';
/** Breadcrumb (breadcrumb.md): ancestrais linkáveis, atual sem link. */
export interface CerneBreadcrumbItem { label:ReactNode; href?:string }
export interface CerneBreadcrumbProps { items:CerneBreadcrumbItem[]; ariaLabel?:string }
export function CerneBreadcrumb({items,ariaLabel='Trilha de navegação'}:CerneBreadcrumbProps){
  return <nav aria-label={ariaLabel}><ol className="ds-breadcrumb__list">{items.map((item,i)=>{
    const current=i===items.length-1;
    return <li key={i} className="ds-breadcrumb__item">{i>0?<span className="ds-breadcrumb__separator" aria-hidden="true">›</span>:null}
      {current||!item.href?<span className="ds-breadcrumb__current" aria-current={current?'page':undefined}>{item.label}</span>:<a className="ds-breadcrumb__link" href={item.href}>{item.label}</a>}</li>;
  })}</ol></nav>;
}
