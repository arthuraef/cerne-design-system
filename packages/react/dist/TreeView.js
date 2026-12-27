import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Tree, TreeItem, TreeItemContent } from 'react-aria-components';
function renderNode(node) {
    return (_jsxs(TreeItem, { id: node.id, textValue: node.label, isDisabled: node.isDisabled, className: "ds-tree-view__item", children: [_jsx(TreeItemContent, { children: ({ hasChildItems, isExpanded }) => (_jsxs("span", { className: "ds-tree-view__row", children: [hasChildItems ? (_jsx(Button, { slot: "chevron", className: "ds-tree-view__toggle", "aria-label": isExpanded ? `Recolher ${node.label}` : `Expandir ${node.label}`, children: isExpanded ? '▾' : '▸' })) : (_jsx("span", { "aria-hidden": "true", className: "ds-tree-view__toggle ds-tree-view__toggle--leaf", children: "\u25B8" })), node.label] })) }), node.children?.map(renderNode)] }, node.id));
}
export function CerneTreeView({ ariaLabel, items, defaultExpandedKeys, selectedId, onSelectionChange }) {
    return (_jsx(Tree, { className: "ds-tree-view", "aria-label": ariaLabel, selectionMode: "single", defaultExpandedKeys: defaultExpandedKeys, selectedKeys: selectedId ? [selectedId] : undefined, onSelectionChange: (keys) => {
            const [first] = keys === 'all' ? [] : [...keys];
            onSelectionChange?.(first === undefined ? null : String(first));
        }, children: items.map(renderNode) }));
}
