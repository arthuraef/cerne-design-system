import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export function CerneListRow({ title, description, number, meta, href, empty = false, headingLevel = 3 }) {
    const H = (`h${headingLevel}`);
    const inner = _jsxs(_Fragment, { children: [number != null ? _jsx("span", { className: "ds-list-row__number", children: number }) : null, _jsxs("span", { children: [_jsx(H, { className: "ds-list-row__title", children: title }), description ? _jsx("p", { className: "ds-list-row__description", children: description }) : null] }), meta != null ? _jsxs("span", { className: "ds-list-row__meta", children: [meta, href && !empty ? _jsx("span", { className: "ds-list-row__arrow", "aria-hidden": "true", children: " \u2192" }) : null] }) : null] });
    if (empty || !href)
        return _jsx("div", { className: `ds-list-row${empty ? ' ds-list-row--empty' : ''}`, children: inner });
    return _jsx("a", { className: "ds-list-row", href: href, children: inner });
}
