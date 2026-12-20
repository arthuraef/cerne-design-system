import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Button, Cell, Column, Row, Table, TableBody, TableHeader } from 'react-aria-components';
import type { Selection, SortDescriptor } from 'react-aria-components';

/** DataGrid (data-grid.md): Table do Aria (grade, seleção, aria-sort)
 * composta com toolbar de seleção e paginação do núcleo — edição de
 * célula não existe no Aria nem no contrato; fica fora, documentado. */
export interface CerneDataGridColumn<RowT> {
  id: string;
  label: string;
  isRowHeader?: boolean;
  allowsSorting?: boolean;
  render: (row: RowT) => ReactNode;
  sortValue?: (row: RowT) => string | number;
}
export interface CerneDataGridProps<RowT extends { id: string }> {
  caption: string;
  columns: CerneDataGridColumn<RowT>[];
  rows: RowT[];
  pageSize?: number;
  /** Sem seleção = somente leitura (ordenar e paginar). */
  selectable?: boolean;
  onSelectionChange?: (ids: string[]) => void;
  emptyText?: string;
}
export function CerneDataGrid<RowT extends { id: string }>({ caption, columns, rows, pageSize = 10, selectable = true, onSelectionChange, emptyText = 'Nenhum registro.' }: CerneDataGridProps<RowT>) {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<SortDescriptor | undefined>(undefined);
  const [selected, setSelected] = useState<Selection>(new Set());
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.id === String(sort.column));
    if (!col) return rows;
    const val = (r: RowT) => col.sortValue?.(r) ?? String(col.render(r) ?? '');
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
  return (
    <div className="ds-data-grid">
      <div className="ds-data-grid__toolbar">
        <span className="ds-data-grid__status" role="status">
          {selectable ? `${selectedCount} de ${rows.length} selecionados` : `${rows.length} registros`}
        </span>
      </div>
      <Table
        className="ds-data-grid__table"
        aria-label={caption}
        selectionMode={selectable ? 'multiple' : 'none'}
        selectedKeys={selected}
        onSelectionChange={(keys) => {
          setSelected(keys);
          onSelectionChange?.(keys === 'all' ? rows.map((r) => r.id) : [...keys].map(String));
        }}
        sortDescriptor={sort}
        onSortChange={setSort}
      >
        <TableHeader>
          {columns.map((c) => (
            <Column key={c.id} id={c.id} isRowHeader={c.isRowHeader} allowsSorting={c.allowsSorting}>{c.label}</Column>
          ))}
        </TableHeader>
        <TableBody items={pageRows} renderEmptyState={() => <div className="ds-data-grid__empty">{emptyText}</div>}>
          {(row) => (
            <Row id={row.id} className={selected !== 'all' && selected.has(row.id) ? 'ds-data-grid__row--selected' : undefined}>
              {columns.map((c) => <Cell key={c.id}>{c.render(row)}</Cell>)}
            </Row>
          )}
        </TableBody>
      </Table>
      <div className="ds-data-grid__pagination">
        <Button className="ds-button ds-button--ghost ds-data-grid__page-button" isDisabled={safePage === 0} onPress={() => setPage(safePage - 1)}>Anterior</Button>
        <span className="ds-data-grid__page-info" role="status">Página {safePage + 1} de {pages} · {rows.length} registros</span>
        <Button className="ds-button ds-button--ghost ds-data-grid__page-button" isDisabled={safePage >= pages - 1} onPress={() => setPage(safePage + 1)}>Próxima</Button>
      </div>
    </div>
  );
}
