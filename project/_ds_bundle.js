/* @ds-bundle: {"format":4,"namespace":"ArchivioCalcioMinoreDesignSystem_12aca3","components":[{"name":"Dicitura","sourcePath":"components/brand/Dicitura.jsx"},{"name":"Logotipo","sourcePath":"components/brand/Logotipo.jsx"},{"name":"Timbro","sourcePath":"components/brand/Timbro.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Cartolina","sourcePath":"components/editorial/Cartolina.jsx"},{"name":"FasciaDidascalica","sourcePath":"components/editorial/FasciaDidascalica.jsx"},{"name":"Mockup","sourcePath":"components/editorial/Mockup.jsx"},{"name":"Tavola","sourcePath":"components/editorial/Tavola.jsx"},{"name":"TitoloSezione","sourcePath":"components/editorial/TitoloSezione.jsx"},{"name":"Trama","sourcePath":"components/editorial/Trama.jsx"},{"name":"ICON_NAMES","sourcePath":"components/icons/Icon.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"}],"sourceHashes":{"components/brand/Dicitura.jsx":"e6a56a63af91","components/brand/Logotipo.jsx":"5ce206db4d76","components/brand/Timbro.jsx":"fadfdf235832","components/core/Button.jsx":"1c09ccbbae68","components/core/Card.jsx":"6588c96002e9","components/core/Input.jsx":"0fdb09036c9b","components/core/Tag.jsx":"6355d1a31cf9","components/editorial/Cartolina.jsx":"9fbafd318d45","components/editorial/FasciaDidascalica.jsx":"f6667997f723","components/editorial/Mockup.jsx":"4bc92efdba13","components/editorial/Tavola.jsx":"d8ef0360b5ca","components/editorial/TitoloSezione.jsx":"7bf28a6b1a5f","components/editorial/Trama.jsx":"40bf99b0ab53","components/icons/Icon.jsx":"331a01f49f94","components/navigation/SiteFooter.jsx":"87932821f0bf","components/navigation/SiteHeader.jsx":"99137e4a308f","ui_kits/sito/Carrello.jsx":"d649244365d4","ui_kits/sito/Chrome.jsx":"4233c9bc5012","ui_kits/sito/Collezione.jsx":"d3b920f9830c","ui_kits/sito/Home.jsx":"5b0b7c2bc103","ui_kits/sito/Prodotto.jsx":"a614ceef9710","ui_kits/sito/data.js":"17681726e304"},"inlinedExternals":[],"unexposedExports":[{"name":"timbroSvg","sourcePath":"components/brand/Timbro.jsx"}]} */

