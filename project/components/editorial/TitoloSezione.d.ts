import * as React from 'react';
export interface TitoloSezioneProps {
  /** Numerazione a due cifre in rosso archivio. */
  numero?: string;
  size?: 'm' | 'l' | 'xl';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function TitoloSezione(props: TitoloSezioneProps): JSX.Element;
