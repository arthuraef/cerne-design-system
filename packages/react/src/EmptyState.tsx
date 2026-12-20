import type { ReactNode } from 'react';
/** EmptyState (empty-state.md): vazio explicado com próximo passo. */
export interface CerneEmptyStateProps { title:ReactNode; text?:ReactNode; icon?:ReactNode; action?:ReactNode; headingLevel?:2|3|4 }
export function CerneEmptyState({title,text,icon,action,headingLevel=3}:CerneEmptyStateProps){
  const H=(`h${headingLevel}`) as 'h2'|'h3'|'h4';
  return <div className="ds-empty-state">{icon?<span className="ds-empty-state__icon" aria-hidden="true">{icon}</span>:null}
    <H className="ds-empty-state__title">{title}</H>{text?<p className="ds-empty-state__text">{text}</p>:null}{action}</div>;
}
