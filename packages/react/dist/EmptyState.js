import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneEmptyState({ title, text, icon, action, headingLevel = 3 }) {
    const H = (`h${headingLevel}`);
    return _jsxs("div", { className: "ds-empty-state", children: [icon ? _jsx("span", { className: "ds-empty-state__icon", "aria-hidden": "true", children: icon }) : null, _jsx(H, { className: "ds-empty-state__title", children: title }), text ? _jsx("p", { className: "ds-empty-state__text", children: text }) : null, action] });
}
