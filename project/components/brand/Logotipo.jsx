import React from 'react';
import { Timbro } from './Timbro.jsx';

/** Livello 2 (orizzontale) o Livello 1 (completo su due righe). */
export function Logotipo({ layout = 'orizzontale', size, tone = 'positivo', style }) {
  const color = tone === 'negativo' ? 'var(--acm-avorio)' : 'var(--acm-inchiostro)';
  const type = { fontFamily: 'var(--font-display)', textTransform: 'uppercase', color, lineHeight: 'var(--lh-display)', fontKerning: 'normal' };
  if (layout === 'completo') {
    const s = size || 160;
    return (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: s * 0.12, ...style }}>
        <Timbro size={s} tone={tone} variant="timbro" />
        <div style={{ ...type, fontSize: s * 0.19, textAlign: 'center' }}>Archivio<br />Calcio Minore</div>
      </div>
    );
  }
  const s = size || 40;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: s * 0.3, ...style }}>
      <Timbro size={s} tone={tone} variant="simbolo" />
      <span style={{ ...type, fontSize: s * 0.45, whiteSpace: 'nowrap' }}>Archivio Calcio Minore</span>
    </div>
  );
}
