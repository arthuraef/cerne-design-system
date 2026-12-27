import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneCard({ title, headingLevel = 3, text, actions, children }) {
    const H = (`h${headingLevel}`);
    return _jsxs("section", { className: "ds-card", children: [title ? _jsx(H, { className: "ds-card__title", children: title }) : null, text ? _jsx("p", { className: "ds-card__text", children: text }) : null, children, actions ? _jsx("div", { className: "ds-card__actions", children: actions }) : null] });
}
