import * as React from 'react';
/** Fotografia di mockup (dittico a parete, cartoline, packaging) in cornice a filetto con didascalia. */
export interface MockupProps {
  /** URL dell'immagine. Se assente o non caricabile mostra un segnaposto con il tipo di scena. */
  src?: string;
  alt?: string;
  /** Tipo di scena, usato nel segnaposto e come alt di default. */
  scena?: 'parete' | 'tavolo' | 'mano' | 'packaging' | 'dettaglio';
  /** Proporzione CSS. Default '4/5'. */
  ratio?: string;
  /** Didascalia in IBM Plex Mono maiuscolo (es. «Taranto · 1977/78 · Dittico»). */
  didascalia?: React.ReactNode;
  fit?: 'cover' | 'contain';
  style?: React.CSSProperties;
}
export declare function Mockup(props: MockupProps): JSX.Element;
