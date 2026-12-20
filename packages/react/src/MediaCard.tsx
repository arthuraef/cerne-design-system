import type { ReactNode } from 'react';
/** MediaCard (media-card.md): cartão inteiro clicável, um único link. */
export interface CerneMediaCardProps { href:string; title:ReactNode; eyebrow?:ReactNode; text?:ReactNode; tags?:string[]; media?:ReactNode; variant?:'default'|'featured'|'horizontal'|'overlay'; tagsAsText?:boolean }
export function CerneMediaCard({href,title,eyebrow,text,tags=[],media,variant='default',tagsAsText=false}:CerneMediaCardProps){
  const cls=`ds-media-card${variant!=='default'?` ds-media-card--${variant}`:''}`;
  return <a className={cls} href={href}>
    {media?<span className="ds-media-card__media" aria-hidden="true">{media}</span>:null}
    <span className="ds-media-card__body">
      {eyebrow?<span className="ds-media-card__eyebrow">{eyebrow}</span>:null}
      <span className="ds-media-card__title">{title}</span>
      {text?<span className="ds-media-card__text">{text}</span>:null}
      {tags.length?(tagsAsText?<span className="ds-media-card__tags-text">{tags.join(' · ')}</span>
        :<span className="ds-media-card__tags">{tags.map(t=><span key={t} className="ds-tag">{t}</span>)}</span>):null}
    </span></a>;
}
