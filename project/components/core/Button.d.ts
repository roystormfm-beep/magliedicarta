import * as React from 'react';
/** Pulsante in IBM Plex Mono maiuscolo, angoli vivi. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: pieno inchiostro (hover rosso archivio). secondary: filetto inchiostro. ghost: link rosso sottolineato. */
  variant?: 'primary' | 'secondary' | 'ghost';
}
export declare function Button(props: ButtonProps): JSX.Element;
