import type { ReactNode } from 'react';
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
export interface CerneDataGridProps<RowT extends {
    id: string;
}> {
    caption: string;
    columns: CerneDataGridColumn<RowT>[];
    rows: RowT[];
    pageSize?: number;
    /** Sem seleção = somente leitura (ordenar e paginar). */
    selectable?: boolean;
    onSelectionChange?: (ids: string[]) => void;
    emptyText?: string;
}
export declare function CerneDataGrid<RowT extends {
    id: string;
}>({ caption, columns, rows, pageSize, selectable, onSelectionChange, emptyText }: CerneDataGridProps<RowT>): import("react").JSX.Element;
