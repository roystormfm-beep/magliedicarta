import React from 'react';

const SCENE = {
  parete: 'Dittico incorniciato su parete',
  tavolo: 'Cartoline su tavolo',
  mano: 'Cartolina in mano',
  packaging: 'Packaging / tubo',
  dettaglio: 'Dettaglio carta e stampa',
};

/** Fotografia di mockup (generata o scattata) in cornice a filetto, con didascalia mono. Senza src mostra un segnaposto che dice cosa va inserito. */
export function Mockup({ src, alt = '', scena = 'parete', ratio = '4/5', didascalia, fit = 'cover', style }) {
  const [err, setErr] = React.useState(false);
  const ok = src && !err;
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', ...style }}>
      <div style={{ position: 'relative', aspectRatio: ratio, border: '1px solid var(--acm-inchiostro)', background: 'var(--bg-desk)', overflow: 'hidden' }}>
        {ok
          ? <img src={src} alt={alt || SCENE[scena]} onError={() => setErr(true)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, display: 'block' }} />
          : <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 16, textAlign: 'center',
              backgroundImage: 'linear-gradient(45deg, transparent 49.6%, var(--acm-inchiostro-12) 49.6% 50.4%, transparent 50.4%), linear-gradient(-45deg, transparent 49.6%, var(--acm-inchiostro-12) 49.6% 50.4%, transparent 50.4%)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-s)', letterSpacing: 'var(--tracking-kicker)', textTransform: 'uppercase', background: 'var(--bg-desk)', padding: '2px 6px' }}>Mockup</span>
              <span style={{ fontFamily: 'var(--font-text)', fontSize: 'var(--fs-text-s)', background: 'var(--bg-desk)', padding: '2px 6px' }}>{SCENE[scena] || scena}</span>
            </div>}
      </div>
      {didascalia && <figcaption style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-s)', letterSpacing: 'var(--tracking-mono)', textTransform: 'uppercase', fontVariantNumeric: 'tabular-nums' }}>{didascalia}</figcaption>}
    </figure>
  );
}
