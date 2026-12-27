import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Tab, TabList, TabPanel, Tabs } from 'react-aria-components';
export function CerneTabs({ label, items, selectedId, defaultSelectedId, onSelectionChange, }) {
    return (_jsxs(Tabs, { selectedKey: selectedId, defaultSelectedKey: defaultSelectedId ?? items[0]?.id, onSelectionChange: (key) => onSelectionChange?.(String(key)), children: [_jsx(TabList, { className: "ds-tabs__list", "aria-label": label, children: items.map((item) => (_jsx(Tab, { id: item.id, className: "ds-tabs__tab", isDisabled: item.isDisabled, children: item.label }, item.id))) }), items.map((item) => (_jsx(TabPanel, { id: item.id, className: "ds-tabs__panel", children: item.panel }, item.id)))] }));
}
