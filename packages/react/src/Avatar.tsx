import { useState, type ReactNode } from 'react';
/**
 * Avatar (avatar.md): foto ou duas iniciais sobre cor de identidade
 * escolhida por hash do nome; círculo para pessoa, quadrado arredondado
 * para equipe; presença em texto; pilha sobrepõe 30% e mostra +N
 * depois de quatro rostos. Tamanhos fixos 24/32/40/64px.
 */
export type CernePresence='online'|'away'|'busy'|'offline';
export type CerneAvatarSize='xs'|'sm'|'md'|'lg';
export type CerneAvatarShape='person'|'team';
const presenceLabel:Record<CernePresence,string>={online:'online',away:'ausente',busy:'ocupado',offline:'offline'};
export interface CerneAvatarProps { name:string; src?:string; initials?:string; size?:CerneAvatarSize; shape?:CerneAvatarShape; presence?:CernePresence; decorative?:boolean }
/**
 * Hash FNV-1a do nome normalizado (minúsculas, sem acentos, espaços
 * colapsados) módulo 8, +1. Mesmo nome = mesma cor em qualquer
 * plataforma; o JS do core usa o algoritmo idêntico.
 */
export function avatarIdentityIndex(name:string):number{
  const normalized=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
  let hash=0x811c9dc5;
  for(const ch of normalized){hash^=ch.codePointAt(0)??0;hash=Math.imul(hash,0x01000193)>>>0;}
  return (hash%8)+1;
}
function deriveInitials(name:string){return name.trim().split(/\s+/).slice(0,2).map(p=>p[0]?.toUpperCase()).join('');}
export function CerneAvatar({name,src,initials,size='md',shape='person',presence,decorative=false}:CerneAvatarProps){
  // Foto que falha cai para iniciais sobre a cor de identidade do nome.
  const [failedSrc,setFailedSrc]=useState<string|undefined>(undefined);
  const showPhoto=src!==undefined&&failedSrc!==src;
  const cls=`ds-avatar${size!=='md'?` ds-avatar--${size}`:''}${shape==='team'?' ds-avatar--team':''}${showPhoto?'':` ds-avatar--identity-${avatarIdentityIndex(name)}`}`;
  const inner=showPhoto?<img src={src} alt="" onError={()=>setFailedSrc(src)} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'inherit'}}/>:(initials??deriveInitials(name));
  const avatar=decorative?<span className={cls} aria-hidden="true">{inner}</span>:<span className={cls} role="img" aria-label={name}>{inner}</span>;
  if(!presence) return avatar;
  return <span className="ds-avatar-wrap">{decorative?avatar:<span className={cls} aria-hidden="true">{inner}</span>}<span className={`ds-avatar__presence ds-avatar__presence--${presence}`} aria-hidden="true"/><span className="ds-visually-hidden">{name}, {presenceLabel[presence]}</span></span>;
}
export interface CerneAvatarGroupProps { names:string[]; max?:number; size?:CerneAvatarSize; shape?:CerneAvatarShape; children?:ReactNode }
export function CerneAvatarGroup({names,max=4,size='md',shape='person'}:CerneAvatarGroupProps){
  const shown=names.slice(0,max); const overflow=names.length-shown.length;
  const label=overflow>0?`${shown.join(', ')} e mais ${overflow} ${overflow===1?'pessoa':'pessoas'}`:names.join(', ');
  return <span className="ds-avatar-group" role="img" aria-label={label}>{shown.map(n=><CerneAvatar key={n} name={n} size={size} shape={shape} decorative/>)}{overflow>0?<span className={`ds-avatar ds-avatar--overflow${size!=='md'?` ds-avatar--${size}`:''}${shape==='team'?' ds-avatar--team':''}`} aria-hidden="true">+{overflow}</span>:null}</span>;
}
