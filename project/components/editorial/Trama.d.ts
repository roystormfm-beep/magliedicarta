import * as React from 'react';
/** Trama tessile segnaposto (SVG) per il campo di Tavola A e Cartolina. Da sostituire con le illustrazioni vere. */
export interface TramaProps {
  /** righe: verticali larghe · bande: orizzontali · gessato: filo sottile · quadri: scozzese semplice */
  motivo?: 'righe' | 'bande' | 'gessato' | 'quadri';
  /** Colore della trama. Default var(--acm-piazza). */
  colore?: string;
  /** Colore di fondo. Default var(--acm-avorio). */
  fondo?: string;
  /** Lato del modulo in px. Default 24. */
  passo?: number;
  /** Armatura diagonale sottile in inchiostro (effetto tessuto). Default true. */
  armatura?: boolean;
  style?: React.CSSProperties;
}
export declare function Trama(props: TramaProps): JSX.Element;
