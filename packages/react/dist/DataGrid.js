import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { Button, Cell, Column, Row, Table, TableBody, TableHeader } from 'react-aria-components';
export function CerneDataGrid({ caption, columns, rows, pageSize = 10, selectable = true, onSelectionChange, emptyText = 'Nenhum registro.' }) {
    const [page, setPage] = useState(0);
    const [sort, setSort] = useState(undefined);
    const [selected, setSelected] = useState(new Set());
    const sorted = useMemo(() => {
        if (!sort)
            return rows;
        const col = columns.find((c) => c.id === String(sort.column));
        if (!col)
            return rows;
        const val = (r) => col.sortValue?.(r) ?? String(col.render(r) ?? '');
        return [...rows].sort((a, b) => {
            const [x, y] = [val(a), val(b)];
            const cmp = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR');
            return sort.direction === 'descending' ? -cmp : cmp;
        });
    }, [rows, columns, sort]);
    const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
    const safePage = Math.min(page, pages - 1);
    const pageRows = sorted.slice(safePage * pageSize, safePage * pageSize + pageSize);
    const selectedCount = selected === 'all' ? rows.length : selected.size;
    return (_jsxs("div", { className: "ds-data-grid", children: [_jsx("div", { className: "ds-data-grid__toolbar", children: _jsx("span", { className: "ds-data-grid__status", role: "status", children: selectable ? `${selectedCount} de ${rows.length} selecionados` : `${rows.length} registros` }) }), _jsxs(Table, { className: "ds-data-grid__table", "aria-label": caption, selectionMode: selectable ? 'multiple' : 'none', selectedKeys: selected, onSelectionChange: (keys) => {
                    setSelected(keys);
                    onSelectionChange?.(keys === 'all' ? rows.map((r) => r.id) : [...keys].map(String));
                }, sortDescriptor: sort, onSortChange: setSort, children: [_jsx(TableHeader, { children: columns.map((c) => (_jsx(Column, { id: c.id, isRowHeader: c.isRowHeader, allowsSorting: c.allowsSorting, children: c.label }, c.id))) }), _jsx(TableBody, { items: pageRows, renderEmptyState: () => _jsx("div", { className: "ds-data-grid__empty", children: emptyText }), children: (row) => (_jsx(Row, { id: row.id, className: selected !== 'all' && selected.has(row.id) ? 'ds-data-grid__row--selected' : undefined, children: columns.map((c) => _jsx(Cell, { children: c.render(row) }, c.id)) })) })] }), _jsxs("div", { className: "ds-data-grid__pagination", children: [_jsx(Button, { className: "ds-button ds-button--ghost ds-data-grid__page-button", isDisabled: safePage === 0, onPress: () => setPage(safePage - 1), children: "Anterior" }), _jsxs("span", { className: "ds-data-grid__page-info", role: "status", children: ["P\u00E1gina ", safePage + 1, " de ", pages, " \u00B7 ", rows.length, " registros"] }), _jsx(Button, { className: "ds-button ds-button--ghost ds-data-grid__page-button", isDisabled: safePage >= pages - 1, onPress: () => setPage(safePage + 1), children: "Pr\u00F3xima" })] })] }));
}
