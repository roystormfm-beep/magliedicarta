import * as React from 'react';
/** Scheda a filetto, mai riempita di colore. */
export interface CardProps {
  kicker?: React.ReactNode;
  title?: React.ReactNode;
  meta?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): JSX.Element;
