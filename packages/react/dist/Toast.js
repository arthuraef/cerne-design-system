import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const variantName = { success: 'sucesso', warning: 'aviso', error: 'erro', info: 'informativo' };
export function CerneToast({ variant = 'info', title, text, icon, onDismiss, dismissLabel }) {
    return _jsxs("div", { className: `ds-toast ds-toast--${variant}`, role: variant === 'error' ? 'alert' : 'status', children: [icon ? _jsx("span", { className: "ds-toast__icon", "aria-hidden": "true", children: icon }) : null, _jsxs("p", { className: "ds-toast__text", children: [title ? _jsxs("strong", { children: [title, " "] }) : null, text] }), onDismiss ? _jsxs("button", { type: "button", className: "ds-toast__dismiss", "aria-label": dismissLabel ?? `Dispensar aviso de ${variantName[variant]}`, onClick: onDismiss, children: [_jsx("span", { "aria-hidden": "true", children: "\u2715" }), " Fechar"] }) : null] });
}
export function CerneToastRegion({ children }) {
    return _jsx("div", { className: "ds-toast-region", "aria-live": "polite", children: children });
}
