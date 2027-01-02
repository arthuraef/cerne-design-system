import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-aria-components';

/**
 * Tabs do Cerne (contrato: componentes/tabs.md).
 * Um contrato, duas apresentações estéticas: 'underline' (abas com
 * sublinhado, padrão) e 'segmented' (trilho com pílula). Semântica,
 * teclado, estados e seleção são idênticos — só o desenho muda.
 * Aria: setas movem e selecionam, Home/End, roving tabindex,
 * painel associado e focável.
 */
export interface CerneTabItem {
  id: string;
  label: string;
  panel: ReactNode;
  isDisabled?: boolean;
}

export interface CerneTabsProps {
  /** Rótulo do grupo de abas. */
  label: string;
  items: CerneTabItem[];
  /**
   * Apresentação estética do mesmo contrato: 'underline' (abas) ou
   * 'segmented' (segmentado). A marca define o padrão dela no arquivo
   * da marca (realizacoes.navegacaoSecundaria); aqui é a escolha local.
   */
  variant?: 'underline' | 'segmented';
  selectedId?: string;
  defaultSelectedId?: string;
  onSelectionChange?: (id: string) => void;
}

export function CerneTabs({
  label,
  items,
  variant = 'underline',
  selectedId,
  defaultSelectedId,
  onSelectionChange,
}: CerneTabsProps) {
  const [internalId, setInternalId] = useState(defaultSelectedId ?? items[0]?.id);
  const activeId = selectedId ?? internalId;
  const rootRef = useRef<HTMLDivElement>(null);

  // Indicador deslizante (sublinhado ou pílula): mede a aba ativa e
  // publica posição/largura para o CSS animar, como no núcleo HTML.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const list = root.querySelector<HTMLElement>('.ds-tabs__list');
      const active = root.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      if (!list || !active || active.offsetWidth === 0) return;
      list.style.setProperty('--ds-tabs-indicator-x', `${active.offsetLeft}px`);
      list.style.setProperty('--ds-tabs-indicator-top', `${active.offsetTop}px`);
      list.style.setProperty('--ds-tabs-indicator-height', `${active.offsetHeight}px`);
      list.style.setProperty('--ds-tabs-indicator-width', `${active.offsetWidth}px`);
      list.dataset.dsIndicator = 'slide';
    };
    measure();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    const list = root.querySelector<HTMLElement>('.ds-tabs__list');
    if (observer && list) observer.observe(list);
    document.fonts?.ready.then(measure);
    return () => observer?.disconnect();
  }, [activeId, items, variant]);

  return (
    <div ref={rootRef} className={variant === 'segmented' ? 'ds-tabs ds-tabs--segmented' : 'ds-tabs'}>
      <Tabs
        selectedKey={selectedId}
        defaultSelectedKey={defaultSelectedId ?? items[0]?.id}
        onSelectionChange={(key) => {
          setInternalId(String(key));
          onSelectionChange?.(String(key));
        }}
      >
        <TabList className="ds-tabs__list" aria-label={label}>
          {items.map((item) => (
            <Tab key={item.id} id={item.id} className="ds-tabs__tab" isDisabled={item.isDisabled}>
              {item.label}
            </Tab>
          ))}
        </TabList>
        {items.map((item) => (
          <TabPanel key={item.id} id={item.id} className="ds-tabs__panel">
            {item.panel}
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
}
