import * as React from 'react';
/**
 * Logotipo di Archivio Calcio Minore nei livelli 1 (completo) e 2 (orizzontale).
 * @startingPoint section="Marchio" subtitle="Marchio completo e logotipo orizzontale" viewport="700x300"
 */
export interface LogotipoProps {
  /** orizzontale: simbolo + nome su una riga (header, footer). completo: timbro + nome su due righe (copertine, packaging). */
  layout?: 'orizzontale' | 'completo';
  /** Altezza del simbolo in px. Default 40 (orizzontale) / 160 (completo). Minimi: 160 px largh. orizzontale, 240 px completo. */
  size?: number;
  tone?: 'positivo' | 'negativo' | 'monocromia';
  style?: React.CSSProperties;
}
export declare function Logotipo(props: LogotipoProps): JSX.Element;
