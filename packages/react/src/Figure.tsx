import type { ReactNode } from 'react';
/** Figure (figure.md): mídia com legenda que diz o que olhar. */
export interface CerneFigureProps { caption:ReactNode; title?:ReactNode; src?:string; alt?:string; children?:ReactNode }
export function CerneFigure({caption,title,src,alt='',children}:CerneFigureProps){
  return <figure className="ds-figure">{title?<p className="ds-figure__caption"><strong>{title}</strong></p>:null}
    {src?<img src={src} alt={alt} style={{maxWidth:'100%',height:'auto'}}/>:children}
    <figcaption className="ds-figure__caption">{caption}</figcaption></figure>;
}
export function CerneFigureGallery({children}:{children:ReactNode}){return <div className="ds-figure-gallery">{children}</div>;}
