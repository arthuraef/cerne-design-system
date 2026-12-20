import { useState, type ReactNode } from 'react';
/** Accordion (accordion.md): details/summary nativos do contrato — estado
 * expandido anunciado pela plataforma, sem primitiva Aria. */
export interface CerneAccordionItem { id:string; title:ReactNode; content:ReactNode; defaultOpen?:boolean }
export interface CerneAccordionProps { items:CerneAccordionItem[]; single?:boolean; headingLevel?:2|3|4 }
export function CerneAccordion({items,single=false,headingLevel=3}:CerneAccordionProps){
  const [open,setOpen]=useState<Set<string>>(()=>new Set(items.filter(i=>i.defaultOpen).map(i=>i.id)));
  const H=(`h${headingLevel}`) as 'h2'|'h3'|'h4';
  return <div className="ds-accordion">{items.map(item=>(
    <details key={item.id} className="ds-accordion__item" open={open.has(item.id)}
      onToggle={(e)=>{const isOpen=(e.currentTarget as HTMLDetailsElement).open; setOpen(prev=>{const next=single?new Set<string>():new Set(prev); if(isOpen)next.add(item.id); else next.delete(item.id); return next;});}}>
      <summary className="ds-accordion__summary"><H style={{margin:0,font:'inherit'}}>{item.title}</H><span className="ds-accordion__icon" aria-hidden="true">⌄</span></summary>
      <div className="ds-accordion__panel">{item.content}</div>
    </details>))}</div>;
}
