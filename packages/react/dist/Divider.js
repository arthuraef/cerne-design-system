import { jsx as _jsx } from "react/jsx-runtime";
export function CerneDivider({ strong = false, decorative = false }) {
    const cls = `ds-divider${strong ? ' ds-divider--strong' : ''}`;
    return decorative ? _jsx("div", { className: cls, "aria-hidden": "true" }) : _jsx("hr", { className: cls });
}
