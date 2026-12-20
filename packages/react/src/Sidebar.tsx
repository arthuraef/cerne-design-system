import type { ReactNode } from 'react';
/** Sidebar (sidebar.md): seções nomeadas, atual anunciado, vazio explicado. */
export interface CerneSidebarItem { label:ReactNode; href:string; current?:boolean }
export interface CerneSidebarSection { title:ReactNode; items:CerneSidebarItem[]; emptyText?:ReactNode }
export interface CerneSidebarProps { sections:CerneSidebarSection[]; ariaLabel?:string; searchTrigger?:ReactNode; headingLevel?:2|3|4 }
export function CerneSidebar({sections,ariaLabel='Navegação lateral',searchTrigger,headingLevel=3}:CerneSidebarProps){
  const H=(`h${headingLevel}`) as 'h2'|'h3'|'h4';
  return <nav className="ds-sidebar" aria-label={ariaLabel}>{searchTrigger}
    {sections.map((s,i)=><div key={i}><H className="ds-sidebar__section-title">{s.title}</H>
      {s.items.length?s.items.map((item,j)=><a key={j} className="ds-sidebar__item" href={item.href} aria-current={item.current?'page':undefined}>{item.label}</a>)
        :<p className="ds-sidebar__empty">{s.emptyText??'Em curadoria…'}</p>}
    </div>)}</nav>;
}
