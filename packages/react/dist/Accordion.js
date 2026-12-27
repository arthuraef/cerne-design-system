import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function CerneAccordion({ items, single = false, headingLevel = 3 }) {
    const [open, setOpen] = useState(() => new Set(items.filter(i => i.defaultOpen).map(i => i.id)));
    const H = (`h${headingLevel}`);
    return _jsx("div", { className: "ds-accordion", children: items.map(item => (_jsxs("details", { className: "ds-accordion__item", open: open.has(item.id), onToggle: (e) => { const isOpen = e.currentTarget.open; setOpen(prev => { const next = single ? new Set() : new Set(prev); if (isOpen)
                next.add(item.id);
            else
                next.delete(item.id); return next; }); }, children: [_jsxs("summary", { className: "ds-accordion__summary", children: [_jsx(H, { style: { margin: 0, font: 'inherit' }, children: item.title }), _jsx("span", { className: "ds-accordion__icon", "aria-hidden": "true", children: "\u2304" })] }), _jsx("div", { className: "ds-accordion__panel", children: item.content })] }, item.id))) });
}
