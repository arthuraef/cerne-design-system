import type { ReactNode } from 'react';

/**
 * Footer (footer.md): sem logo (tagline + links), com logo (marca +
 * tagline) ou sitemap (marca + colunas nomeadas + linha de crédito).
 */
export interface CerneFooterLink { label: ReactNode; href: string }
export interface CerneFooterColumn { title: string; links: CerneFooterLink[] }
export interface CerneFooterProps {
  tagline?: ReactNode;
  links?: CerneFooterLink[];
  navLabel?: string;
  /** Marca (logo + nome); sem logo, o footer fica só com tagline e links. */
  logo?: ReactNode;
  logoHref?: string;
  /** Colunas de sitemap; com colunas, tagline/links viram a linha de baixo. */
  columns?: CerneFooterColumn[];
  children?: ReactNode;
}

export function CerneFooter({
  tagline, links = [], navLabel = 'Rodapé', logo, logoHref, columns = [], children,
}: CerneFooterProps) {
  const brand = logo || tagline ? (
    <div className="ds-footer__brand">
      {logo
        ? (logoHref
          ? <a className="ds-footer__logo" href={logoHref}>{logo}</a>
          : <span className="ds-footer__logo">{logo}</span>)
        : null}
      {tagline ? <p className="ds-footer__tagline">{tagline}</p> : null}
    </div>
  ) : null;
  const nav = links.length ? (
    <nav className="ds-footer__nav" aria-label={navLabel}>
      {links.map((l, i) => <a key={i} href={l.href}>{l.label}</a>)}
    </nav>
  ) : null;

  if (columns.length) {
    return (
      <footer className="ds-footer ds-footer--sitemap">
        {brand}
        <div className="ds-footer__columns">
          {columns.map((column) => (
            <nav key={column.title} className="ds-footer__column" aria-label={column.title}>
              <h2 className="ds-footer__column-title">{column.title}</h2>
              <ul>
                {column.links.map((l, i) => (
                  <li key={i}><a href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="ds-footer__bottom">
          {nav}
          {children}
        </div>
      </footer>
    );
  }

  return (
    <footer className="ds-footer">
      {brand}
      {nav}
      {children}
    </footer>
  );
}
