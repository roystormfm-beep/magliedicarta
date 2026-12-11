import * as React from 'react';
/**
 * Tavola A o B del dittico, formato 3:4 con fascia didascalica.
 * @startingPoint section="Editoriale" subtitle="Tavola del dittico 3:4 con fascia" viewport="700x560"
 */
export interface TavolaProps {
  /** A: pattern tessile o maglia di carta. B: gradinate, curve, torri faro a tinte piatte e retino. */
  tipo?: 'A' | 'B';
  citta?: string;
  dati?: string;
  motto?: string;
  /** Illustrazione del campo (86%). Senza children mostra un riempitivo segnaposto nel colore di piazza. */
  children?: React.ReactNode;
  /** Larghezza in px. Default 360. */
  width?: number;
  style?: React.CSSProperties;
}
export declare function Tavola(props: TavolaProps): JSX.Element;
