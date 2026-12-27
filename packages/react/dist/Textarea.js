import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { FieldError, Label, Text, TextArea, TextField } from 'react-aria-components';
export function CerneTextarea({ label, value, defaultValue, onChange, help, error, placeholder, maxLength, rows, isDisabled = false, isRequired = false, name, }) {
    const counterId = useId();
    const [inner, setInner] = useState(defaultValue ?? '');
    const current = value ?? inner;
    return (_jsxs(TextField, { className: "ds-field ds-field--textarea", value: value, defaultValue: defaultValue, onChange: (v) => {
            setInner(v);
            onChange?.(v);
        }, isDisabled: isDisabled, isRequired: isRequired, isInvalid: Boolean(error), name: name, children: [_jsx(Label, { className: "ds-field__label", children: label }), _jsx(TextArea, { className: "ds-textarea", placeholder: placeholder, maxLength: maxLength, rows: rows, "aria-describedby": maxLength ? counterId : undefined }), help ? (_jsx(Text, { slot: "description", className: "ds-field__help", children: help })) : null, maxLength ? (_jsxs("span", { id: counterId, className: "ds-field__counter", children: [current.length, " de ", maxLength, " caracteres"] })) : null, error ? _jsx(FieldError, { className: "ds-field__error", children: error }) : null] }));
}
