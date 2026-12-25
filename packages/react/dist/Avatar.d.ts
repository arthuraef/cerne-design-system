import { type ReactNode } from 'react';
/**
 * Avatar (avatar.md): foto ou duas iniciais sobre cor de identidade
 * escolhida por hash do nome; círculo para pessoa, quadrado arredondado
 * para equipe; presença em texto; pilha sobrepõe 30% e mostra +N
 * depois de quatro rostos. Tamanhos fixos 24/32/40/64px.
 */
export type CernePresence = 'online' | 'away' | 'busy' | 'offline';
export type CerneAvatarSize = 'xs' | 'sm' | 'md' | 'lg';
export type CerneAvatarShape = 'person' | 'team';
export interface CerneAvatarProps {
    name: string;
    src?: string;
    initials?: string;
    size?: CerneAvatarSize;
    shape?: CerneAvatarShape;
    presence?: CernePresence;
    decorative?: boolean;
}
/**
 * Hash FNV-1a do nome normalizado (minúsculas, sem acentos, espaços
 * colapsados) módulo 8, +1. Mesmo nome = mesma cor em qualquer
 * plataforma; o JS do core usa o algoritmo idêntico.
 */
export declare function avatarIdentityIndex(name: string): number;
export declare function CerneAvatar({ name, src, initials, size, shape, presence, decorative }: CerneAvatarProps): import("react").JSX.Element;
export interface CerneAvatarGroupProps {
    names: string[];
    max?: number;
    size?: CerneAvatarSize;
    shape?: CerneAvatarShape;
    children?: ReactNode;
}
export declare function CerneAvatarGroup({ names, max, size, shape }: CerneAvatarGroupProps): import("react").JSX.Element;
