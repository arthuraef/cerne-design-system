import type { ReactNode } from 'react';
/** Stat (stat.md): valor e rótulo lidos juntos, sem cor semântica sozinha. */
export interface CerneStatProps { value:ReactNode; label:ReactNode }
export function CerneStat({value,label}:CerneStatProps){
  return <p className="ds-stat"><span className="ds-stat__value">{value}</span><span className="ds-stat__label">{label}</span></p>;
}
export function CerneStatRow({stats}:{stats:CerneStatProps[]}){
  return <div className="ds-stat-row">{stats.map((s,i)=><CerneStat key={i} {...s}/>)}</div>;
}
