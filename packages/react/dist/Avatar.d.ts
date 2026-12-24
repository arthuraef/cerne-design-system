import { type ReactNode } from 'react';
/** Avatar (avatar.md): foto ou iniciais, nome acessível, presença em texto. */
export type CernePresence = 'online' | 'away' | 'busy' | 'offline';
export interface CerneAvatarProps {
    name: string;
    src?: string;
    initials?: string;
    size?: 'sm' | 'md' | 'lg';
    presence?: CernePresence;
    decorative?: boolean;
}
export declare function CerneAvatar({ name, src, initials, size, presence, decorative }: CerneAvatarProps): import("react").JSX.Element;
export interface CerneAvatarGroupProps {
    names: string[];
    max?: number;
    size?: 'sm' | 'md' | 'lg';
    children?: ReactNode;
}
export declare function CerneAvatarGroup({ names, max, size }: CerneAvatarGroupProps): import("react").JSX.Element;
