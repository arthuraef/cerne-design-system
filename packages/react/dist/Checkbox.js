import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Checkbox } from 'react-aria-components';
export function CerneCheckbox({ isSelected, defaultSelected, isIndeterminate = false, isDisabled = false, onChange, help, children, }) {
    return (_jsxs(Checkbox, { className: "ds-checkbox", isSelected: isSelected, defaultSelected: defaultSelected, isIndeterminate: isIndeterminate, isDisabled: isDisabled, onChange: onChange, children: [_jsx("span", { className: "ds-checkbox__box", "aria-hidden": "true" }), _jsxs("span", { children: [_jsx("span", { className: "ds-checkbox__label", children: children }), help ? (_jsxs(_Fragment, { children: [_jsx("br", {}), _jsx("span", { className: "ds-checkbox__help", children: help })] })) : null] })] }));
}
