import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneTimeline({ items }) {
    return _jsx("ol", { className: "ds-timeline", children: items.map((item, i) => (_jsxs("li", { className: "ds-timeline__item", children: [_jsx("span", { className: "ds-timeline__period", children: item.period }), _jsxs("span", { children: [_jsx("span", { className: "ds-timeline__title", children: item.title }), item.text ? _jsx("span", { className: "ds-timeline__text", children: item.text }) : null] })] }, i))) });
}
