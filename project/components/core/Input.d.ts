import * as React from 'react';
/** Campo di testo a filetto inferiore. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}
export declare function Input(props: InputProps): JSX.Element;
