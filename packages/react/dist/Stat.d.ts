import type { ReactNode } from 'react';
/** Stat (stat.md): valor e rótulo lidos juntos, sem cor semântica sozinha. */
export interface CerneStatProps {
    value: ReactNode;
    label: ReactNode;
}
export declare function CerneStat({ value, label }: CerneStatProps): import("react").JSX.Element;
export declare function CerneStatRow({ stats }: {
    stats: CerneStatProps[];
}): import("react").JSX.Element;
