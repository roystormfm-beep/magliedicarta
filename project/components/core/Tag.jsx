import React from 'react';

export function Tag({ tone = 'inchiostro', children, style }) {
  const c = tone === 'rosso' ? 'var(--acm-rosso)' : tone === 'piazza' ? 'var(--acm-piazza)' : 'var(--acm-inchiostro)';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-s)', fontWeight: 500,
      letterSpacing: 'var(--tracking-mono)', textTransform: 'uppercase', color: c, border: '1px solid ' + c,
      padding: '3px 8px', lineHeight: 1.3, fontVariantNumeric: 'tabular-nums', ...style,
    }}>{children}</span>
  );
}
