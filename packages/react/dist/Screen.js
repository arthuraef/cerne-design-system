import { jsx as _jsx } from "react/jsx-runtime";
export function CerneScreen({ preset, children, className }) {
    return (_jsx("div", { className: `ds-screen ds-screen--${preset}${className ? ` ${className}` : ''}`, children: children }));
}
export function CerneScreenRegion({ region, children, className }) {
    return (_jsx("div", { className: `ds-screen__${region}${className ? ` ${className}` : ''}`, children: children }));
}
