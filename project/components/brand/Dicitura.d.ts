import * as React from 'react';
export interface DicituraProps {
  /** Versione estesa per il retro delle cartoline: «… · NESSUN LEGAME CON SOCIETÀ SPORTIVE». */
  estesa?: boolean;
  tone?: 'positivo' | 'negativo';
  size?: number;
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
}
export declare function Dicitura(props: DicituraProps): JSX.Element;
