/** TreeView (tree-view.md): Tree do Aria — roving tabindex, setas,
 * expandir/recolher, typeahead e aria-expanded/selected da primitiva. */
export interface CerneTreeNode {
    id: string;
    label: string;
    children?: CerneTreeNode[];
    isDisabled?: boolean;
}
export interface CerneTreeViewProps {
    ariaLabel: string;
    items: CerneTreeNode[];
    defaultExpandedKeys?: string[];
    selectedId?: string;
    onSelectionChange?: (id: string | null) => void;
}
export declare function CerneTreeView({ ariaLabel, items, defaultExpandedKeys, selectedId, onSelectionChange }: CerneTreeViewProps): import("react").JSX.Element;
