import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Button, Dialog, DialogTrigger, Heading, Modal, ModalOverlay, } from 'react-aria-components';
export function CerneDialog({ triggerLabel, triggerVariant = 'primary', title, text, cancelLabel, confirmLabel, danger = false, adaptive = false, isOpen, onOpenChange, onConfirm, children, }) {
    return (_jsxs(DialogTrigger, { isOpen: isOpen, onOpenChange: onOpenChange, children: [triggerLabel ? (_jsx(Button, { className: `ds-button ds-button--${triggerVariant}`, children: triggerLabel })) : null, _jsx(ModalOverlay, { className: `ds-dialog-overlay${adaptive ? ' ds-dialog-overlay--adaptive' : ''}`, isDismissable: false, children: _jsx(Modal, { className: `ds-dialog${adaptive ? ' ds-dialog--adaptive' : ''}`, children: _jsx(Dialog, { role: "alertdialog", children: ({ close }) => (_jsxs(_Fragment, { children: [_jsx(Heading, { slot: "title", className: "ds-dialog__title", children: title }), _jsx("p", { className: "ds-dialog__text", children: text }), children, _jsxs("div", { className: "ds-dialog__actions", children: [_jsx(Button, { autoFocus: true, className: "ds-button ds-button--secondary", onPress: close, children: cancelLabel }), _jsx(Button, { className: `ds-button ds-button--${danger ? 'danger' : 'primary'}`, onPress: () => {
                                                onConfirm?.();
                                                close();
                                            }, children: confirmLabel })] })] })) }) }) })] }));
}
