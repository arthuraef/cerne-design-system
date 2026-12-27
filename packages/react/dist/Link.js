import { jsx as _jsx } from "react/jsx-runtime";
import { Link } from 'react-aria-components';
export function CerneLink({ href, isExternal = false, isPending = false, pendingExplanation = 'Conceito em catalogação', children, }) {
    if (isPending || !href) {
        return (_jsx("span", { className: "ds-link ds-link--pending", title: pendingExplanation, children: children }));
    }
    return (_jsx(Link, { className: `ds-link${isExternal ? ' ds-link--external' : ''}`, href: href, ...(isExternal
            ? {
                target: '_blank',
                rel: 'noreferrer',
                'aria-label': `${typeof children === 'string' ? children : ''} (abre em nova guia)`.trim(),
            }
            : {}), children: children }));
}
