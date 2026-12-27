import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Label, Radio, RadioGroup } from 'react-aria-components';
export function CerneRating({ legend, value, defaultValue, onChange, isDisabled, readOnly = false, max = 5 }) {
    const current = value ?? defaultValue ?? 0;
    if (readOnly) {
        return (_jsxs("div", { className: "ds-rating ds-rating--readonly", children: [_jsx("span", { className: "ds-rating__legend", children: legend }), _jsx("span", { role: "img", "aria-label": `${current} de ${max} estrelas`, className: "ds-rating__stars", children: Array.from({ length: max }, (_, i) => (_jsx("span", { "aria-hidden": "true", className: `ds-rating__star${i < current ? ' ds-rating__star--filled' : ''}`, children: "\u2605" }, i))) }), _jsxs("span", { className: "ds-rating__value", children: [current, " de ", max] })] }));
    }
    return (_jsxs(RadioGroup, { className: "ds-rating", value: value !== undefined ? String(value) : undefined, defaultValue: defaultValue !== undefined ? String(defaultValue) : undefined, onChange: (v) => onChange?.(Number(v)), isDisabled: isDisabled, children: [_jsx(Label, { className: "ds-rating__legend", children: legend }), _jsx("span", { className: "ds-rating__stars", children: Array.from({ length: max }, (_, i) => max - i).map((n) => (_jsx(Radio, { value: String(n), className: "ds-rating__radio", "aria-label": `${n} ${n === 1 ? 'estrela' : 'estrelas'}`, children: _jsx("span", { "aria-hidden": "true", className: "ds-rating__star", children: "\u2605" }) }, n))) }), current > 0 ? _jsxs("span", { className: "ds-rating__value", children: [current, " de ", max] }) : null] }));
}
