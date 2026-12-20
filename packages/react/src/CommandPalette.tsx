import { useMemo, useState, type ReactNode } from 'react';
import { Button, Dialog, DialogTrigger, Input, ListBox, ListBoxItem, Modal, ModalOverlay, SearchField } from 'react-aria-components';
/** CommandPalette (command-palette.md): Modal + SearchField + ListBox do
 * Aria — filtro local sem acento/caixa, teclado da lista, Esc fecha,
 * vazio explicado. Filtros em Tag combinam com o termo. */
export interface CerneCommandItem { id:string; title:string; excerpt?:string; category?:string }
export interface CerneCommandPaletteProps {
  items:CerneCommandItem[]; onSelect:(item:CerneCommandItem)=>void;
  triggerLabel?:ReactNode; isOpen?:boolean; onOpenChange?:(isOpen:boolean)=>void;
  placeholder?:string; ariaLabel?:string; emptyText?:ReactNode;
}
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function CerneCommandPalette({items,onSelect,triggerLabel,isOpen,onOpenChange,placeholder='Buscar…',ariaLabel='Busca global',emptyText='Nada encontrado. Tente outro termo.'}:CerneCommandPaletteProps){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState<string|null>(null);
  const categories=useMemo(()=>[...new Set(items.map(i=>i.category).filter(Boolean) as string[])], [items]);
  const results=useMemo(()=>items.filter(i=>(!category||i.category===category)&&normalize(`${i.title} ${i.excerpt??''}`).includes(normalize(query))),[items,query,category]);
  return <DialogTrigger isOpen={isOpen} onOpenChange={(open)=>{ if(!open){setQuery('');setCategory(null);} onOpenChange?.(open); }}>
    {triggerLabel?<Button className="ds-button ds-button--primary">{triggerLabel}</Button>:null}
    <ModalOverlay className="ds-command-palette-overlay" isDismissable>
      <Modal className="ds-command-palette">
        <Dialog aria-label={ariaLabel}>
          {({close})=>(
            <>
              <div className="ds-command-palette__head">
                <SearchField aria-label={placeholder} value={query} onChange={setQuery} autoFocus>
                  <div className="ds-search-field__control">
                    <Input className="ds-search-field__input" placeholder={placeholder}/>
                    <kbd className="ds-kbd" aria-hidden="true">Esc</kbd>
                  </div>
                </SearchField>
                {categories.length?<div className="ds-command-palette__filters" role="group" aria-label="Filtrar por categoria">
                  {categories.map(c=><button key={c} type="button" className="ds-tag" aria-pressed={category===c} onClick={()=>setCategory(category===c?null:c)}>{c}</button>)}
                </div>:null}
              </div>
              {results.length
                ?<ListBox aria-label="Resultados" className="ds-command-palette__results" items={results}
                    onAction={(key)=>{const item=results.find(i=>i.id===String(key)); if(item){onSelect(item); close();}}}>
                    {(item:CerneCommandItem)=><ListBoxItem id={item.id} textValue={item.title} className="ds-command-palette__result">
                      <span className="ds-command-palette__result-title">{item.title}</span>
                      {item.excerpt?<span className="ds-command-palette__result-excerpt">{item.excerpt}</span>:null}
                    </ListBoxItem>}
                  </ListBox>
                :<p className="ds-command-palette__empty" role="status">{emptyText}</p>}
              <div className="ds-command-palette__foot" aria-hidden="true"><span><kbd className="ds-kbd">↑↓</kbd> navegar</span><span><kbd className="ds-kbd">↵</kbd> abrir</span><span><kbd className="ds-kbd">Esc</kbd> fechar</span></div>
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  </DialogTrigger>;
}
