import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneStat({ value, label }) {
    return _jsxs("p", { className: "ds-stat", children: [_jsx("span", { className: "ds-stat__value", children: value }), _jsx("span", { className: "ds-stat__label", children: label })] });
}
export function CerneStatRow({ stats }) {
    return _jsx("div", { className: "ds-stat-row", children: stats.map((s, i) => _jsx(CerneStat, { ...s }, i)) });
}
