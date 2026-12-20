import type { ReactNode } from 'react';
/** Callout (callout.md): destaque estático; citação é blockquote com fonte. */
export interface CerneCalloutProps { variant?:'info'|'warning'|'quote'; title?:ReactNode; source?:ReactNode; children:ReactNode }
export function CerneCallout({variant='info',title,source,children}:CerneCalloutProps){
  const cls=`ds-callout${variant==='warning'?' ds-callout--warning':''}`;
  if(variant==='quote') return <blockquote className={cls}>{title?<p className="ds-callout__title">{title}</p>:null}{children}{source?<footer>{source}</footer>:null}</blockquote>;
  return <aside className={cls}>{title?<p className="ds-callout__title">{title}</p>:null}{children}</aside>;
}
