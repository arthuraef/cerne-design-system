import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from 'react-aria-components';
export function CerneButton({ variant = 'primary', size = 'md', isLoading = false, isDisabled = false, type = 'button', onPress, leadingIcon, trailingIcon, children, }) {
    return (_jsxs(Button, { type: type, className: `ds-button ds-button--${variant}${size !== 'md' ? ` ds-button--${size}` : ''}`, isDisabled: isDisabled, 
        /* isPending é o loading do Aria: mantém foco, bloqueia ativação e
           expõe data-pending. aria-busy do contrato não passa pelo Aria. */
        isPending: isLoading, onPress: () => {
            if (!isLoading)
                onPress?.();
        }, children: [isLoading ? _jsx("span", { className: "ds-button__spinner", "aria-hidden": "true" }) : null, leadingIcon ? _jsx("span", { "aria-hidden": "true", children: leadingIcon }) : null, children, trailingIcon ? _jsx("span", { "aria-hidden": "true", children: trailingIcon }) : null] }));
}
