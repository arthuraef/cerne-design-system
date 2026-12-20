import { Button, Tree, TreeItem, TreeItemContent } from 'react-aria-components';
import type { Key, Selection } from 'react-aria-components';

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
function renderNode(node: CerneTreeNode) {
  return (
    <TreeItem key={node.id} id={node.id} textValue={node.label} isDisabled={node.isDisabled} className="ds-tree-view__item">
      <TreeItemContent>
        {({ hasChildItems, isExpanded }) => (
          <span className="ds-tree-view__row">
            {hasChildItems ? (
              <Button slot="chevron" className="ds-tree-view__toggle" aria-label={isExpanded ? `Recolher ${node.label}` : `Expandir ${node.label}`}>{isExpanded ? '▾' : '▸'}</Button>
            ) : (
              <span aria-hidden="true" className="ds-tree-view__toggle ds-tree-view__toggle--leaf">▸</span>
            )}
            {node.label}
          </span>
        )}
      </TreeItemContent>
      {node.children?.map(renderNode)}
    </TreeItem>
  );
}
export function CerneTreeView({ ariaLabel, items, defaultExpandedKeys, selectedId, onSelectionChange }: CerneTreeViewProps) {
  return (
    <Tree
      className="ds-tree-view"
      aria-label={ariaLabel}
      selectionMode="single"
      defaultExpandedKeys={defaultExpandedKeys as Iterable<Key> | undefined}
      selectedKeys={selectedId ? [selectedId] : undefined}
      onSelectionChange={(keys: Selection) => {
        const [first] = keys === 'all' ? [] : [...keys];
        onSelectionChange?.(first === undefined ? null : String(first));
      }}
    >
      {items.map(renderNode)}
    </Tree>
  );
}
