import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { FieldError, Input, Label, Text, TextField } from 'react-aria-components';
const onlyDigits = (value) => value.replace(/\D/g, '');
export function formatTelefone(value) {
    let d = onlyDigits(value);
    if (d.length > 11 && d.startsWith('55'))
        d = d.slice(2);
    d = d.slice(0, 11);
    if (d.length === 0)
        return '';
    if (d.length <= 2)
        return `(${d}`;
    const rest = d.slice(2);
    const cut = rest.length > 8 ? 5 : 4;
    return rest.length > cut
        ? `(${d.slice(0, 2)}) ${rest.slice(0, cut)}-${rest.slice(cut)}`
        : `(${d.slice(0, 2)}) ${rest}`;
}
export function formatDocumento(value) {
    const d = onlyDigits(value).slice(0, 14);
    if (d.length <= 11) {
        return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join('.')
            + (d.length > 9 ? `-${d.slice(9)}` : '');
    }
    return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}`
        + (d.length > 12 ? `-${d.slice(12)}` : '');
}
export function formatMoeda(value) {
    const d = onlyDigits(value).replace(/^0+(?=\d)/, '').slice(0, 15);
    if (d === '')
        return '';
    const cents = d.padStart(3, '0');
    const reais = cents.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `R$ ${reais},${cents.slice(-2)}`;
}
const FORMATTERS = {
    telefone: formatTelefone,
    moeda: formatMoeda,
    documento: formatDocumento,
};
/** Valor cru da máscara: dígitos (telefone/documento) ou decimal com ponto (moeda). */
export function rawFormatValue(format, formatted) {
    const d = onlyDigits(formatted);
    if (format !== 'moeda')
        return d;
    if (d === '')
        return '';
    const cents = d.replace(/^0+(?=\d)/, '').padStart(3, '0');
    return `${cents.slice(0, -2)}.${cents.slice(-2)}`;
}
export function CerneInput({ label, variant = 'default', format, type = 'text', value, defaultValue, onChange, help, error, placeholder, autoComplete, isDisabled = false, isRequired = false, name, }) {
    const apply = format ? FORMATTERS[format] : (v) => v;
    const [inner, setInner] = useState(() => apply(defaultValue ?? ''));
    const shown = value !== undefined ? apply(value) : inner;
    return (_jsxs(TextField, { className: `ds-field ds-field--input${variant !== 'default' ? ` ds-field--${variant}` : ''}`, type: format === 'telefone' ? 'tel' : type, value: shown, onChange: (next) => {
            const formatted = apply(next);
            if (value === undefined)
                setInner(formatted);
            onChange?.(formatted);
        }, isDisabled: isDisabled, isRequired: isRequired, isInvalid: Boolean(error), name: name, autoComplete: autoComplete ?? (format === 'telefone' ? 'tel' : undefined), children: [_jsx(Label, { className: "ds-field__label", children: label }), _jsx(Input, { className: "ds-input", placeholder: placeholder, inputMode: format ? (format === 'moeda' ? 'decimal' : 'numeric') : undefined, "data-ds-format": format, "data-ds-raw-value": format ? rawFormatValue(format, shown) : undefined }), help ? (_jsx(Text, { slot: "description", className: "ds-field__help", children: help })) : null, error ? _jsx(FieldError, { className: "ds-field__error", children: error }) : null] }));
}
