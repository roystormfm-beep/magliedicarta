import React from 'react';

/** Trama tessile segnaposto: righe nel colore di piazza su avorio, con armatura diagonale sottile. Solo finché non arriva l'illustrazione vera. */
export function Trama({ motivo = 'righe', colore = 'var(--acm-piazza)', fondo = 'var(--acm-avorio)', passo = 24, armatura = true, style }) {
  const id = 'acm-trama-' + React.useId().replace(/:/g, '');
  const p = passo, h = p / 2;
  let base;
  if (motivo === 'bande') base = <rect width={p} height={h} style={{ fill: colore }} />;
  else if (motivo === 'gessato') base = <rect x={h - 0.75} width={1.5} height={p} style={{ fill: colore }} />;
  else if (motivo === 'quadri') base = <g style={{ fill: colore }}><rect width={h} height={p} opacity="0.55" /><rect width={p} height={h} opacity="0.55" /><rect width={h} height={h} /></g>;
  else base = <rect width={h} height={p} style={{ fill: colore }} />;
  return (
    <svg width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', position: 'absolute', inset: 0, ...style }}>
      <defs>
        <pattern id={id + 'b'} width={p} height={p} patternUnits="userSpaceOnUse">{base}</pattern>
        <pattern id={id + 'w'} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" style={{ stroke: 'var(--acm-inchiostro)' }} strokeWidth="0.6" opacity="0.14" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" style={{ fill: fondo }} />
      <rect width="100%" height="100%" fill={`url(#${id}b)`} />
      {armatura && <rect width="100%" height="100%" fill={`url(#${id}w)`} />}
    </svg>
  );
}
