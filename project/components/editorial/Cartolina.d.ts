import * as React from 'react';
/**
 * Cartolina A6 (105 × 148 mm) della serie «Maglie di Carta», fronte o retro.
 * @startingPoint section="Editoriale" subtitle="Cartolina A6 Maglie di Carta, fronte e retro" viewport="700x480"
 */
export interface CartolinaProps {
  lato?: 'fronte' | 'retro';
  /** Numero progressivo della serie, due cifre. */
  numero?: string;
  citta?: string;
  dati?: string;
  motto?: string;
  /** Dettaglio raffigurato (colletto, polsino, trama). Solo retro. */
  dettaglio?: string;
  /** Illustrazione del fronte. Senza children mostra una trama segnaposto nel colore di piazza. */
  children?: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}
export declare function Cartolina(props: CartolinaProps): JSX.Element;
