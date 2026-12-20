import type { ReactNode } from 'react';
/** Timeline (timeline.md): lista ordenada, período em texto. */
export interface CerneTimelineItem { period:ReactNode; title:ReactNode; text?:ReactNode }
export function CerneTimeline({items}:{items:CerneTimelineItem[]}){
  return <ol className="ds-timeline">{items.map((item,i)=>(
    <li key={i} className="ds-timeline__item"><span className="ds-timeline__period">{item.period}</span>
      <span><span className="ds-timeline__title">{item.title}</span>{item.text?<span className="ds-timeline__text">{item.text}</span>:null}</span>
    </li>))}</ol>;
}
