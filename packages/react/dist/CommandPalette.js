import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { Button, Dialog, DialogTrigger, Input, ListBox, ListBoxItem, Modal, ModalOverlay, SearchField } from 'react-aria-components';
const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function CerneCommandPalette({ items, onSelect, triggerLabel, isOpen, onOpenChange, placeholder = 'Buscar…', ariaLabel = 'Busca global', emptyText = 'Nada encontrado. Tente outro termo.' }) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState(null);
    const categories = useMemo(() => [...new Set(items.map(i => i.category).filter(Boolean))], [items]);
    const results = useMemo(() => items.filter(i => (!category || i.category === category) && normalize(`${i.title} ${i.excerpt ?? ''}`).includes(normalize(query))), [items, query, category]);
    return _jsxs(DialogTrigger, { isOpen: isOpen, onOpenChange: (open) => { if (!open) {
            setQuery('');
            setCategory(null);
        } onOpenChange?.(open); }, children: [triggerLabel ? _jsx(Button, { className: "ds-button ds-button--primary", children: triggerLabel }) : null, _jsx(ModalOverlay, { className: "ds-command-palette-overlay", isDismissable: true, children: _jsx(Modal, { className: "ds-command-palette", children: _jsx(Dialog, { "aria-label": ariaLabel, children: ({ close }) => (_jsxs(_Fragment, { children: [_jsxs("div", { className: "ds-command-palette__head", children: [_jsx(SearchField, { "aria-label": placeholder, value: query, onChange: setQuery, autoFocus: true, children: _jsxs("div", { className: "ds-search-field__control", children: [_jsx(Input, { className: "ds-search-field__input", placeholder: placeholder }), _jsx("kbd", { className: "ds-kbd", "aria-hidden": "true", children: "Esc" })] }) }), categories.length ? _jsx("div", { className: "ds-command-palette__filters", role: "group", "aria-label": "Filtrar por categoria", children: categories.map(c => _jsx("button", { type: "button", className: "ds-tag", "aria-pressed": category === c, onClick: () => setCategory(category === c ? null : c), children: c }, c)) }) : null] }), results.length
                                    ? _jsx(ListBox, { "aria-label": "Resultados", className: "ds-command-palette__results", items: results, onAction: (key) => { const item = results.find(i => i.id === String(key)); if (item) {
                                            onSelect(item);
                                            close();
                                        } }, children: (item) => _jsxs(ListBoxItem, { id: item.id, textValue: item.title, className: "ds-command-palette__result", children: [_jsx("span", { className: "ds-command-palette__result-title", children: item.title }), item.excerpt ? _jsx("span", { className: "ds-command-palette__result-excerpt", children: item.excerpt }) : null] }) })
                                    : _jsx("p", { className: "ds-command-palette__empty", role: "status", children: emptyText }), _jsxs("div", { className: "ds-command-palette__foot", "aria-hidden": "true", children: [_jsxs("span", { children: [_jsx("kbd", { className: "ds-kbd", children: "\u2191\u2193" }), " navegar"] }), _jsxs("span", { children: [_jsx("kbd", { className: "ds-kbd", children: "\u21B5" }), " abrir"] }), _jsxs("span", { children: [_jsx("kbd", { className: "ds-kbd", children: "Esc" }), " fechar"] })] })] })) }) }) })] });
}
