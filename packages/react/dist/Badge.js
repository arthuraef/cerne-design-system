import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneBadge({ variant = 'neutral', withDot = false, children }) {
    return (_jsxs("span", { className: `ds-badge ds-badge--${variant}`, children: [withDot ? _jsx("span", { className: "ds-badge__dot", "aria-hidden": "true" }) : null, children] }));
}
