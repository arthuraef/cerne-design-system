import type { ReactNode } from 'react';
/** Card (card.md): agrupa conteúdo; não é botão nem clicável no todo. */
export interface CerneCardProps { title?: ReactNode; headingLevel?: 2|3|4; text?: ReactNode; actions?: ReactNode; children?: ReactNode }
export function CerneCard({title,headingLevel=3,text,actions,children}:CerneCardProps){
  const H=(`h${headingLevel}`) as 'h2'|'h3'|'h4';
  return <section className="ds-card">{title?<H className="ds-card__title">{title}</H>:null}{text?<p className="ds-card__text">{text}</p>:null}{children}{actions?<div className="ds-card__actions">{actions}</div>:null}</section>;
}
