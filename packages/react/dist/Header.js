import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneHeader({ brand, brandHref = '/', links = [], actions, navLabel = 'Principal' }) {
    return _jsxs("header", { className: "ds-header", children: [_jsx("a", { className: "ds-header__brand", href: brandHref, children: brand }), _jsxs("nav", { className: "ds-header__nav", "aria-label": navLabel, children: [links.map((l, i) => _jsx("a", { className: "ds-header__link", href: l.href, "aria-current": l.current ? 'page' : undefined, children: l.label }, i)), actions] })] });
}
