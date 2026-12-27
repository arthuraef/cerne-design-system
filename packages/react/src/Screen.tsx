import type { ReactNode } from 'react';

/**
 * Presets de tela do Cerne (dado no manifesto: presetsDeTela).
 *
 * A intenção — regiões, ordem de leitura, o que empilha em cada faixa —
 * é do núcleo; estas classes são a realização padrão. A marca troca
 * proporção/superfície dentro dos tokens layout.*, nunca a ordem do DOM.
 * Regiões na ordem do preset: single = main; list-detail = list+detail;
 * support = main+support; split = pane+pane.
 */
export type CerneScreenPreset = 'single' | 'list-detail' | 'support' | 'split';
export type CerneScreenRegionName = 'main' | 'list' | 'detail' | 'support' | 'pane';

export interface CerneScreenProps {
  preset: CerneScreenPreset;
  children: ReactNode;
  className?: string;
}

export function CerneScreen({ preset, children, className }: CerneScreenProps) {
  return (
    <div className={`ds-screen ds-screen--${preset}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}

export interface CerneScreenRegionProps {
  region: CerneScreenRegionName;
  children: ReactNode;
  className?: string;
}

export function CerneScreenRegion({ region, children, className }: CerneScreenRegionProps) {
  return (
    <div className={`ds-screen__${region}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}
