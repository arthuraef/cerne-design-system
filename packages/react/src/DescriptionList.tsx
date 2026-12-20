import type { ReactNode } from 'react';
/** DescriptionList (description-list.md): dl/dt/dd semânticos. */
export interface CerneDescriptionItem { term:ReactNode; value:ReactNode }
export interface CerneDescriptionListProps { items:CerneDescriptionItem[]; surface?:boolean }
export function CerneDescriptionList({items,surface=false}:CerneDescriptionListProps){
  return <dl className={`ds-description-list${surface?' ds-description-list--surface':''}`}>
    {items.map((item,i)=><div key={i} className="ds-description-list__item">
      <dt className="ds-description-list__term">{item.term}</dt>
      <dd className="ds-description-list__value">{item.value}</dd></div>)}
  </dl>;
}
