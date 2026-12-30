import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-aria-components';
export function CerneTabs({ label, items, variant = 'underline', selectedId, defaultSelectedId, onSelectionChange, }) {
    const [internalId, setInternalId] = useState(defaultSelectedId ?? items[0]?.id);
    const activeId = selectedId ?? internalId;
    const rootRef = useRef(null);
    // Indicador deslizante (sublinhado ou pílula): mede a aba ativa e
    // publica posição/largura para o CSS animar, como no núcleo HTML.
    useEffect(() => {
        const root = rootRef.current;
        if (!root)
            return;
        const measure = () => {
            const list = root.querySelector('.ds-tabs__list');
            const active = root.querySelector('[role="tab"][aria-selected="true"]');
            if (!list || !active || active.offsetWidth === 0)
                return;
            list.style.setProperty('--ds-tabs-indicator-x', `${active.offsetLeft}px`);
            list.style.setProperty('--ds-tabs-indicator-width', `${active.offsetWidth}px`);
            list.dataset.dsIndicator = 'slide';
        };
        measure();
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
        const list = root.querySelector('.ds-tabs__list');
        if (observer && list)
            observer.observe(list);
        document.fonts?.ready.then(measure);
        return () => observer?.disconnect();
    }, [activeId, items, variant]);
    return (_jsx("div", { ref: rootRef, className: variant === 'segmented' ? 'ds-tabs ds-tabs--segmented' : 'ds-tabs', children: _jsxs(Tabs, { selectedKey: selectedId, defaultSelectedKey: defaultSelectedId ?? items[0]?.id, onSelectionChange: (key) => {
                setInternalId(String(key));
                onSelectionChange?.(String(key));
            }, children: [_jsx(TabList, { className: "ds-tabs__list", "aria-label": label, children: items.map((item) => (_jsx(Tab, { id: item.id, className: "ds-tabs__tab", isDisabled: item.isDisabled, children: item.label }, item.id))) }), items.map((item) => (_jsx(TabPanel, { id: item.id, className: "ds-tabs__panel", children: item.panel }, item.id)))] }) }));
}
