import * as React from 'react';
/** Etichetta tecnica (annata, serie, numero di tavola). */
export interface TagProps {
  /** inchiostro (default) | rosso (numerazioni) | piazza (accento collezione, solo dentro le collezioni). */
  tone?: 'inchiostro' | 'rosso' | 'piazza';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Tag(props: TagProps): JSX.Element;
