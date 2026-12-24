import { useState, type ReactNode } from 'react';
/** Avatar (avatar.md): foto ou iniciais, nome acessível, presença em texto. */
export type CernePresence='online'|'away'|'busy'|'offline';
const presenceLabel:Record<CernePresence,string>={online:'online',away:'ausente',busy:'ocupado',offline:'offline'};
export interface CerneAvatarProps { name:string; src?:string; initials?:string; size?:'sm'|'md'|'lg'; presence?:CernePresence; decorative?:boolean }
function deriveInitials(name:string){return name.trim().split(/\s+/).slice(0,2).map(p=>p[0]?.toUpperCase()).join('');}
export function CerneAvatar({name,src,initials,size='md',presence,decorative=false}:CerneAvatarProps){
  const cls=`ds-avatar${size!=='md'?` ds-avatar--${size}`:''}`;
  // Foto que falha cai para iniciais (contrato do Avatar), sem quebrar o círculo.
  const [failedSrc,setFailedSrc]=useState<string|undefined>(undefined);
  const showPhoto=src!==undefined&&failedSrc!==src;
  const inner=showPhoto?<img src={src} alt="" onError={()=>setFailedSrc(src)} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'inherit'}}/>:(initials??deriveInitials(name));
  const avatar=decorative?<span className={cls} aria-hidden="true">{inner}</span>:<span className={cls} role="img" aria-label={name}>{inner}</span>;
  if(!presence) return avatar;
  return <span className="ds-avatar-wrap">{decorative?avatar:<span className={cls} aria-hidden="true">{inner}</span>}<span className={`ds-avatar__presence ds-avatar__presence--${presence}`} aria-hidden="true"/><span className="ds-visually-hidden">{name}, {presenceLabel[presence]}</span></span>;
}
export interface CerneAvatarGroupProps { names:string[]; max?:number; size?:'sm'|'md'|'lg'; children?:ReactNode }
export function CerneAvatarGroup({names,max=3,size='md'}:CerneAvatarGroupProps){
  const shown=names.slice(0,max); const overflow=names.length-shown.length;
  const label=overflow>0?`${shown.join(', ')} e mais ${overflow} ${overflow===1?'pessoa':'pessoas'}`:names.join(', ');
  return <span className="ds-avatar-group" role="img" aria-label={label}>{shown.map(n=><CerneAvatar key={n} name={n} size={size} decorative/>)}{overflow>0?<span className={`ds-avatar ds-avatar--overflow${size!=='md'?` ds-avatar--${size}`:''}`} aria-hidden="true">+{overflow}</span>:null}</span>;
}
