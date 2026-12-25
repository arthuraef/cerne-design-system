import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const presenceLabel = { online: 'online', away: 'ausente', busy: 'ocupado', offline: 'offline' };
/**
 * Hash FNV-1a do nome normalizado (minúsculas, sem acentos, espaços
 * colapsados) módulo 8, +1. Mesmo nome = mesma cor em qualquer
 * plataforma; o JS do core usa o algoritmo idêntico.
 */
export function avatarIdentityIndex(name) {
    const normalized = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
    let hash = 0x811c9dc5;
    for (const ch of normalized) {
        hash ^= ch.codePointAt(0) ?? 0;
        hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return (hash % 8) + 1;
}
function deriveInitials(name) { return name.trim().split(/\s+/).slice(0, 2).map(p => p[0]?.toUpperCase()).join(''); }
export function CerneAvatar({ name, src, initials, size = 'md', shape = 'person', presence, decorative = false }) {
    // Foto que falha cai para iniciais sobre a cor de identidade do nome.
    const [failedSrc, setFailedSrc] = useState(undefined);
    const showPhoto = src !== undefined && failedSrc !== src;
    const cls = `ds-avatar${size !== 'md' ? ` ds-avatar--${size}` : ''}${shape === 'team' ? ' ds-avatar--team' : ''}${showPhoto ? '' : ` ds-avatar--identity-${avatarIdentityIndex(name)}`}`;
    const inner = showPhoto ? _jsx("img", { src: src, alt: "", onError: () => setFailedSrc(src), style: { width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' } }) : (initials ?? deriveInitials(name));
    const avatar = decorative ? _jsx("span", { className: cls, "aria-hidden": "true", children: inner }) : _jsx("span", { className: cls, role: "img", "aria-label": name, children: inner });
    if (!presence)
        return avatar;
    return _jsxs("span", { className: "ds-avatar-wrap", children: [decorative ? avatar : _jsx("span", { className: cls, "aria-hidden": "true", children: inner }), _jsx("span", { className: `ds-avatar__presence ds-avatar__presence--${presence}`, "aria-hidden": "true" }), _jsxs("span", { className: "ds-visually-hidden", children: [name, ", ", presenceLabel[presence]] })] });
}
export function CerneAvatarGroup({ names, max = 4, size = 'md', shape = 'person' }) {
    const shown = names.slice(0, max);
    const overflow = names.length - shown.length;
    const label = overflow > 0 ? `${shown.join(', ')} e mais ${overflow} ${overflow === 1 ? 'pessoa' : 'pessoas'}` : names.join(', ');
    return _jsxs("span", { className: "ds-avatar-group", role: "img", "aria-label": label, children: [shown.map(n => _jsx(CerneAvatar, { name: n, size: size, shape: shape, decorative: true }, n)), overflow > 0 ? _jsxs("span", { className: `ds-avatar ds-avatar--overflow${size !== 'md' ? ` ds-avatar--${size}` : ''}${shape === 'team' ? ' ds-avatar--team' : ''}`, "aria-hidden": "true", children: ["+", overflow] }) : null] });
}
