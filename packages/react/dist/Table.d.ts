import { type ReactNode } from 'react';
/** Table (table.md): caption, scope, ordenação real com aria-sort, rolagem
 * responsiva focável. Semântica de tabela nativa, sem role=grid. */
export interface CerneTableColumn {
    id: string;
    label: ReactNode;
    numeric?: boolean;
    sortable?: boolean;
    sortValue?: (row: Record<string, ReactNode>) => string | number;
}
export interface CerneTableProps {
    caption: ReactNode;
    columns: CerneTableColumn[];
    rows: Record<string, ReactNode>[];
    rowHeaderId?: string;
    density?: 'compact' | 'default' | 'comfortable';
    zebra?: boolean;
    emptyText?: ReactNode;
}
export declare function CerneTable({ caption, columns, rows, rowHeaderId, density, zebra, emptyText }: CerneTableProps): import("react").JSX.Element;
