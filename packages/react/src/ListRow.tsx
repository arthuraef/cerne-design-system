import type { ReactNode } from 'react';
/** ListRow (list-row.md): linha editorial; vazia não é link. */
export interface CerneListRowProps { title:ReactNode; description?:ReactNode; number?:ReactNode; meta?:ReactNode; href?:string; empty?:boolean; headingLevel?:2|3|4 }
export function CerneListRow({title,description,number,meta,href,empty=false,headingLevel=3}:CerneListRowProps){
  const H=(`h${headingLevel}`) as 'h2'|'h3'|'h4';
  const inner=<>{number!=null?<span className="ds-list-row__number">{number}</span>:null}
    <span><H className="ds-list-row__title">{title}</H>{description?<p className="ds-list-row__description">{description}</p>:null}</span>
    {meta!=null?<span className="ds-list-row__meta">{meta}{href&&!empty?<span className="ds-list-row__arrow" aria-hidden="true"> →</span>:null}</span>:null}</>;
  if(empty||!href) return <div className={`ds-list-row${empty?' ds-list-row--empty':''}`}>{inner}</div>;
  return <a className="ds-list-row" href={href}>{inner}</a>;
}
