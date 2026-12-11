import React from 'react';
import { FasciaDidascalica } from './FasciaDidascalica.jsx';
import { Trama } from './Trama.jsx';

const FILL = {
  A: 'repeating-linear-gradient(90deg, var(--acm-piazza) 0 12%, var(--acm-avorio) 12% 24%)',
  B: 'radial-gradient(circle, var(--acm-inchiostro) 28%, transparent 30%) 0 0 / 9px 9px, linear-gradient(180deg, var(--acm-avorio) 0 40%, var(--acm-piazza) 40%)',
};

/** Tavola del dittico 3:4: campo illustrato 86% + fascia 14%. */
export function Tavola({ tipo = 'A', citta, dati, motto, children, width = 360, style }) {
  const scale = width / 360;
  return (
    <div style={{ width, aspectRatio: '3/4', display: 'flex', flexDirection: 'column', background: 'var(--acm-avorio)', padding: width * 0.05, boxSizing: 'border-box', boxShadow: 'var(--shadow-plate)', border: '1px solid var(--border-hair)', ...style }}>
      <div style={{ flex: '86 1 0', minHeight: 0, position: 'relative', overflow: 'hidden', border: '1px solid var(--acm-inchiostro)', background: children || tipo === 'A' ? 'var(--acm-avorio)' : FILL[tipo] }}>
        {children || (tipo === 'A' ? <Trama /> : null)}
      </div>
      <div style={{ flex: '14 1 0', minHeight: 0, display: 'flex', alignItems: 'center', paddingTop: '3%' }}>
        <FasciaDidascalica citta={citta} dati={dati || ('Annata · Categoria · Tavola ' + tipo)} motto={motto} scale={scale * 0.85} style={{ width: '100%' }} />
      </div>
    </div>
  );
}
