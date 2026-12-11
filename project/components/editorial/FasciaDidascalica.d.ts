import * as React from 'react';
/** Fascia didascalica (12–15% inferiore) comune a dittici, tavole e cartoline. */
export interface FasciaDidascalicaProps {
  /** Solo il nome della città, mai nomi di club. */
  citta?: string;
  /** Annata · categoria o serie · tavola, in IBM Plex Mono. */
  dati?: string;
  /** Frase d'archivio o motto storico (corsivo). */
  motto?: string;
  /** Moltiplicatore dimensionale (1 = tavola ~360 px di larghezza). */
  scale?: number;
  style?: React.CSSProperties;
}
export declare function FasciaDidascalica(props: FasciaDidascalicaProps): JSX.Element;
