import React from 'react';

export function Input({ label, hint, id, style, ...rest }) {
  const [f, setF] = React.useState(false);
  const iid = id || React.useId();
  return (
    <label htmlFor={iid} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', ...style }}>
      {label && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-s)', letterSpacing: 'var(--tracking-kicker)', textTransform: 'uppercase' }}>{label}</span>}
      <input
        id={iid}
        onFocus={() => setF(true)} onBlur={() => setF(false)}
        style={{
          fontFamily: 'var(--font-text)', fontSize: 'var(--fs-text)', color: 'var(--acm-inchiostro)', background: 'transparent',
          border: 'none', borderBottom: '2px solid ' + (f ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)'), padding: '8px 0', outline: 'none', borderRadius: 0,
        }}
        {...rest}
      />
      {hint && <span style={{ fontSize: 'var(--fs-text-s)', color: 'var(--fg-2)' }}>{hint}</span>}
    </label>
  );
}
