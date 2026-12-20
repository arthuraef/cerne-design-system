/** Skeleton (skeleton.md): bloco aria-hidden, anúncio único em role=status.
 * Sem primitiva Aria — presentacional puro do núcleo. */
export interface CerneSkeletonProps {
  variant?: 'text' | 'title' | 'circle' | 'block';
  /** O que está carregando, anunciado uma vez. Ex.: "Carregando cases…". */
  statusLabel?: string;
  lines?: number;
}
export function CerneSkeleton({ variant = 'text', statusLabel = 'Carregando…', lines = 1 }: CerneSkeletonProps) {
  const blocks = Array.from({ length: Math.max(1, lines) }, (_, i) => (
    <div key={i} aria-hidden="true" className={`ds-skeleton ds-skeleton--${variant}`} />
  ));
  return (
    <div className="ds-skeleton-group" role="status" aria-label={statusLabel}>
      {blocks}
      <span className="ds-visually-hidden">{statusLabel}</span>
    </div>
  );
}
