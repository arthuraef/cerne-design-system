import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
export function CerneTable({ caption, columns, rows, rowHeaderId, density = 'default', zebra = false, emptyText = 'Nenhum registro.' }) {
    const [sort, setSort] = useState(null);
    const sorted = useMemo(() => {
        if (!sort)
            return rows;
        const col = columns.find(c => c.id === sort.id);
        if (!col)
            return rows;
        const val = (r) => col.sortValue ? col.sortValue(r) : String(r[col.id] ?? '');
        return [...rows].sort((a, b) => { const va = val(a), vb = val(b); const cmp = typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb), 'pt-BR'); return sort.dir === 'asc' ? cmp : -cmp; });
    }, [rows, columns, sort]);
    const cls = `ds-table${density !== 'default' ? ` ds-table--${density}` : ''}${zebra ? ' ds-table--zebra' : ''}`;
    return _jsx("div", { className: "ds-table-wrap", tabIndex: 0, role: "region", "aria-label": typeof caption === 'string' ? `${caption}, tabela rolável` : 'Tabela rolável', children: _jsxs("table", { className: cls, children: [_jsx("caption", { children: caption }), _jsx("thead", { children: _jsx("tr", { children: columns.map(col => (_jsx("th", { scope: "col", className: col.numeric ? 'ds-table__numeric' : undefined, "aria-sort": sort?.id === col.id ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined, children: col.sortable ? _jsxs("button", { type: "button", className: "ds-table__sort", onClick: () => setSort(s => s?.id === col.id ? { id: col.id, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { id: col.id, dir: 'asc' }), children: [col.label, _jsx("span", { className: "ds-table__sort-icon", "aria-hidden": "true", children: sort?.id === col.id ? (sort.dir === 'asc' ? '↑' : '↓') : '↕' })] }) : col.label }, col.id))) }) }), _jsx("tbody", { children: sorted.length === 0 ? _jsx("tr", { children: _jsx("td", { className: "ds-table__empty", colSpan: columns.length, children: emptyText }) }) :
                        sorted.map((row, i) => _jsx("tr", { children: columns.map(col => col.id === rowHeaderId
                                ? _jsx("th", { scope: "row", className: col.numeric ? 'ds-table__numeric' : undefined, children: row[col.id] }, col.id)
                                : _jsx("td", { className: col.numeric ? 'ds-table__numeric' : undefined, children: row[col.id] }, col.id)) }, i)) })] }) });
}