(() => {

const __ds_ns = (window.ArchivioCalcioMinoreDesignSystem_12aca3 = window.ArchivioCalcioMinoreDesignSystem_12aca3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Dicitura.jsx
try { (() => {
/** Dicitura legale obbligatoria. Sempre fuori dal marchio. */
function Dicitura({
  estesa = false,
  tone = 'positivo',
  size = 11,
  align = 'left',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: size,
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      color: tone === 'negativo' ? 'var(--acm-avorio)' : 'var(--acm-inchiostro)',
      textAlign: align,
      ...style
    }
  }, estesa ? 'Prodotto non ufficiale · Nessun legame con società sportive' : 'Prodotto non ufficiale');
}
Object.assign(__ds_scope, { Dicitura });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Dicitura.jsx", error: String((e && e.message) || e) }); }

// components/brand/Timbro.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const INK = 'var(--acm-inchiostro)',
  PAPER = 'var(--acm-avorio)',
  RED = 'var(--acm-rosso)';
let uid = 0;
function tower(c, detail, sw) {
  const lamps = detail ? [39.5, 50, 60.5].flatMap(x => [11, 18, 25].map(y => `<circle cx="${x}" cy="${y}" r="2.6" style="fill:${c.lamp}"/>`)).join('') : [39.5, 50, 60.5].flatMap(x => [13, 23].map(y => `<circle cx="${x}" cy="${y}" r="3.4" style="fill:${c.lamp}"/>`)).join('');
  const X = y => 45 - 7 * (y - 35) / 57;
  let mast;
  if (detail) {
    const ys = [35, 49.25, 63.5, 77.75, 92];
    let l = '<line x1="45" y1="35" x2="38" y2="92"/><line x1="55" y1="35" x2="62" y2="92"/>';
    ys.forEach(y => {
      l += `<line x1="${X(y)}" y1="${y}" x2="${100 - X(y)}" y2="${y}"/>`;
    });
    for (let i = 0; i < 4; i++) {
      const a = ys[i],
        b = ys[i + 1];
      l += `<line x1="${X(a)}" y1="${a}" x2="${100 - X(b)}" y2="${b}"/><line x1="${100 - X(a)}" y1="${a}" x2="${X(b)}" y2="${b}"/>`;
    }
    mast = `<g style="stroke:${c.ink}" stroke-width="${sw}" stroke-linecap="square" fill="none">${l}</g>`;
  } else {
    mast = `<polygon points="45,35 55,35 62,92 38,92" style="fill:${c.ink}"/>`;
  }
  return `<rect x="31" y="4" width="38" height="28" style="fill:${c.head}"/>${lamps}<rect x="46" y="31" width="8" height="5" style="fill:${c.ink}"/>${mast}<rect x="30" y="91" width="40" height="5" style="fill:${c.ink}"/>`;
}
function timbroSvg(tone = 'positivo', detail = true) {
  const ink = tone === 'negativo' ? PAPER : INK;
  const red = tone === 'monocromia' ? INK : RED;
  const lamp = tone === 'negativo' ? INK : PAPER;
  const s = detail ? 0.56 : 0.66;
  const t = `translate(${50 - 50 * s},${50 - 50 * s}) scale(${s})`;
  const tw = tower({
    ink: red,
    head: red,
    lamp
  }, detail, 4.2);
  let inner;
  if (!detail) {
    inner = `<circle cx="50" cy="50" r="45" fill="none" style="stroke:${ink}" stroke-width="7"/><g transform="${t}">${tw}</g>`;
  } else {
    const id = 'acm-ring-' + ++uid;
    inner = `<circle cx="50" cy="50" r="47" fill="none" style="stroke:${ink}" stroke-width="2.4"/><circle cx="50" cy="50" r="33" fill="none" style="stroke:${ink}" stroke-width="2.4"/><path id="${id}" d="M50,50 m-37.2,0 a37.2,37.2 0 1,1 74.4,0 a37.2,37.2 0 1,1 -74.4,0" fill="none"/><text font-family="IBM Plex Mono, monospace" font-weight="500" font-size="7.6" style="fill:${ink}"><textPath href="#${id}" textLength="230" lengthAdjust="spacing">ARCHIVIO · CALCIO MINORE · ARCHIVIO · CALCIO MINORE ·</textPath></text><g transform="${t}">${tw}</g>`;
  }
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/** Il marchio «Timbro». Sotto i 64 px usa automaticamente il simbolo semplificato. */
function Timbro({
  size = 96,
  tone = 'positivo',
  variant,
  style,
  ...rest
}) {
  const v = variant || (size < 64 ? 'simbolo' : 'timbro');
  const html = React.useMemo(() => timbroSvg(tone, v === 'timbro'), [tone, v]);
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": "Archivio Calcio Minore",
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      flex: 'none',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: html
    }
  }, rest));
}
Object.assign(__ds_scope, { timbroSvg, Timbro });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Timbro.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logotipo.jsx
try { (() => {
/** Livello 2 (orizzontale) o Livello 1 (completo su due righe). */
function Logotipo({
  layout = 'orizzontale',
  size,
  tone = 'positivo',
  style
}) {
  const color = tone === 'negativo' ? 'var(--acm-avorio)' : 'var(--acm-inchiostro)';
  const type = {
    fontFamily: 'var(--font-display)',
    textTransform: 'uppercase',
    color,
    lineHeight: 'var(--lh-display)',
    fontKerning: 'normal'
  };
  if (layout === 'completo') {
    const s = size || 160;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: s * 0.12,
        ...style
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Timbro, {
      size: s,
      tone: tone,
      variant: "timbro"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...type,
        fontSize: s * 0.19,
        textAlign: 'center'
      }
    }, "Archivio", /*#__PURE__*/React.createElement("br", null), "Calcio Minore"));
  }
  const s = size || 40;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: s * 0.3,
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Timbro, {
    size: s,
    tone: tone,
    variant: "simbolo"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...type,
      fontSize: s * 0.45,
      whiteSpace: 'nowrap'
    }
  }, "Archivio Calcio Minore"));
}
Object.assign(__ds_scope, { Logotipo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logotipo.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const base = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--fs-mono)',
  fontWeight: 500,
  letterSpacing: 'var(--tracking-mono)',
  textTransform: 'uppercase',
  padding: '12px 20px',
  borderRadius: 0,
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
  lineHeight: 1,
  transition: 'background .12s, color .12s'
};
const V = {
  primary: {
    rest: {
      background: 'var(--acm-inchiostro)',
      color: 'var(--acm-avorio)',
      border: '2px solid var(--acm-inchiostro)'
    },
    hover: {
      background: 'var(--acm-rosso)',
      borderColor: 'var(--acm-rosso)'
    }
  },
  secondary: {
    rest: {
      background: 'transparent',
      color: 'var(--acm-inchiostro)',
      border: '2px solid var(--acm-inchiostro)'
    },
    hover: {
      background: 'var(--acm-inchiostro)',
      color: 'var(--acm-avorio)'
    }
  },
  ghost: {
    rest: {
      background: 'transparent',
      color: 'var(--acm-rosso)',
      border: '2px solid transparent',
      textDecoration: 'underline',
      textUnderlineOffset: 4,
      padding: '12px 4px'
    },
    hover: {
      color: 'var(--acm-inchiostro)'
    }
  }
};
function Button({
  variant = 'primary',
  disabled,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const v = V[variant] || V.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...base,
      ...v.rest,
      ...(h && !disabled ? v.hover : null),
      ...(disabled ? {
        opacity: 0.4,
        cursor: 'not-allowed'
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function Card({
  kicker,
  title,
  children,
  meta,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--acm-inchiostro)',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      background: 'var(--acm-avorio)',
      ...style
    }
  }, kicker && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono-s)',
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      color: 'var(--acm-rosso)'
    }
  }, kicker), title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display-s)',
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase'
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-text-s)',
      lineHeight: 'var(--lh-text)'
    }
  }, children), meta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono-s)',
      letterSpacing: 'var(--tracking-mono)',
      borderTop: '1px solid var(--border-hair)',
      paddingTop: 'var(--space-2)'
    }
  }, meta));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  id,
  style,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const iid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: iid,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono-s)',
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: iid,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      fontFamily: 'var(--font-text)',
      fontSize: 'var(--fs-text)',
      color: 'var(--acm-inchiostro)',
      background: 'transparent',
      border: 'none',
      borderBottom: '2px solid ' + (f ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)'),
      padding: '8px 0',
      outline: 'none',
      borderRadius: 0
    }
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-text-s)',
      color: 'var(--fg-2)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  tone = 'inchiostro',
  children,
  style
}) {
  const c = tone === 'rosso' ? 'var(--acm-rosso)' : tone === 'piazza' ? 'var(--acm-piazza)' : 'var(--acm-inchiostro)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono-s)',
      fontWeight: 500,
      letterSpacing: 'var(--tracking-mono)',
      textTransform: 'uppercase',
      color: c,
      border: '1px solid ' + c,
      padding: '3px 8px',
      lineHeight: 1.3,
      fontVariantNumeric: 'tabular-nums',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/editorial/FasciaDidascalica.jsx
try { (() => {
/** Fascia didascalica inferiore delle tavole: dati a sinistra, simbolo + dicitura a destra. */
function FasciaDidascalica({
  citta = 'Nome città',
  dati = 'Annata · Categoria · Tavola A',
  motto,
  scale = 1,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) auto',
      gap: 12 * scale,
      alignItems: 'center',
      background: 'var(--acm-avorio)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4 * scale,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22 * scale,
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase'
    }
  }, citta), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10 * scale,
      letterSpacing: 'var(--tracking-mono)',
      textTransform: 'uppercase',
      fontVariantNumeric: 'tabular-nums'
    }
  }, dati), motto && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-text)',
      fontStyle: 'italic',
      fontSize: 12 * scale
    }
  }, "\xAB", motto, "\xBB")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 5 * scale
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Timbro, {
    size: 30 * scale,
    variant: "simbolo"
  }), /*#__PURE__*/React.createElement(__ds_scope.Dicitura, {
    size: 8 * scale,
    align: "right"
  })));
}
Object.assign(__ds_scope, { FasciaDidascalica });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/FasciaDidascalica.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Mockup.jsx
try { (() => {
const SCENE = {
  parete: 'Dittico incorniciato su parete',
  tavolo: 'Cartoline su tavolo',
  mano: 'Cartolina in mano',
  packaging: 'Packaging / tubo',
  dettaglio: 'Dettaglio carta e stampa'
};

/** Fotografia di mockup (generata o scattata) in cornice a filetto, con didascalia mono. Senza src mostra un segnaposto che dice cosa va inserito. */
function Mockup({
  src,
  alt = '',
  scena = 'parete',
  ratio = '4/5',
  didascalia,
  fit = 'cover',
  style
}) {
  const [err, setErr] = React.useState(false);
  const ok = src && !err;
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: ratio,
      border: '1px solid var(--acm-inchiostro)',
      background: 'var(--bg-desk)',
      overflow: 'hidden'
    }
  }, ok ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt || SCENE[scena],
    onError: () => setErr(true),
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: fit,
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      padding: 16,
      textAlign: 'center',
      backgroundImage: 'linear-gradient(45deg, transparent 49.6%, var(--acm-inchiostro-12) 49.6% 50.4%, transparent 50.4%), linear-gradient(-45deg, transparent 49.6%, var(--acm-inchiostro-12) 49.6% 50.4%, transparent 50.4%)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono-s)',
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      background: 'var(--bg-desk)',
      padding: '2px 6px'
    }
  }, "Mockup"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-text)',
      fontSize: 'var(--fs-text-s)',
      background: 'var(--bg-desk)',
      padding: '2px 6px'
    }
  }, SCENE[scena] || scena))), didascalia && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono-s)',
      letterSpacing: 'var(--tracking-mono)',
      textTransform: 'uppercase',
      fontVariantNumeric: 'tabular-nums'
    }
  }, didascalia));
}
Object.assign(__ds_scope, { Mockup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Mockup.jsx", error: String((e && e.message) || e) }); }

// components/editorial/TitoloSezione.jsx
try { (() => {
/** Titolo di sezione editoriale: numero rosso in mono + titolo Archivo Black. */
function TitoloSezione({
  numero,
  children,
  size = 'l',
  style
}) {
  const fs = size === 'xl' ? 'var(--fs-display-xl)' : size === 'm' ? 'var(--fs-display-m)' : 'var(--fs-display-l)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      ...style
    }
  }, numero && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono)',
      letterSpacing: 'var(--tracking-kicker)',
      color: 'var(--acm-rosso)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, numero), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: fs,
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase'
    }
  }, children));
}
Object.assign(__ds_scope, { TitoloSezione });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/TitoloSezione.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Trama.jsx
try { (() => {
/** Trama tessile segnaposto: righe nel colore di piazza su avorio, con armatura diagonale sottile. Solo finché non arriva l'illustrazione vera. */
function Trama({
  motivo = 'righe',
  colore = 'var(--acm-piazza)',
  fondo = 'var(--acm-avorio)',
  passo = 24,
  armatura = true,
  style
}) {
  const id = 'acm-trama-' + React.useId().replace(/:/g, '');
  const p = passo,
    h = p / 2;
  let base;
  if (motivo === 'bande') base = /*#__PURE__*/React.createElement("rect", {
    width: p,
    height: h,
    style: {
      fill: colore
    }
  });else if (motivo === 'gessato') base = /*#__PURE__*/React.createElement("rect", {
    x: h - 0.75,
    width: 1.5,
    height: p,
    style: {
      fill: colore
    }
  });else if (motivo === 'quadri') base = /*#__PURE__*/React.createElement("g", {
    style: {
      fill: colore
    }
  }, /*#__PURE__*/React.createElement("rect", {
    width: h,
    height: p,
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("rect", {
    width: p,
    height: h,
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("rect", {
    width: h,
    height: h
  }));else base = /*#__PURE__*/React.createElement("rect", {
    width: h,
    height: p,
    style: {
      fill: colore
    }
  });
  return /*#__PURE__*/React.createElement("svg", {
    width: "100%",
    height: "100%",
    preserveAspectRatio: "none",
    "aria-hidden": "true",
    style: {
      display: 'block',
      position: 'absolute',
      inset: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: id + 'b',
    width: p,
    height: p,
    patternUnits: "userSpaceOnUse"
  }, base), /*#__PURE__*/React.createElement("pattern", {
    id: id + 'w',
    width: "4",
    height: "4",
    patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(45)"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "4",
    style: {
      stroke: 'var(--acm-inchiostro)'
    },
    strokeWidth: "0.6",
    opacity: "0.14"
  }))), /*#__PURE__*/React.createElement("rect", {
    width: "100%",
    height: "100%",
    style: {
      fill: fondo
    }
  }), /*#__PURE__*/React.createElement("rect", {
    width: "100%",
    height: "100%",
    fill: `url(#${id}b)`
  }), armatura && /*#__PURE__*/React.createElement("rect", {
    width: "100%",
    height: "100%",
    fill: `url(#${id}w)`
  }));
}
Object.assign(__ds_scope, { Trama });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Trama.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Cartolina.jsx
try { (() => {
const mono = {
  fontFamily: 'var(--font-mono)',
  letterSpacing: 'var(--tracking-mono)',
  textTransform: 'uppercase',
  fontVariantNumeric: 'tabular-nums'
};

/** Cartolina A6 della serie «Maglie di Carta». */
function Cartolina({
  lato = 'fronte',
  numero = '01',
  citta = 'Nome città',
  dati = 'Annata · Serie',
  motto = "Frase d'archivio o motto storico.",
  dettaglio = 'Colletto',
  children,
  width = 300,
  style
}) {
  const k = width / 300;
  const frame = {
    width,
    aspectRatio: '105/148',
    background: 'var(--acm-avorio)',
    border: '1px solid var(--acm-inchiostro)',
    padding: width * 0.06,
    boxSizing: 'border-box',
    ...style
  };
  if (lato === 'retro') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        ...frame,
        display: 'grid',
        gridTemplateRows: 'auto minmax(0,1fr) auto',
        gap: '6%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--acm-inchiostro)',
        paddingBottom: 6 * k
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Logotipo, {
      size: 18 * k
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        ...mono,
        fontSize: 9 * k
      }
    }, "N. ", numero)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8 * k
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-text)',
        fontStyle: 'italic',
        fontSize: 12 * k,
        lineHeight: 1.5
      }
    }, "\xAB", motto, "\xBB"), /*#__PURE__*/React.createElement("span", {
      style: {
        ...mono,
        fontSize: 8 * k,
        lineHeight: 1.6
      }
    }, citta, /*#__PURE__*/React.createElement("br", null), dati, /*#__PURE__*/React.createElement("br", null), "Dettaglio: ", dettaglio)), /*#__PURE__*/React.createElement("div", {
      style: {
        borderLeft: '1px solid var(--acm-inchiostro)',
        paddingLeft: 10 * k,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: 14 * k
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        height: 1,
        background: 'var(--acm-inchiostro)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        height: 1,
        background: 'var(--acm-inchiostro)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        height: 1,
        background: 'var(--acm-inchiostro)'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: '1px solid var(--acm-inchiostro)',
        paddingTop: 6 * k,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Dicitura, {
      estesa: true,
      size: 7.5 * k,
      align: "center"
    })));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      display: 'flex',
      flexDirection: 'column',
      gap: '4%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      border: '1px solid var(--acm-inchiostro)',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--acm-avorio)'
    }
  }, children || /*#__PURE__*/React.createElement(__ds_scope.Trama, {
    passo: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3 * k
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...mono,
      fontSize: 9 * k,
      color: 'var(--acm-rosso)'
    }
  }, "Maglie di Carta \xB7 N. ", numero), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20 * k,
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase'
    }
  }, citta), /*#__PURE__*/React.createElement("span", {
    style: {
      ...mono,
      fontSize: 9 * k
    }
  }, dati)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 4 * k
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Timbro, {
    size: 28 * k,
    variant: "simbolo"
  }), /*#__PURE__*/React.createElement(__ds_scope.Dicitura, {
    size: 7 * k,
    align: "right"
  }))));
}
Object.assign(__ds_scope, { Cartolina });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Cartolina.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Tavola.jsx
try { (() => {
const FILL = {
  A: 'repeating-linear-gradient(90deg, var(--acm-piazza) 0 12%, var(--acm-avorio) 12% 24%)',
  B: 'radial-gradient(circle, var(--acm-inchiostro) 28%, transparent 30%) 0 0 / 9px 9px, linear-gradient(180deg, var(--acm-avorio) 0 40%, var(--acm-piazza) 40%)'
};

/** Tavola del dittico 3:4: campo illustrato 86% + fascia 14%. */
function Tavola({
  tipo = 'A',
  citta,
  dati,
  motto,
  children,
  width = 360,
  style
}) {
  const scale = width / 360;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      aspectRatio: '3/4',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--acm-avorio)',
      padding: width * 0.05,
      boxSizing: 'border-box',
      boxShadow: 'var(--shadow-plate)',
      border: '1px solid var(--border-hair)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '86 1 0',
      minHeight: 0,
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid var(--acm-inchiostro)',
      background: children || tipo === 'A' ? 'var(--acm-avorio)' : FILL[tipo]
    }
  }, children || (tipo === 'A' ? /*#__PURE__*/React.createElement(__ds_scope.Trama, null) : null)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '14 1 0',
      minHeight: 0,
      display: 'flex',
      alignItems: 'center',
      paddingTop: '3%'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.FasciaDidascalica, {
    citta: citta,
    dati: dati || 'Annata · Categoria · Tavola ' + tipo,
    motto: motto,
    scale: scale * 0.85,
    style: {
      width: '100%'
    }
  })));
}
Object.assign(__ds_scope, { Tavola });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Tavola.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
// Icone Lucide (ISC) v0.460.0 — tratto 1,5, terminazioni vive. Sorgenti in assets/icons/.
const ICONS = {
  "arrow-left": "<path d=\"m12 19-7-7 7-7\"></path><path d=\"M19 12H5\"></path>",
  "arrow-right": "<path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path>",
  "chevron-down": "<path d=\"m6 9 6 6 6-6\"></path>",
  "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"7 10 12 15 17 10\"></polyline><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"></line>",
  "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"></path>",
  "instagram": "<rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\"></rect><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"></path><line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\"></line>",
  "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line>",
  "minus": "<path d=\"M5 12h14\"></path>",
  "plus": "<path d=\"M5 12h14\"></path><path d=\"M12 5v14\"></path>",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path d=\"m21 21-4.3-4.3\"></path>",
  "share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\"></circle><circle cx=\"6\" cy=\"12\" r=\"3\"></circle><circle cx=\"18\" cy=\"19\" r=\"3\"></circle><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"></line><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"></line>",
  "shopping-bag": "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"></path><path d=\"M3 6h18\"></path><path d=\"M16 10a4 4 0 0 1-8 0\"></path>",
  "sliders-horizontal": "<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"></line><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"></line><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"></line><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"></line><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"></line><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"></line><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"></line><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"></line><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"></line>",
  "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"></path><circle cx=\"12\" cy=\"7\" r=\"4\"></circle>",
  "x": "<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>",
  "zoom-in": "<circle cx=\"11\" cy=\"11\" r=\"8\"></circle><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"></line><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"></line><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"></line>"
};
const ICON_NAMES = Object.keys(ICONS);
function Icon({
  name,
  size = 24,
  strokeWidth = 1.5,
  color = 'currentColor',
  label,
  style,
  ...rest
}) {
  const body = ICONS[name];
  if (!body) return null;
  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    role: label ? 'img' : undefined,
    'aria-label': label,
    'aria-hidden': label ? undefined : true,
    style: {
      display: 'block',
      flexShrink: 0,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: body
    },
    ...rest
  });
}
Object.assign(__ds_scope, { ICON_NAMES, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  note = 'Progetto editoriale indipendente',
  style
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 'var(--space-4)',
      flexWrap: 'wrap',
      padding: 'var(--space-5) 0',
      borderTop: '2px solid var(--acm-inchiostro)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logotipo, {
    size: 28
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-text)',
      fontSize: 'var(--fs-text-s)'
    }
  }, note), /*#__PURE__*/React.createElement(__ds_scope.Dicitura, null));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function SiteHeader({
  links = ['Collezioni', 'Maglie di Carta', 'Archivio', 'Chi siamo'],
  active,
  style
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 'var(--space-5)',
      flexWrap: 'wrap',
      padding: 'var(--space-4) 0',
      borderBottom: '2px solid var(--acm-inchiostro)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logotipo, {
    size: 36
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-mono)',
      letterSpacing: 'var(--tracking-mono)',
      textTransform: 'uppercase',
      color: l === active ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)',
      textDecoration: l === active ? 'underline' : 'none',
      textUnderlineOffset: 6
    }
  }, l))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/sito/Carrello.jsx
