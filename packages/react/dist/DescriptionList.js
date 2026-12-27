import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneDescriptionList({ items, surface = false }) {
    return _jsx("dl", { className: `ds-description-list${surface ? ' ds-description-list--surface' : ''}`, children: items.map((item, i) => _jsxs("div", { className: "ds-description-list__item", children: [_jsx("dt", { className: "ds-description-list__term", children: item.term }), _jsx("dd", { className: "ds-description-list__value", children: item.value })] }, i)) });
}
