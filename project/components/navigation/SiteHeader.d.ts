import * as React from 'react';
/**
 * Header di sito e app con logotipo orizzontale.
 * @startingPoint section="Navigazione" subtitle="Header con logotipo orizzontale" viewport="900x120"
 */
export interface SiteHeaderProps {
  links?: string[];
  /** Voce attiva, sottolineata in rosso archivio. */
  active?: string;
  style?: React.CSSProperties;
}
export declare function SiteHeader(props: SiteHeaderProps): JSX.Element;
