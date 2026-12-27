import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Label, ProgressBar } from 'react-aria-components';
export function CerneProgress({ label, value, maxValue = 100, valueText }) {
    const indeterminate = value === undefined;
    const pct = indeterminate ? undefined : Math.round((value / maxValue) * 100);
    return (_jsx(ProgressBar, { className: "ds-progress", value: value, maxValue: maxValue, isIndeterminate: indeterminate, "aria-label": label, children: ({ percentage }) => (_jsxs(_Fragment, { children: [_jsxs("div", { className: "ds-progress__head", children: [_jsx(Label, { className: "ds-progress__label", children: label }), _jsx("span", { className: "ds-progress__value", children: valueText ?? (indeterminate ? 'Em andamento' : `${pct}%`) })] }), _jsx("div", { className: "ds-progress__track", "aria-hidden": "true", children: _jsx("div", { className: "ds-progress__fill", style: { width: indeterminate ? undefined : `${percentage}%` } }) })] })) }));
}
