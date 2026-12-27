import type { ReactNode } from 'react';
/** Timeline (timeline.md): lista ordenada, período em texto. */
export interface CerneTimelineItem {
    period: ReactNode;
    title: ReactNode;
    text?: ReactNode;
}
export declare function CerneTimeline({ items }: {
    items: CerneTimelineItem[];
}): import("react").JSX.Element;
