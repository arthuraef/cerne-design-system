import type { ReactNode } from 'react';
/** Toast (toast.md): role=status, role=alert só no erro; nunca rouba foco.
 * O Toast do Aria segue UNSTABLE — aqui o contrato é cumprido com a
 * semântica nativa, sem depender de API instável. */
export interface CerneToastProps { variant?:'success'|'warning'|'error'|'info'; title?:ReactNode; text:ReactNode; icon?:ReactNode; onDismiss?:()=>void; dismissLabel?:string }
const variantName={success:'sucesso',warning:'aviso',error:'erro',info:'informativo'} as const;
export function CerneToast({variant='info',title,text,icon,onDismiss,dismissLabel}:CerneToastProps){
  return <div className={`ds-toast ds-toast--${variant}`} role={variant==='error'?'alert':'status'}>
    {icon?<span className="ds-toast__icon" aria-hidden="true">{icon}</span>:null}
    <p className="ds-toast__text">{title?<strong>{title} </strong>:null}{text}</p>
    {onDismiss?<button type="button" className="ds-toast__dismiss" aria-label={dismissLabel??`Dispensar aviso de ${variantName[variant]}`} onClick={onDismiss}><span aria-hidden="true">✕</span> Fechar</button>:null}
  </div>;
}
export function CerneToastRegion({children}:{children:ReactNode}){
  return <div className="ds-toast-region" aria-live="polite">{children}</div>;
}
