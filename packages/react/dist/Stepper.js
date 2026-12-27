import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function CerneStepper({ steps, current, orientation = 'horizontal', ariaLabel = 'Etapas' }) {
    return (_jsx("ol", { className: `ds-stepper${orientation === 'vertical' ? ' ds-stepper--vertical' : ''}`, "aria-label": ariaLabel, children: steps.map((step, i) => {
            const state = i < current ? 'completed' : i === current ? 'current' : 'future';
            return (_jsxs("li", { className: `ds-stepper__step${state !== 'future' ? ` ds-stepper__step--${state}` : ''}`, "aria-current": state === 'current' ? 'step' : undefined, children: [_jsx("span", { className: "ds-stepper__marker", "aria-hidden": "true", children: state === 'completed' ? '✓' : i + 1 }), _jsxs("span", { className: "ds-stepper__body", children: [_jsxs("span", { className: "ds-stepper__label", children: [step.label, state === 'completed' ? _jsx("span", { className: "ds-visually-hidden", children: " (conclu\u00EDda)" }) : null] }), step.description ? _jsx("span", { className: "ds-stepper__description", children: step.description }) : null] })] }, step.label));
        }) }));
}
