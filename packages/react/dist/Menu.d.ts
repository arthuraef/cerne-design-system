/**
 * Menu do Cerne (contrato: apps/docs/src/content/componentes/menu.md).
 *
 * Comportamento: React Aria — setas percorrem, Home/End, typeahead, Esc
 * fecha e devolve o foco, clique fora fecha, aria-haspopup/aria-expanded e
 * aria-checked no item selecionado (variante escolha/idioma).
 * Visual: classes ds-menu__* e tokens do núcleo CSS/HTML.
 */
export interface CerneMenuItem {
    id: string;
    label: string;
    /** Texto secundário opcional, ex.: código do idioma. */
    description?: string;
    isDisabled?: boolean;
}
export interface CerneMenuProps {
    /** Nome do botão pelo contexto: "Idioma", "Opções". */
    label: string;
    items: CerneMenuItem[];
    /** Sem seleção = variante ações. Com selectedId = escolha/idioma. */
    selectedId?: string;
    /**
     * Adaptativo por contexto: no compacto (<640px) a seleção abre como
     * folha ancorada na base da tela; nas demais faixas, menu ancorado.
     * Teclado, Esc e aria-checked não mudam.
     */
    adaptive?: boolean;
    onAction?: (id: string) => void;
    onSelectionChange?: (id: string) => void;
}
export declare function CerneMenu({ label, items, selectedId, adaptive, onAction, onSelectionChange, }: CerneMenuProps): import("react").JSX.Element;
