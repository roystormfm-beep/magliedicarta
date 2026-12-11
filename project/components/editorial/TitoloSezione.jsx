import React from 'react';

/** Titolo di sezione editoriale: numero rosso in mono + titolo Archivo Black. */
export function TitoloSezione({ numero, children, size = 'l', style }) {
  const fs = size === 'xl' ? 'var(--fs-display-xl)' : size === 'm' ? 'var(--fs-display-m)' : 'var(--fs-display-l)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', ...style }}>
      {numero && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', letterSpacing: 'var(--tracking-kicker)', color: 'var(--acm-rosso)', fontVariantNumeric: 'tabular-nums' }}>{numero}</span>}
      <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: fs, lineHeight: 'var(--lh-display)', textTransform: 'uppercase' }}>{children}</h2>
    </div>
  );
}
