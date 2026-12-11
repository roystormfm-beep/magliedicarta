export type IconName = 'arrow-left' | 'arrow-right' | 'chevron-down' | 'download' | 'heart' | 'instagram' | 'menu' | 'minus' | 'plus' | 'search' | 'share-2' | 'shopping-bag' | 'sliders-horizontal' | 'user' | 'x' | 'zoom-in';
/** Icona d'interfaccia (Lucide, tratto 1,5, terminazioni vive) in inchiostro. */
export interface IconProps {
  /** Nome dell'icona */
  name: IconName;
  /** Lato in px. Default 24 */
  size?: number;
  /** Spessore del tratto. Default 1.5 */
  strokeWidth?: number;
  /** Colore del tratto. Default currentColor */
  color?: string;
  /** Testo accessibile; se assente l'icona è decorativa */
  label?: string;
  style?: React.CSSProperties;
}
export declare function Icon(props: IconProps): JSX.Element | null;
