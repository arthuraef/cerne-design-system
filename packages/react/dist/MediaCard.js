import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneMediaCard({ href, title, eyebrow, text, tags = [], media, variant = 'default', tagsAsText = false }) {
    const cls = `ds-media-card${variant !== 'default' ? ` ds-media-card--${variant}` : ''}`;
    return _jsxs("a", { className: cls, href: href, children: [media ? _jsx("span", { className: "ds-media-card__media", "aria-hidden": "true", children: media }) : null, _jsxs("span", { className: "ds-media-card__body", children: [eyebrow ? _jsx("span", { className: "ds-media-card__eyebrow", children: eyebrow }) : null, _jsx("span", { className: "ds-media-card__title", children: title }), text ? _jsx("span", { className: "ds-media-card__text", children: text }) : null, tags.length ? (tagsAsText ? _jsx("span", { className: "ds-media-card__tags-text", children: tags.join(' · ') })
                        : _jsx("span", { className: "ds-media-card__tags", children: tags.map(t => _jsx("span", { className: "ds-tag", children: t }, t)) })) : null] })] });
}
