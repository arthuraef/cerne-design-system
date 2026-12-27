import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
export function CerneSelect({ label, options, value, defaultValue, onChange, help, error, placeholder, isDisabled = false, isRequired = false, name, }) {
    const id = useId();
    const helpId = help ? `${id}-help` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined;
    return (_jsxs("div", { className: "ds-field ds-field--select", children: [_jsx("label", { className: "ds-field__label", htmlFor: id, children: label }), _jsxs("select", { id: id, className: "ds-select", value: value, defaultValue: defaultValue, onChange: (e) => onChange?.(e.target.value), disabled: isDisabled, required: isRequired, name: name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, children: [placeholder ? _jsx("option", { value: "", children: placeholder }) : null, options.map((option) => (_jsx("option", { value: option.value, disabled: option.isDisabled, children: option.label }, option.value)))] }), help ? (_jsx("span", { id: helpId, className: "ds-field__help", children: help })) : null, error ? (_jsx("span", { id: errorId, className: "ds-field__error", children: error })) : null] }));
}
