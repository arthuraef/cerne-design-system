import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneSkeleton({ variant = 'text', statusLabel = 'Carregando…', lines = 1 }) {
    const blocks = Array.from({ length: Math.max(1, lines) }, (_, i) => (_jsx("div", { "aria-hidden": "true", className: `ds-skeleton ds-skeleton--${variant}` }, i)));
    return (_jsxs("div", { className: "ds-skeleton-group", role: "status", "aria-label": statusLabel, children: [blocks, _jsx("span", { className: "ds-visually-hidden", children: statusLabel })] }));
}
