import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, ToggleButton } from 'react-aria-components';
export function CerneTag({ href, isPressed, onPressedChange, onRemove, children }) {
    if (onRemove) {
        const name = typeof children === 'string' ? children : 'categoria';
        return (_jsxs("span", { className: "ds-tag", children: [children, _jsx("button", { type: "button", className: "ds-tag__remove", "aria-label": `Remover ${name}`, onClick: onRemove, children: _jsx("span", { "aria-hidden": "true", children: "\u00D7" }) })] }));
    }
    if (isPressed !== undefined) {
        return (_jsx(ToggleButton, { className: "ds-tag", isSelected: isPressed, onChange: onPressedChange, children: children }));
    }
    if (href) {
        return (_jsx(Link, { className: "ds-tag", href: href, children: children }));
    }
    return _jsx("span", { className: "ds-tag", children: children });
}
