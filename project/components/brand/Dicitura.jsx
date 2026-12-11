import React from 'react';

/** Dicitura legale obbligatoria. Sempre fuori dal marchio. */
export function Dicitura({ estesa = false, tone = 'positivo', size = 11, align = 'left', style }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: size, letterSpacing: 'var(--tracking-kicker)', textTransform: 'uppercase',
      color: tone === 'negativo' ? 'var(--acm-avorio)' : 'var(--acm-inchiostro)', textAlign: align, ...style,
    }}>
      {estesa ? 'Prodotto non ufficiale · Nessun legame con società sportive' : 'Prodotto non ufficiale'}
    </span>
  );
}
