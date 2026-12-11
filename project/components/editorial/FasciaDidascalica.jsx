import React from 'react';
import { Timbro } from '../brand/Timbro.jsx';
import { Dicitura } from '../brand/Dicitura.jsx';

/** Fascia didascalica inferiore delle tavole: dati a sinistra, simbolo + dicitura a destra. */
export function FasciaDidascalica({ citta = 'Nome città', dati = 'Annata · Categoria · Tavola A', motto, scale = 1, style }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 12 * scale, alignItems: 'center', background: 'var(--acm-avorio)', ...style }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 * scale, minWidth: 0 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 22 * scale, lineHeight: 'var(--lh-display)', textTransform: 'uppercase' }}>{citta}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 * scale, letterSpacing: 'var(--tracking-mono)', textTransform: 'uppercase', fontVariantNumeric: 'tabular-nums' }}>{dati}</span>
        {motto && <span style={{ fontFamily: 'var(--font-text)', fontStyle: 'italic', fontSize: 12 * scale }}>«{motto}»</span>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 * scale }}>
        <Timbro size={30 * scale} variant="simbolo" />
        <Dicitura size={8 * scale} align="right" />
      </div>
    </div>
  );
}
