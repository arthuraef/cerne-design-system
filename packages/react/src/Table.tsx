import { useMemo, useState, type ReactNode } from 'react';
/** Table (table.md): caption, scope, ordenação real com aria-sort, mobile first: no compacto a linha empilha como bloco
 * linha de lista enxuta (data-label inline só quando ambíguo), nunca coluna espremida. Semântica de tabela nativa, sem role=grid. */
export interface CerneTableColumn { id:string; label:ReactNode; numeric?:boolean; sortable?:boolean; sortValue?:(row:Record<string,ReactNode>)=>string|number }
export interface CerneTableProps { caption:ReactNode; columns:CerneTableColumn[]; rows:Record<string,ReactNode>[]; rowHeaderId?:string; density?:'compact'|'default'|'comfortable'; zebra?:boolean; emptyText?:ReactNode }
export function CerneTable({caption,columns,rows,rowHeaderId,density='default',zebra=false,emptyText='Nenhum registro.'}:CerneTableProps){
  const [sort,setSort]=useState<{id:string;dir:'asc'|'desc'}|null>(null);
  const sorted=useMemo(()=>{ if(!sort) return rows; const col=columns.find(c=>c.id===sort.id); if(!col) return rows;
    const val=(r:Record<string,ReactNode>)=>col.sortValue?col.sortValue(r):String(r[col.id]??'');
    return [...rows].sort((a,b)=>{const va=val(a),vb=val(b); const cmp=typeof va==='number'&&typeof vb==='number'?va-vb:String(va).localeCompare(String(vb),'pt-BR'); return sort.dir==='asc'?cmp:-cmp;});
  },[rows,columns,sort]);
  const cls=`ds-table${density!=='default'?` ds-table--${density}`:''}${zebra?' ds-table--zebra':''}`;
  return <div className="ds-table-wrap" tabIndex={0} role="region" aria-label={typeof caption==='string'?caption:'Tabela'}>
    <table className={cls}><caption>{caption}</caption>
      <thead><tr>{columns.map(col=>(
        <th key={col.id} scope="col" className={col.numeric?'ds-table__numeric':undefined} aria-sort={sort?.id===col.id?(sort.dir==='asc'?'ascending':'descending'):undefined}>
          {col.sortable?<button type="button" className="ds-table__sort" onClick={()=>setSort(s=>s?.id===col.id?{id:col.id,dir:s.dir==='asc'?'desc':'asc'}:{id:col.id,dir:'asc'})}>{col.label}<span className="ds-table__sort-icon" aria-hidden="true">{sort?.id===col.id?(sort.dir==='asc'?'↑':'↓'):'↕'}</span></button>:col.label}
        </th>))}</tr></thead>
      <tbody>{sorted.length===0?<tr><td className="ds-table__empty" colSpan={columns.length}>{emptyText}</td></tr>:
        sorted.map((row,i)=><tr key={i}>{columns.map((col,ci)=>{const label=ci>0&&typeof col.label==='string'?col.label:undefined;return col.id===rowHeaderId
          ?<th key={col.id} scope="row" data-label={label} className={col.numeric?'ds-table__numeric':undefined}>{row[col.id]}</th>
          :<td key={col.id} data-label={label} className={col.numeric?'ds-table__numeric':undefined}>{row[col.id]}</td>})}</tr>)}
      </tbody></table></div>;
}
