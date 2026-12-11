import React from 'react';
import { Logotipo } from '../brand/Logotipo.jsx';

export function SiteHeader({ links = ['Collezioni', 'Maglie di Carta', 'Archivio', 'Chi siamo'], active, style }) {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-5)', flexWrap: 'wrap', padding: 'var(--space-4) 0', borderBottom: '2px solid var(--acm-inchiostro)', ...style }}>
      <Logotipo size={36} />
      <nav style={{ display: 'flex', gap: 'var(--space-5)', flexWrap: 'wrap' }}>
        {links.map(l => (
          <a key={l} href="#" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', letterSpacing: 'var(--tracking-mono)', textTransform: 'uppercase', color: l === active ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)', textDecoration: l === active ? 'underline' : 'none', textUnderlineOffset: 6 }}>{l}</a>
        ))}
      </nav>
    </header>
  );
}
