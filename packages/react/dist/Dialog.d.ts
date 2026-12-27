import type { ReactNode } from 'react';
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
export declare function CerneDialog({ triggerLabel, triggerVariant, title, text, cancelLabel, confirmLabel, danger, adaptive, isOpen, onOpenChange, onConfirm, children, }: CerneDialogProps): import("react").JSX.Element;
