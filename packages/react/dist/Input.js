import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FieldError, Input, Label, Text, TextField } from 'react-aria-components';
export function CerneInput({ label, variant = 'default', type = 'text', value, defaultValue, onChange, help, error, placeholder, autoComplete, isDisabled = false, isRequired = false, name, }) {
    return (_jsxs(TextField, { className: `ds-field ds-field--input${variant !== 'default' ? ` ds-field--${variant}` : ''}`, type: type, value: value, defaultValue: defaultValue, onChange: onChange, isDisabled: isDisabled, isRequired: isRequired, isInvalid: Boolean(error), name: name, autoComplete: autoComplete, children: [_jsx(Label, { className: "ds-field__label", children: label }), _jsx(Input, { className: "ds-input", placeholder: placeholder }), help ? (_jsx(Text, { slot: "description", className: "ds-field__help", children: help })) : null, error ? _jsx(FieldError, { className: "ds-field__error", children: error }) : null] }));
}
