import * as React from 'react';
/**
 * Marchio «Timbro» di Archivio Calcio Minore: doppio anello con nome in circolo e torre faro in rosso archivio.
 * @startingPoint section="Marchio" subtitle="Timbro, simbolo e versioni colore" viewport="700x260"
 */
export interface TimbroProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lato in px. Sotto 64 passa da solo al simbolo semplificato. Default 96. */
  size?: number;
  /** positivo (su avorio) | negativo (su inchiostro) | monocromia (timbro, incisione, ricamo). */
  tone?: 'positivo' | 'negativo' | 'monocromia';
  /** Forza la variante: timbro (doppio anello + testo circolare) o simbolo (anello unico, torre semplificata). */
  variant?: 'timbro' | 'simbolo';
}
export declare function Timbro(props: TimbroProps): JSX.Element;
export declare function timbroSvg(tone?: 'positivo' | 'negativo' | 'monocromia', detail?: boolean): string;
