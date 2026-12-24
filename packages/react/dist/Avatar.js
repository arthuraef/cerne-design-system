import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const presenceLabel = { online: 'online', away: 'ausente', busy: 'ocupado', offline: 'offline' };
function deriveInitials(name) { return name.trim().split(/\s+/).slice(0, 2).map(p => p[0]?.toUpperCase()).join(''); }
export function CerneAvatar({ name, src, initials, size = 'md', presence, decorative = false }) {
    const cls = `ds-avatar${size !== 'md' ? ` ds-avatar--${size}` : ''}`;
    // Foto que falha cai para iniciais (contrato do Avatar), sem quebrar o círculo.
    const [failedSrc, setFailedSrc] = useState(undefined);
    const showPhoto = src !== undefined && failedSrc !== src;
    const inner = showPhoto ? _jsx("img", { src: src, alt: "", onError: () => setFailedSrc(src), style: { width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' } }) : (initials ?? deriveInitials(name));
    const avatar = decorative ? _jsx("span", { className: cls, "aria-hidden": "true", children: inner }) : _jsx("span", { className: cls, role: "img", "aria-label": name, children: inner });
    if (!presence)
        return avatar;
    return _jsxs("span", { className: "ds-avatar-wrap", children: [decorative ? avatar : _jsx("span", { className: cls, "aria-hidden": "true", children: inner }), _jsx("span", { className: `ds-avatar__presence ds-avatar__presence--${presence}`, "aria-hidden": "true" }), _jsxs("span", { className: "ds-visually-hidden", children: [name, ", ", presenceLabel[presence]] })] });
}
export function CerneAvatarGroup({ names, max = 3, size = 'md' }) {
    const shown = names.slice(0, max);
    const overflow = names.length - shown.length;
    const label = overflow > 0 ? `${shown.join(', ')} e mais ${overflow} ${overflow === 1 ? 'pessoa' : 'pessoas'}` : names.join(', ');
    return _jsxs("span", { className: "ds-avatar-group", role: "img", "aria-label": label, children: [shown.map(n => _jsx(CerneAvatar, { name: n, size: size, decorative: true }, n)), overflow > 0 ? _jsxs("span", { className: `ds-avatar ds-avatar--overflow${size !== 'md' ? ` ds-avatar--${size}` : ''}`, "aria-hidden": "true", children: ["+", overflow] }) : null] });
}
