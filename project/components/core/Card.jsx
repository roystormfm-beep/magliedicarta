import React from 'react';

export function Card({ kicker, title, children, meta, style }) {
  return (
    <div style={{ border: '1px solid var(--acm-inchiostro)', padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', background: 'var(--acm-avorio)', ...style }}>
      {kicker && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-s)', letterSpacing: 'var(--tracking-kicker)', textTransform: 'uppercase', color: 'var(--acm-rosso)' }}>{kicker}</span>}
      {title && <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-display-s)', lineHeight: 'var(--lh-display)', textTransform: 'uppercase' }}>{title}</span>}
      {children && <div style={{ fontSize: 'var(--fs-text-s)', lineHeight: 'var(--lh-text)' }}>{children}</div>}
      {meta && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-s)', letterSpacing: 'var(--tracking-mono)', borderTop: '1px solid var(--border-hair)', paddingTop: 'var(--space-2)' }}>{meta}</span>}
    </div>
  );
}
