import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function CerneCodeBlock({ code, language, copyable = false, description, diagram = false }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => { try {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
    catch {
        setCopied(false);
    } };
    return _jsxs("div", { className: "ds-code-block", children: [(language || copyable) ? _jsxs("div", { className: "ds-code-block__bar", children: [language ? _jsx("span", { children: language }) : _jsx("span", {}), copyable ? _jsx("button", { type: "button", className: "ds-button ds-button--ghost ds-button--sm", onClick: copy, children: copied ? 'Copiado' : 'Copiar' }) : null] }) : null, _jsx("pre", { role: diagram ? 'img' : undefined, "aria-label": diagram ? description : undefined, tabIndex: 0, children: _jsx("code", { children: code }) }), diagram && description ? _jsx("p", { className: "ds-visually-hidden", children: description }) : null, _jsx("span", { className: "ds-visually-hidden", role: "status", children: copied ? 'Copiado' : '' })] });
}
