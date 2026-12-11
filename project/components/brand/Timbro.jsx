import React from 'react';

const INK = 'var(--acm-inchiostro)', PAPER = 'var(--acm-avorio)', RED = 'var(--acm-rosso)';
let uid = 0;

function tower(c, detail, sw) {
  const lamps = detail
    ? [39.5, 50, 60.5].flatMap(x => [11, 18, 25].map(y => `<circle cx="${x}" cy="${y}" r="2.6" style="fill:${c.lamp}"/>`)).join('')
    : [39.5, 50, 60.5].flatMap(x => [13, 23].map(y => `<circle cx="${x}" cy="${y}" r="3.4" style="fill:${c.lamp}"/>`)).join('');
  const X = y => 45 - 7 * (y - 35) / 57;
  let mast;
  if (detail) {
    const ys = [35, 49.25, 63.5, 77.75, 92];
    let l = '<line x1="45" y1="35" x2="38" y2="92"/><line x1="55" y1="35" x2="62" y2="92"/>';
    ys.forEach(y => { l += `<line x1="${X(y)}" y1="${y}" x2="${100 - X(y)}" y2="${y}"/>`; });
    for (let i = 0; i < 4; i++) {
      const a = ys[i], b = ys[i + 1];
      l += `<line x1="${X(a)}" y1="${a}" x2="${100 - X(b)}" y2="${b}"/><line x1="${100 - X(a)}" y1="${a}" x2="${X(b)}" y2="${b}"/>`;
    }
    mast = `<g style="stroke:${c.ink}" stroke-width="${sw}" stroke-linecap="square" fill="none">${l}</g>`;
  } else {
    mast = `<polygon points="45,35 55,35 62,92 38,92" style="fill:${c.ink}"/>`;
  }
  return `<rect x="31" y="4" width="38" height="28" style="fill:${c.head}"/>${lamps}<rect x="46" y="31" width="8" height="5" style="fill:${c.ink}"/>${mast}<rect x="30" y="91" width="40" height="5" style="fill:${c.ink}"/>`;
}

export function timbroSvg(tone = 'positivo', detail = true) {
  const ink = tone === 'negativo' ? PAPER : INK;
  const red = tone === 'monocromia' ? INK : RED;
  const lamp = tone === 'negativo' ? INK : PAPER;
  const s = detail ? 0.56 : 0.66;
  const t = `translate(${50 - 50 * s},${50 - 50 * s}) scale(${s})`;
  const tw = tower({ ink: red, head: red, lamp }, detail, 4.2);
  let inner;
  if (!detail) {
    inner = `<circle cx="50" cy="50" r="45" fill="none" style="stroke:${ink}" stroke-width="7"/><g transform="${t}">${tw}</g>`;
  } else {
    const id = 'acm-ring-' + (++uid);
    inner = `<circle cx="50" cy="50" r="47" fill="none" style="stroke:${ink}" stroke-width="2.4"/><circle cx="50" cy="50" r="33" fill="none" style="stroke:${ink}" stroke-width="2.4"/><path id="${id}" d="M50,50 m-37.2,0 a37.2,37.2 0 1,1 74.4,0 a37.2,37.2 0 1,1 -74.4,0" fill="none"/><text font-family="IBM Plex Mono, monospace" font-weight="500" font-size="7.6" style="fill:${ink}"><textPath href="#${id}" textLength="230" lengthAdjust="spacing">ARCHIVIO · CALCIO MINORE · ARCHIVIO · CALCIO MINORE ·</textPath></text><g transform="${t}">${tw}</g>`;
  }
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/** Il marchio «Timbro». Sotto i 64 px usa automaticamente il simbolo semplificato. */
export function Timbro({ size = 96, tone = 'positivo', variant, style, ...rest }) {
  const v = variant || (size < 64 ? 'simbolo' : 'timbro');
  const html = React.useMemo(() => timbroSvg(tone, v === 'timbro'), [tone, v]);
  return (
    <span
      role="img"
      aria-label="Archivio Calcio Minore"
      style={{ display: 'inline-block', width: size, height: size, flex: 'none', ...style }}
      dangerouslySetInnerHTML={{ __html: html }}
      {...rest}
    />
  );
}
