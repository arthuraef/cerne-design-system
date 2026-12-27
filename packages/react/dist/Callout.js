import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneCallout({ variant = 'info', title, source, children }) {
    const cls = `ds-callout${variant === 'warning' ? ' ds-callout--warning' : ''}`;
    if (variant === 'quote')
        return _jsxs("blockquote", { className: cls, children: [title ? _jsx("p", { className: "ds-callout__title", children: title }) : null, children, source ? _jsx("footer", { children: source }) : null] });
    return _jsxs("aside", { className: cls, children: [title ? _jsx("p", { className: "ds-callout__title", children: title }) : null, children] });
}
