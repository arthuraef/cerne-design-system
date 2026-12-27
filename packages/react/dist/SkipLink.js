import { jsx as _jsx } from "react/jsx-runtime";
export function CerneSkipLink({ href = '#conteudo', children = 'Pular para o conteúdo' }) {
    return _jsx("a", { className: "ds-skip-link", href: href, children: children });
}
