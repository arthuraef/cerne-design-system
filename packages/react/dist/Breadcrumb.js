import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneBreadcrumb({ items, ariaLabel = 'Trilha de navegação' }) {
    return _jsx("nav", { "aria-label": ariaLabel, children: _jsx("ol", { className: "ds-breadcrumb__list", children: items.map((item, i) => {
                const current = i === items.length - 1;
                return _jsxs("li", { className: "ds-breadcrumb__item", children: [i > 0 ? _jsx("span", { className: "ds-breadcrumb__separator", "aria-hidden": "true", children: "\u203A" }) : null, current || !item.href ? _jsx("span", { className: "ds-breadcrumb__current", "aria-current": current ? 'page' : undefined, children: item.label }) : _jsx("a", { className: "ds-breadcrumb__link", href: item.href, children: item.label })] }, i);
            }) }) });
}
