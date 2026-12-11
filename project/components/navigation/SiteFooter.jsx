import React from 'react';
import { Logotipo } from '../brand/Logotipo.jsx';
import { Dicitura } from '../brand/Dicitura.jsx';

export function SiteFooter({ note = 'Progetto editoriale indipendente', style }) {
  return (
    <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap', padding: 'var(--space-5) 0', borderTop: '2px solid var(--acm-inchiostro)', ...style }}>
      <Logotipo size={28} />
      <span style={{ fontFamily: 'var(--font-text)', fontSize: 'var(--fs-text-s)' }}>{note}</span>
      <Dicitura />
    </footer>
  );
}
