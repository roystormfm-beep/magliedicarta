import React from 'react';

const base = {
  fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', fontWeight: 500, letterSpacing: 'var(--tracking-mono)',
  textTransform: 'uppercase', padding: '12px 20px', borderRadius: 0, cursor: 'pointer', display: 'inline-flex',
  alignItems: 'center', gap: 'var(--space-2)', lineHeight: 1, transition: 'background .12s, color .12s',
};
const V = {
  primary: { rest: { background: 'var(--acm-inchiostro)', color: 'var(--acm-avorio)', border: '2px solid var(--acm-inchiostro)' }, hover: { background: 'var(--acm-rosso)', borderColor: 'var(--acm-rosso)' } },
  secondary: { rest: { background: 'transparent', color: 'var(--acm-inchiostro)', border: '2px solid var(--acm-inchiostro)' }, hover: { background: 'var(--acm-inchiostro)', color: 'var(--acm-avorio)' } },
  ghost: { rest: { background: 'transparent', color: 'var(--acm-rosso)', border: '2px solid transparent', textDecoration: 'underline', textUnderlineOffset: 4, padding: '12px 4px' }, hover: { color: 'var(--acm-inchiostro)' } },
};

export function Button({ variant = 'primary', disabled, children, style, ...rest }) {
  const [h, setH] = React.useState(false);
  const v = V[variant] || V.primary;
  return (
    <button
      disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...base, ...v.rest, ...(h && !disabled ? v.hover : null), ...(disabled ? { opacity: 0.4, cursor: 'not-allowed' } : null), ...style }}
      {...rest}
    >{children}</button>
  );
}
