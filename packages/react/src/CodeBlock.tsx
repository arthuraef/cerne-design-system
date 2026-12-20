import { useState } from 'react';
/** CodeBlock (code-block.md): pre/code, copiar com feedback em região viva. */
export interface CerneCodeBlockProps { code:string; language?:string; copyable?:boolean; description?:string; diagram?:boolean }
export function CerneCodeBlock({code,language,copyable=false,description,diagram=false}:CerneCodeBlockProps){
  const [copied,setCopied]=useState(false);
  const copy=async()=>{ try{ await navigator.clipboard.writeText(code); setCopied(true); setTimeout(()=>setCopied(false),2000);}catch{ setCopied(false);} };
  return <div className="ds-code-block">
    {(language||copyable)?<div className="ds-code-block__bar">{language?<span>{language}</span>:<span/>}
      {copyable?<button type="button" className="ds-button ds-button--ghost ds-button--sm" onClick={copy}>{copied?'Copiado':'Copiar'}</button>:null}</div>:null}
    <pre role={diagram?'img':undefined} aria-label={diagram?description:undefined} tabIndex={0}><code>{code}</code></pre>
    {diagram&&description?<p className="ds-visually-hidden">{description}</p>:null}
    <span className="ds-visually-hidden" role="status">{copied?'Copiado':''}</span>
  </div>;
}
