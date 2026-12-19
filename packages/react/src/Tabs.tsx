import type { ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-aria-components';

/**
 * Tabs do Cerne (contrato: componentes/tabs.md).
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
  selectedId?: string;
  defaultSelectedId?: string;
  onSelectionChange?: (id: string) => void;
}

export function CerneTabs({
  label,
  items,
  selectedId,
  defaultSelectedId,
  onSelectionChange,
}: CerneTabsProps) {
  return (
    <Tabs
      selectedKey={selectedId}
      defaultSelectedKey={defaultSelectedId ?? items[0]?.id}
      onSelectionChange={(key) => onSelectionChange?.(String(key))}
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
  );
}
