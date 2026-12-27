import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Menu, MenuItem, MenuTrigger, Popover, } from 'react-aria-components';
export function CerneMenu({ label, items, selectedId, adaptive = false, onAction, onSelectionChange, }) {
    const isChoice = selectedId !== undefined;
    return (_jsxs(MenuTrigger, { children: [_jsx(Button, { className: "ds-button ds-button--secondary", "aria-label": label, children: label }), _jsxs(Popover, { className: `ds-menu__popover${adaptive ? ' ds-menu__popover--adaptive' : ''}`, children: [adaptive ? (_jsx("span", { className: "ds-menu__title", "aria-hidden": "true", children: label })) : null, _jsx(Menu, { className: `ds-menu__list ds-menu__list--popover${adaptive ? ' ds-menu__list--adaptive' : ''}`, "aria-label": label, selectionMode: isChoice ? 'single' : 'none', selectedKeys: isChoice ? [selectedId] : undefined, onSelectionChange: isChoice
                            ? (keys) => {
                                const [first] = keys === 'all' ? [] : [...keys];
                                if (first !== undefined)
                                    onSelectionChange?.(String(first));
                            }
                            : undefined, onAction: (key) => onAction?.(String(key)), children: items.map((item) => (_jsxs(MenuItem, { id: item.id, isDisabled: item.isDisabled, className: "ds-menu__item", textValue: item.label, children: [_jsxs("span", { children: [item.description ? _jsxs("strong", { children: [item.description, " "] }) : null, item.label] }), _jsx("span", { className: "ds-menu__check", "aria-hidden": "true", children: "\u2713" })] }, item.id))) })] })] }));
}