try { (() => {
const {
  TitoloSezione: KTitolo,
  Button: KButton,
  Input: KInput,
  Icon: KIcon,
  Card: KCard,
  Trama: KTrama
} = window.ArchivioCalcioMinoreDesignSystem_12aca3;
function CarrelloScreen({
  items,
  setQty,
  go
}) {
  const [sent, setSent] = React.useState(false);
  const sub = items.reduce((s, i) => s + i.formato.prezzo * i.qty, 0);
  const sped = items.length ? 7 : 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-7) 0',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,520px),1fr))',
      gap: 'var(--space-7)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(KTitolo, {
    numero: String(items.length).padStart(2, '0'),
    size: "l"
  }, "Carrello"), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '2px solid var(--acm-inchiostro)'
    }
  }, items.length === 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-text)',
      padding: 'var(--space-6) 0',
      margin: 0
    }
  }, "Il carrello \xE8 vuoto. ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    }
  }, "Torna alle collezioni")), items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.key,
    style: {
      display: 'grid',
      gridTemplateColumns: '64px minmax(0,1fr) auto auto',
      gap: 'var(--space-5)',
      alignItems: 'center',
      padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--border-hair)',
      '--acm-piazza': it.piazza
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '3/4',
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid var(--acm-inchiostro)'
    }
  }, /*#__PURE__*/React.createElement(KTrama, {
    passo: 12
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      overflowWrap: 'anywhere',
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display-s)',
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase'
    }
  }, it.citta), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)'
    }
  }, it.dati, " \xB7 ", it.formato.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      border: '1px solid var(--acm-inchiostro)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": "Meno",
    onClick: () => setQty(it.key, it.qty - 1),
    style: {
      ...kitIconBtn,
      padding: 8
    }
  }, /*#__PURE__*/React.createElement(KIcon, {
    name: "minus",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      minWidth: 28,
      textAlign: 'center',
      fontVariantNumeric: 'tabular-nums'
    }
  }, it.qty), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Pi\xF9",
    onClick: () => setQty(it.key, it.qty + 1),
    style: {
      ...kitIconBtn,
      padding: 8
    }
  }, /*#__PURE__*/React.createElement(KIcon, {
    name: "plus",
    size: 16
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      minWidth: 80,
      textAlign: 'right',
      fontVariantNumeric: 'tabular-nums'
    }
  }, acmEuro(it.formato.prezzo * it.qty)))))), /*#__PURE__*/React.createElement(KCard, {
    kicker: "Riepilogo",
    title: "Ordine",
    style: {
      position: 'sticky',
      top: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, [['Subtotale', sub], ['Spedizione in tubo rigido', sped]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 'var(--fs-text-s)'
    }
  }, /*#__PURE__*/React.createElement("span", null, k), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono)'
    }
  }, acmEuro(v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      borderTop: '2px solid var(--acm-inchiostro)',
      paddingTop: 'var(--space-3)',
      marginTop: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono
    }
  }, "Totale"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display-m)',
      lineHeight: 'var(--lh-display)'
    }
  }, acmEuro(sub + sped))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      marginTop: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(KInput, {
    label: "Email",
    placeholder: "nome@esempio.it",
    hint: "Riceverai la conferma e il numero di spedizione."
  }), sent ? /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      color: 'var(--acm-rosso)'
    }
  }, "Ordine registrato \xB7 N. 0001") : /*#__PURE__*/React.createElement(KButton, {
    disabled: !items.length,
    onClick: () => setSent(true),
    style: {
      justifyContent: 'center'
    }
  }, "Procedi al pagamento")))));
}
Object.assign(window, {
  CarrelloScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/sito/Carrello.jsx", error: String((e && e.message) || e) }); }

// ui_kits/sito/Chrome.jsx
try { (() => {
const {
  Logotipo,
  Icon,
  Dicitura,
  SiteFooter
} = window.ArchivioCalcioMinoreDesignSystem_12aca3;
const kitMono = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--fs-mono)',
  letterSpacing: 'var(--tracking-mono)',
  textTransform: 'uppercase'
};
function KitHeader({
  page,
  go,
  count
}) {
  const links = [['home', 'Collezioni'], ['maglie', 'Maglie di Carta'], ['chi', 'Chi siamo']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 'var(--space-5)',
      padding: 'var(--space-4) 0',
      borderBottom: '2px solid var(--acm-inchiostro)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => go('home'),
    style: {
      background: 'none',
      border: 0,
      padding: 0,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Logotipo, {
    size: 36
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)'
    }
  }, links.map(([id, l]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(id === 'chi' ? page : 'home');
    },
    style: {
      ...kitMono,
      color: page === id ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)',
      textDecoration: page === id ? 'underline' : 'none',
      textUnderlineOffset: 6
    }
  }, l)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 20,
      background: 'var(--border-hair)'
    }
  }), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Cerca",
    style: kitIconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20
  })), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Carrello",
    onClick: () => go('carrello'),
    style: {
      ...kitIconBtn,
      gap: 6,
      color: page === 'carrello' ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-bag",
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, String(count).padStart(2, '0')))));
}
const kitIconBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  background: 'none',
  border: 0,
  padding: 4,
  cursor: 'pointer',
  color: 'var(--acm-inchiostro)'
};
function KitBreadcrumb({
  items,
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      display: 'flex',
      gap: 8,
      padding: 'var(--space-4) 0',
      color: 'var(--fg-2)'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", null, "\xB7"), it.to ? /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(it.to, it.arg);
    },
    style: {
      color: 'var(--acm-inchiostro)',
      textDecoration: 'none'
    }
  }, it.label) : /*#__PURE__*/React.createElement("span", null, it.label))));
}
function KitFooter() {
  return /*#__PURE__*/React.createElement(SiteFooter, {
    style: {
      marginTop: 'var(--space-9)'
    }
  });
}
Object.assign(window, {
  KitHeader,
  KitBreadcrumb,
  KitFooter,
  kitMono,
  kitIconBtn
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/sito/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/sito/Collezione.jsx
try { (() => {
const {
  TitoloSezione: CTitolo,
  Tavola: CTavola,
  Cartolina: CCartolina,
  Button: CButton,
  Tag: CTag
} = window.ArchivioCalcioMinoreDesignSystem_12aca3;
function CollezioneScreen({
  id,
  go
}) {
  const c = ACM_COLLEZIONI.find(x => x.id === id) || ACM_COLLEZIONI[0];
  const annate = [c.annata, '1981/82', '1989/90'].slice(0, c.dittici);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      '--acm-piazza': c.piazza
    }
  }, /*#__PURE__*/React.createElement(KitBreadcrumb, {
    go: go,
    items: [{
      label: 'Collezioni',
      to: 'home'
    }, {
      label: c.citta
    }]
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(460px,1fr))',
      gap: 'var(--space-6)',
      padding: 'var(--space-6) 0 var(--space-7)',
      borderBottom: '2px solid var(--acm-inchiostro)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(CTag, {
    tone: "rosso"
  }, "Collezione"), /*#__PURE__*/React.createElement(CTag, null, c.serie), /*#__PURE__*/React.createElement(CTag, {
    tone: "piazza"
  }, "Colore di piazza")), /*#__PURE__*/React.createElement(CTitolo, {
    size: "l",
    style: {
      overflowWrap: 'anywhere'
    }
  }, c.citta)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-text)',
      fontStyle: 'italic',
      fontSize: 'var(--fs-text-l)',
      lineHeight: 'var(--lh-text)'
    }
  }, "\xAB", c.motto, "\xBB"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)'
    }
  }, c.dittici, " dittici \xB7 ", c.cartoline, " cartoline \xB7 Stampa su carta avorio"))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--space-7) 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(CTitolo, {
    numero: "01",
    size: "m"
  }, "Dittici"), annate.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: a,
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-6)',
      alignItems: 'flex-end',
      paddingBottom: 'var(--space-7)',
      borderBottom: '1px solid var(--border-hair)'
    }
  }, /*#__PURE__*/React.createElement(CTavola, {
    tipo: "A",
    width: 250,
    citta: c.citta,
    dati: `${a} · ${c.serie} · Tavola A`
  }), /*#__PURE__*/React.createElement(CTavola, {
    tipo: "B",
    width: 250,
    citta: c.citta,
    dati: `${a} · ${c.serie} · Tavola B`
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      color: 'var(--acm-rosso)'
    }
  }, "Dittico N. ", String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display-m)',
      lineHeight: 'var(--lh-display)'
    }
  }, a), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)'
    }
  }, "Da ", acmEuro(ACM_FORMATI[1].prezzo)), /*#__PURE__*/React.createElement(CButton, {
    variant: "secondary",
    onClick: () => go('prodotto', {
      id: c.id,
      formato: 'dittico',
      annata: a
    })
  }, "Scheda"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(CTitolo, {
    numero: "02",
    size: "m"
  }, "Maglie di Carta"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-5)'
    }
  }, ['Colletto', 'Polsino', 'Trama'].map((d, i) => /*#__PURE__*/React.createElement("button", {
    key: d,
    onClick: () => go('prodotto', {
      id: c.id,
      formato: 'cartolina'
    }),
    style: {
      all: 'unset',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(CCartolina, {
    width: 200,
    numero: String(i + 1).padStart(2, '0'),
    citta: c.citta,
    dati: `${c.annata} · ${d}`
  }))))));
}
Object.assign(window, {
  CollezioneScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/sito/Collezione.jsx", error: String((e && e.message) || e) }); }

// ui_kits/sito/Home.jsx
try { (() => {
const {
  TitoloSezione,
  Tavola,
  Cartolina,
  Button,
  Tag,
  Trama,
  Mockup
} = window.ArchivioCalcioMinoreDesignSystem_12aca3;
function HomeScreen({
  go
}) {
  const first = ACM_COLLEZIONI[0];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-7)',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-8) 0',
      borderBottom: '1px solid var(--border-hair)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      flex: '1 1 380px',
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      color: 'var(--acm-rosso)'
    }
  }, "Collezione 01 \xB7 ", first.citta, " \xB7 ", first.annata), /*#__PURE__*/React.createElement(TitoloSezione, {
    size: "l"
  }, "Dittici del calcio minore"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-text-l)',
      lineHeight: 'var(--lh-text)',
      textWrap: 'pretty'
    }
  }, "Trame di maglie storiche e gradinate di provincia, stampate su carta avorio. Una collezione per citt\xE0, una tavola per annata."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => go('collezione', first.id)
  }, "Scopri la collezione"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => go('home')
  }, "Maglie di Carta"))), /*#__PURE__*/React.createElement(Mockup, {
    src: `../../assets/mockup/${first.id}-parete.jpg`,
    scena: "parete",
    ratio: "4/5",
    didascalia: `${first.citta} · ${first.annata} · Dittico`,
    style: {
      flex: '1 1 340px',
      maxWidth: 460
    }
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--space-8) 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      borderBottom: '2px solid var(--acm-inchiostro)',
      paddingBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(TitoloSezione, {
    numero: "01",
    size: "m"
  }, "Collezioni"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)'
    }
  }, ACM_COLLEZIONI.length, " citt\xE0")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(180px,1fr))',
      gap: 'var(--space-5)'
    }
  }, ACM_COLLEZIONI.map((c, i) => /*#__PURE__*/React.createElement(CollezioneTile, {
    key: c.id,
    c: c,
    n: i + 1,
    go: go
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--space-6) 0',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-7)',
      borderTop: '1px solid var(--border-hair)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      paddingTop: 'var(--space-6)',
      flex: '1 1 260px'
    }
  }, /*#__PURE__*/React.createElement(TitoloSezione, {
    numero: "02",
    size: "m"
  }, "Maglie di Carta"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-text)',
      lineHeight: 'var(--lh-text)'
    }
  }, "Cartoline A6 dedicate a colletti, polsini e trame delle maglie d'epoca. Numerate, con retro da spedire."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    onClick: () => go('prodotto', {
      id: first.id,
      formato: 'cartolina'
    })
  }, "Vedi la serie"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-5)',
      paddingTop: 'var(--space-6)',
      flex: '2 1 400px'
    }
  }, ACM_COLLEZIONI.slice(0, 3).map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      '--acm-piazza': c.piazza
    }
  }, /*#__PURE__*/React.createElement(Cartolina, {
    width: 190,
    numero: String(i + 1).padStart(2, '0'),
    citta: c.citta,
    dati: `${c.annata} · ${c.serie}`
  }))))));
}
function CollezioneTile({
  c,
  n,
  go
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => go('collezione', c.id),
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      all: 'unset',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      '--acm-piazza': c.piazza
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '3/4',
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid var(--acm-inchiostro)',
      outline: h ? '2px solid var(--acm-rosso)' : 'none',
      outlineOffset: 3
    }
  }, /*#__PURE__*/React.createElement(Trama, {
    motivo: ['righe', 'bande', 'gessato', 'quadri'][(n - 1) % 4]
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      color: 'var(--acm-rosso)'
    }
  }, "N. ", String(n).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display-s)',
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase',
      color: h ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)',
      transition: 'color .12s'
    }
  }, c.citta), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      borderTop: '1px solid var(--border-hair)',
      paddingTop: 'var(--space-2)'
    }
  }, c.annata, " \xB7 ", c.dittici, " dittici \xB7 ", c.cartoline, " cartoline"));
}
Object.assign(window, {
  HomeScreen,
  CollezioneTile
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/sito/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/sito/Prodotto.jsx
try { (() => {
const {
  Tavola: PTavola,
  Cartolina: PCartolina,
  Button: PButton,
  Tag: PTag,
  Icon: PIcon,
  Dicitura: PDicitura,
  Mockup: PMockup
} = window.ArchivioCalcioMinoreDesignSystem_12aca3;
function ProdottoScreen({
  arg,
  go,
  add
}) {
  const c = ACM_COLLEZIONI.find(x => x.id === arg?.id) || ACM_COLLEZIONI[0];
  const annata = arg?.annata || c.annata;
  const [fid, setF] = React.useState(arg?.formato || 'dittico');
  const [tav, setTav] = React.useState('A');
  const f = ACM_FORMATI.find(x => x.id === fid);
  const dati = `${annata} · ${c.serie}`;
  const rows = [['Città', c.citta], ['Annata', annata], ['Categoria', c.serie], ['Formato', f.misura], ['Carta', 'Avorio 300 g'], ['Stampa', 'Tinte piatte e retino']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      '--acm-piazza': c.piazza
    }
  }, /*#__PURE__*/React.createElement(KitBreadcrumb, {
    go: go,
    items: [{
      label: 'Collezioni',
      to: 'home'
    }, {
      label: c.citta,
      to: 'collezione',
      arg: c.id
    }, {
      label: f.label
    }]
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(360px,1fr))',
      gap: 'var(--space-7)',
      padding: 'var(--space-5) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg-desk)',
      padding: 'var(--space-7) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-5)'
    }
  }, fid === 'cartolina' ? /*#__PURE__*/React.createElement(PCartolina, {
    width: 300,
    numero: "01",
    citta: c.citta,
    dati: dati
  }) : /*#__PURE__*/React.createElement(PTavola, {
    tipo: tav,
    width: 320,
    citta: c.citta,
    dati: `${dati} · Tavola ${tav}`
  }), fid !== 'cartolina' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)'
    }
  }, ['A', 'B'].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setTav(t),
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      padding: '6px 12px',
      cursor: 'pointer',
      background: tav === t ? 'var(--acm-inchiostro)' : 'transparent',
      color: tav === t ? 'var(--acm-avorio)' : 'var(--acm-inchiostro)',
      border: '1px solid var(--acm-inchiostro)'
    }
  }, "Tavola ", t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
      gap: 'var(--space-3)',
      width: '100%',
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement(PMockup, {
    src: `../../assets/mockup/${c.id}-${fid === 'cartolina' ? 'tavolo' : 'parete'}.jpg`,
    scena: fid === 'cartolina' ? 'tavolo' : 'parete',
    ratio: "1/1"
  }), /*#__PURE__*/React.createElement(PMockup, {
    src: `../../assets/mockup/${c.id}-dettaglio.jpg`,
    scena: "dettaglio",
    ratio: "1/1"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(PTag, {
    tone: "rosso"
  }, "N. 01"), /*#__PURE__*/React.createElement(PTag, null, annata), /*#__PURE__*/React.createElement(PTag, null, c.serie)), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 'var(--fs-display-l)',
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase'
    }
  }, c.citta), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-text)',
      fontStyle: 'italic',
      fontSize: 'var(--fs-text-l)',
      lineHeight: 'var(--lh-text)'
    }
  }, "\xAB", c.motto, "\xBB"), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '2px solid var(--acm-inchiostro)',
      paddingTop: 'var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)'
    }
  }, "Formato"), ACM_FORMATI.map(x => /*#__PURE__*/React.createElement("label", {
    key: x.id,
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0,1fr) auto',
      gap: 'var(--space-3)',
      alignItems: 'center',
      padding: 'var(--space-3) var(--space-4)',
      border: '1px solid ' + (x.id === fid ? 'var(--acm-inchiostro)' : 'var(--border-hair)'),
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: "formato",
    checked: x.id === fid,
    onChange: () => setF(x.id),
    style: {
      accentColor: 'var(--acm-rosso)',
      margin: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-text)'
    }
  }, x.label, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-xs)',
      color: 'var(--fg-2)'
    }
  }, x.misura)), /*#__PURE__*/React.createElement("span", {
    style: {
      ...kitMono,
      fontVariantNumeric: 'tabular-nums'
    }
  }, acmEuro(x.prezzo))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(PButton, {
    onClick: () => {
      add({
        key: c.id + fid + annata,
        citta: c.citta,
        piazza: c.piazza,
        dati,
        formato: f
      });
      go('carrello');
    }
  }, "Aggiungi al carrello \xB7 ", acmEuro(f.prezzo)), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Preferiti",
    style: {
      ...kitIconBtn,
      border: '2px solid var(--acm-inchiostro)',
      padding: 9
    }
  }, /*#__PURE__*/React.createElement(PIcon, {
    name: "heart",
    size: 20
  }))), /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0,
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0,1fr)',
      borderTop: '1px solid var(--acm-inchiostro)'
    }
  }, rows.map(([k, v]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      ...kitMono,
      fontSize: 'var(--fs-mono-s)',
      padding: 'var(--space-2) var(--space-5) var(--space-2) 0',
      borderBottom: '1px solid var(--border-hair)',
      color: 'var(--fg-2)'
    }
  }, k), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-text-s)',
      padding: 'var(--space-2) 0',
      borderBottom: '1px solid var(--border-hair)'
    }
  }, v)))), /*#__PURE__*/React.createElement(PDicitura, {
    estesa: true
  }))));
}
Object.assign(window, {
  ProdottoScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/sito/Prodotto.jsx", error: String((e && e.message) || e) }); }

// ui_kits/sito/data.js
try { (() => {
// Dati dimostrativi del kit Sito. Città e annate d'esempio; prezzi segnaposto.
const ACM_COLLEZIONI = [{
  id: 'taranto',
  citta: 'Taranto',
  piazza: '#1F3A93',
  annata: '1977/78',
  serie: 'Serie C',
  motto: "Frase d'archivio della collezione.",
  dittici: 3,
  cartoline: 6
}, {
  id: 'avellino',
  citta: 'Avellino',
  piazza: '#1E6B3A',
  annata: '1973/74',
  serie: 'Serie C',
  motto: "Frase d'archivio della collezione.",
  dittici: 2,
  cartoline: 4
}, {
  id: 'salerno',
  citta: 'Salerno',
  piazza: '#7A1F2B',
  annata: '1966/67',
  serie: 'Serie C',
  motto: "Frase d'archivio della collezione.",
  dittici: 3,
  cartoline: 5
}, {
  id: 'lecce',
  citta: 'Lecce',
  piazza: '#C8102E',
  annata: '1975/76',
  serie: 'Serie C',
  motto: "Frase d'archivio della collezione.",
  dittici: 2,
  cartoline: 4
}];
const ACM_FORMATI = [{
  id: 'dittico',
  label: 'Dittico A + B',
  misura: '2 × 30 × 40 cm',
  prezzo: 90
}, {
  id: 'tavola',
  label: 'Tavola singola',
  misura: '30 × 40 cm',
  prezzo: 50
}, {
  id: 'cartolina',
  label: 'Cartolina A6',
  misura: '10,5 × 14,8 cm',
  prezzo: 4
}];
const acmEuro = n => '€ ' + n.toFixed(2).replace('.', ',');
Object.assign(window, {
  ACM_COLLEZIONI,
  ACM_FORMATI,
  acmEuro
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/sito/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Dicitura = __ds_scope.Dicitura;

__ds_ns.Logotipo = __ds_scope.Logotipo;

__ds_ns.Timbro = __ds_scope.Timbro;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Cartolina = __ds_scope.Cartolina;

__ds_ns.FasciaDidascalica = __ds_scope.FasciaDidascalica;

__ds_ns.Mockup = __ds_scope.Mockup;

__ds_ns.Tavola = __ds_scope.Tavola;

__ds_ns.TitoloSezione = __ds_scope.TitoloSezione;

__ds_ns.Trama = __ds_scope.Trama;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

})();
