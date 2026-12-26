import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneFooter({ tagline, links = [], navLabel = 'Rodapé', logo, logoHref, columns = [], children, }) {
    const brand = logo || tagline ? (_jsxs("div", { className: "ds-footer__brand", children: [logo
                ? (logoHref
                    ? _jsx("a", { className: "ds-footer__logo", href: logoHref, children: logo })
                    : _jsx("span", { className: "ds-footer__logo", children: logo }))
                : null, tagline ? _jsx("p", { className: "ds-footer__tagline", children: tagline }) : null] })) : null;
    const nav = links.length ? (_jsx("nav", { className: "ds-footer__nav", "aria-label": navLabel, children: links.map((l, i) => _jsx("a", { href: l.href, children: l.label }, i)) })) : null;
    if (columns.length) {
        return (_jsxs("footer", { className: "ds-footer ds-footer--sitemap", children: [brand, _jsx("div", { className: "ds-footer__columns", children: columns.map((column) => (_jsxs("nav", { className: "ds-footer__column", "aria-label": column.title, children: [_jsx("h2", { className: "ds-footer__column-title", children: column.title }), _jsx("ul", { children: column.links.map((l, i) => (_jsx("li", { children: _jsx("a", { href: l.href, children: l.label }) }, i))) })] }, column.title))) }), _jsxs("div", { className: "ds-footer__bottom", children: [nav, children] })] }));
    }
    return (_jsxs("footer", { className: "ds-footer", children: [brand, nav, children] }));
}
