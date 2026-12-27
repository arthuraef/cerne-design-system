import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Switch } from 'react-aria-components';
export function CerneSwitch({ isSelected, defaultSelected, isDisabled = false, onChange, help, children, }) {
    return (_jsxs(Switch, { className: "ds-switch", isSelected: isSelected, defaultSelected: defaultSelected, isDisabled: isDisabled, onChange: onChange, children: [_jsx("span", { className: "ds-switch__track", "aria-hidden": "true" }), _jsxs("span", { children: [_jsx("span", { className: "ds-switch__label", children: children }), help ? (_jsxs(_Fragment, { children: [_jsx("br", {}), _jsx("span", { className: "ds-switch__help", children: help })] })) : null] })] }));
}
