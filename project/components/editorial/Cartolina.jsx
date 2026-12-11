import React from 'react';
import { Timbro } from '../brand/Timbro.jsx';
import { Logotipo } from '../brand/Logotipo.jsx';
import { Dicitura } from '../brand/Dicitura.jsx';
import { Trama } from './Trama.jsx';

const mono = { fontFamily: 'var(--font-mono)', letterSpacing: 'var(--tracking-mono)', textTransform: 'uppercase', fontVariantNumeric: 'tabular-nums' };

/** Cartolina A6 della serie «Maglie di Carta». */
export function Cartolina({ lato = 'fronte', numero = '01', citta = 'Nome città', dati = 'Annata · Serie', motto = "Frase d'archivio o motto storico.", dettaglio = 'Colletto', children, width = 300, style }) {
  const k = width / 300;
  const frame = { width, aspectRatio: '105/148', background: 'var(--acm-avorio)', border: '1px solid var(--acm-inchiostro)', padding: width * 0.06, boxSizing: 'border-box', ...style };
  if (lato === 'retro') {
    return (
      <div style={{ ...frame, display: 'grid', gridTemplateRows: 'auto minmax(0,1fr) auto', gap: '6%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--acm-inchiostro)', paddingBottom: 6 * k }}>
          <Logotipo size={18 * k} />
          <span style={{ ...mono, fontSize: 9 * k }}>N. {numero}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 * k }}>
            <span style={{ fontFamily: 'var(--font-text)', fontStyle: 'italic', fontSize: 12 * k, lineHeight: 1.5 }}>«{motto}»</span>
            <span style={{ ...mono, fontSize: 8 * k, lineHeight: 1.6 }}>{citta}<br />{dati}<br />Dettaglio: {dettaglio}</span>
          </div>
          <div style={{ borderLeft: '1px solid var(--acm-inchiostro)', paddingLeft: 10 * k, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 14 * k }}>
            <span style={{ height: 1, background: 'var(--acm-inchiostro)' }} /><span style={{ height: 1, background: 'var(--acm-inchiostro)' }} /><span style={{ height: 1, background: 'var(--acm-inchiostro)' }} />
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--acm-inchiostro)', paddingTop: 6 * k, textAlign: 'center' }}><Dicitura estesa size={7.5 * k} align="center" /></div>
      </div>
    );
  }
  return (
    <div style={{ ...frame, display: 'flex', flexDirection: 'column', gap: '4%' }}>
      <div style={{ flex: 1, minHeight: 0, border: '1px solid var(--acm-inchiostro)', position: 'relative', overflow: 'hidden', background: 'var(--acm-avorio)' }}>{children || <Trama passo={20} />}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 * k }}>
          <span style={{ ...mono, fontSize: 9 * k, color: 'var(--acm-rosso)' }}>Maglie di Carta · N. {numero}</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20 * k, lineHeight: 'var(--lh-display)', textTransform: 'uppercase' }}>{citta}</span>
          <span style={{ ...mono, fontSize: 9 * k }}>{dati}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 * k }}>
          <Timbro size={28 * k} variant="simbolo" />
          <Dicitura size={7 * k} align="right" />
        </div>
      </div>
    </div>
  );
}
