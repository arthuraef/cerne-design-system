import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneFigure({ caption, title, src, alt = '', children }) {
    return _jsxs("figure", { className: "ds-figure", children: [title ? _jsx("p", { className: "ds-figure__caption", children: _jsx("strong", { children: title }) }) : null, src ? _jsx("img", { src: src, alt: alt, style: { maxWidth: '100%', height: 'auto' } }) : children, _jsx("figcaption", { className: "ds-figure__caption", children: caption })] });
}
export function CerneFigureGallery({ children }) { return _jsx("div", { className: "ds-figure-gallery", children: children }); }
