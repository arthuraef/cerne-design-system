import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneSidebar({ sections, ariaLabel = 'Navegação lateral', searchTrigger, headingLevel = 3 }) {
    const H = (`h${headingLevel}`);
    return _jsxs("nav", { className: "ds-sidebar", "aria-label": ariaLabel, children: [searchTrigger, sections.map((s, i) => _jsxs("div", { children: [_jsx(H, { className: "ds-sidebar__section-title", children: s.title }), s.items.length ? s.items.map((item, j) => _jsx("a", { className: "ds-sidebar__item", href: item.href, "aria-current": item.current ? 'page' : undefined, children: item.label }, j))
                        : _jsx("p", { className: "ds-sidebar__empty", children: s.emptyText ?? 'Em curadoria…' })] }, i))] });
}
