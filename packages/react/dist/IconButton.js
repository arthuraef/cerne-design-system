import { jsx as _jsx } from "react/jsx-runtime";
import { Button, Link, ToggleButton } from 'react-aria-components';
export function CerneIconButton({ label, bordered = false, size = 'md', isDisabled = false, isPressed, onPressedChange, href, onPress, children, }) {
    const className = `ds-icon-button${bordered ? ' ds-icon-button--bordered' : ''}${size === 'sm' ? ' ds-icon-button--sm' : ''}`;
    const icon = _jsx("span", { "aria-hidden": "true", children: children });
    if (href) {
        return (_jsx(Link, { className: className, href: href, "aria-label": label, isDisabled: isDisabled, children: icon }));
    }
    if (isPressed !== undefined) {
        return (_jsx(ToggleButton, { className: className, "aria-label": label, isDisabled: isDisabled, isSelected: isPressed, onChange: onPressedChange, onPress: onPress, children: icon }));
    }
    return (_jsx(Button, { className: className, "aria-label": label, isDisabled: isDisabled, onPress: onPress, children: icon }));
}
