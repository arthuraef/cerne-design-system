import type { ReactNode } from 'react';
import { Button, Dialog, DialogTrigger, Heading, Modal, ModalOverlay } from 'react-aria-components';

/** Drawer (drawer.md): Modal do Aria ancorado na lateral — Esc fecha,
 * foco preso, retorno de foco e clique no véu fecha (contrato do Drawer,
 * diferente do Dialog de confirmação). Título nomeia o painel. */
export interface CerneDrawerProps {
  title: string;
  side?: 'right' | 'left';
  triggerLabel?: string;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  actions?: ReactNode;
  children: ReactNode;
}
export function CerneDrawer({ title, side = 'right', triggerLabel, isOpen, onOpenChange, actions, children }: CerneDrawerProps) {
  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      {triggerLabel ? <Button className="ds-button ds-button--secondary">{triggerLabel}</Button> : null}
      <ModalOverlay className="ds-drawer-overlay" isDismissable>
        <Modal className={`ds-drawer${side === 'left' ? ' ds-drawer--left' : ''}`}>
          <Dialog aria-label={title}>
            {({ close }) => (
              <>
                <div className="ds-drawer__head">
                  <Heading slot="title" className="ds-drawer__title">{title}</Heading>
                  <Button className="ds-drawer__close ds-icon-button" aria-label="Fechar painel" onPress={close}>✕</Button>
                </div>
                <div className="ds-drawer__body">{children}</div>
                {actions ? <div className="ds-drawer__actions">{actions}</div> : null}
              </>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  );
}
