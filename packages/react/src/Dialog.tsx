import type { ReactNode } from 'react';
import {
  Button,
  Dialog,
  DialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';

/**
 * Dialog do Cerne (contrato: apps/docs/src/content/componentes/dialog.md).
 *
 * Comportamento: React Aria — foco preso, Esc fecha sem confirmar, clique
 * fora não fecha (isDismissable=false), retorno de foco à origem e
 * aria-labelledby/aria-describedby automáticos via Heading + descrição.
 * Visual: classes ds-* e tokens do núcleo CSS/HTML, sem valor bruto.
 */
export interface CerneDialogProps {
  /** Rótulo do botão que abre. Omita se controlar isOpen por fora. */
  triggerLabel?: string;
  triggerVariant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** A decisão em forma de pergunta ou afirmação. */
  title: string;
  /** Consequência e reversibilidade, em texto. */
  text: string;
  /** Ação segura. Recebe o foco inicial. Ex.: "Manter projeto". */
  cancelLabel: string;
  /** Verbo da decisão. Nunca "OK" ou "Sim". Ex.: "Excluir". */
  confirmLabel: string;
  /** Confirmação destrutiva usa a variante danger do Button. */
  danger?: boolean;
  /**
   * Adaptativo por contexto: no compacto (<640px) a decisão vira tela
   * cheia com ações empilhadas; nas demais faixas, dialog centrado.
   * Semântica, Esc e foco inicial na ação segura não mudam.
   */
  adaptive?: boolean;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Só é chamado ao confirmar. Esc/cancelar nunca chamam. */
  onConfirm?: () => void;
  children?: ReactNode;
}

export function CerneDialog({
  triggerLabel,
  triggerVariant = 'primary',
  title,
  text,
  cancelLabel,
  confirmLabel,
  danger = false,
  adaptive = false,
  isOpen,
  onOpenChange,
  onConfirm,
  children,
}: CerneDialogProps) {
  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      {triggerLabel ? (
        <Button className={`ds-button ds-button--${triggerVariant}`}>
          {triggerLabel}
        </Button>
      ) : null}
      <ModalOverlay className={`ds-dialog-overlay${adaptive ? ' ds-dialog-overlay--adaptive' : ''}`} isDismissable={false}>
        <Modal className={`ds-dialog${adaptive ? ' ds-dialog--adaptive' : ''}`}>
          <Dialog role="alertdialog">
            {({ close }) => (
              <>
                <Heading slot="title" className="ds-dialog__title">
                  {title}
                </Heading>
                <p className="ds-dialog__text">{text}</p>
                {children}
                <div className="ds-dialog__actions">
                  {/* Foco inicial na ação segura (contrato, confirmação destrutiva). */}
                  <Button
                    autoFocus
                    className="ds-button ds-button--secondary"
                    onPress={close}
                  >
                    {cancelLabel}
                  </Button>
                  <Button
                    className={`ds-button ds-button--${danger ? 'danger' : 'primary'}`}
                    onPress={() => {
                      onConfirm?.();
                      close();
                    }}
                  >
                    {confirmLabel}
                  </Button>
                </div>
              </>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  );
}
