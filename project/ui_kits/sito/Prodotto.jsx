const { Tavola: PTavola, Cartolina: PCartolina, Button: PButton, Tag: PTag, Icon: PIcon, Dicitura: PDicitura, Mockup: PMockup } = window.ArchivioCalcioMinoreDesignSystem_12aca3;

function ProdottoScreen({ arg, go, add }) {
  const c = ACM_COLLEZIONI.find(x => x.id === arg?.id) || ACM_COLLEZIONI[0];
  const annata = arg?.annata || c.annata;
  const [fid, setF] = React.useState(arg?.formato || 'dittico');
  const [tav, setTav] = React.useState('A');
  const f = ACM_FORMATI.find(x => x.id === fid);
  const dati = `${annata} · ${c.serie}`;
  const rows = [['Città', c.citta], ['Annata', annata], ['Categoria', c.serie], ['Formato', f.misura], ['Carta', 'Avorio 300 g'], ['Stampa', 'Tinte piatte e retino']];
  return (
    <div style={{ '--acm-piazza': c.piazza }}>
      <KitBreadcrumb go={go} items={[{ label: 'Collezioni', to: 'home' }, { label: c.citta, to: 'collezione', arg: c.id }, { label: f.label }]} />
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px,1fr))', gap: 'var(--space-7)', padding: 'var(--space-5) 0' }}>
        <div style={{ background: 'var(--bg-desk)', padding: 'var(--space-7) var(--space-4)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-5)' }}>
          {fid === 'cartolina'
            ? <PCartolina width={300} numero="01" citta={c.citta} dati={dati} />
            : <PTavola tipo={tav} width={320} citta={c.citta} dati={`${dati} · Tavola ${tav}`} />}
          {fid !== 'cartolina' && (
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              {['A', 'B'].map(t => <button key={t} onClick={() => setTav(t)} style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', padding: '6px 12px', cursor: 'pointer', background: tav === t ? 'var(--acm-inchiostro)' : 'transparent', color: tav === t ? 'var(--acm-avorio)' : 'var(--acm-inchiostro)', border: '1px solid var(--acm-inchiostro)' }}>Tavola {t}</button>)}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 'var(--space-3)', width: '100%', maxWidth: 420 }}>
            <PMockup src={`../../assets/mockup/${c.id}-${fid === 'cartolina' ? 'tavolo' : 'parete'}.jpg`} scena={fid === 'cartolina' ? 'tavolo' : 'parete'} ratio="1/1" />
            <PMockup src={`../../assets/mockup/${c.id}-dettaglio.jpg`} scena="dettaglio" ratio="1/1" />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}><PTag tone="rosso">N. 01</PTag><PTag>{annata}</PTag><PTag>{c.serie}</PTag></div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--fs-display-l)', lineHeight: 'var(--lh-display)', textTransform: 'uppercase' }}>{c.citta}</h1>
          <p style={{ margin: 0, fontFamily: 'var(--font-text)', fontStyle: 'italic', fontSize: 'var(--fs-text-l)', lineHeight: 'var(--lh-text)' }}>«{c.motto}»</p>

          <div style={{ borderTop: '2px solid var(--acm-inchiostro)', paddingTop: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)' }}>Formato</span>
            {ACM_FORMATI.map(x => (
              <label key={x.id} style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto', gap: 'var(--space-3)', alignItems: 'center', padding: 'var(--space-3) var(--space-4)', border: '1px solid ' + (x.id === fid ? 'var(--acm-inchiostro)' : 'var(--border-hair)'), cursor: 'pointer' }}>
                <input type="radio" name="formato" checked={x.id === fid} onChange={() => setF(x.id)} style={{ accentColor: 'var(--acm-rosso)', margin: 0 }} />
                <span style={{ fontSize: 'var(--fs-text)' }}>{x.label} <span style={{ ...kitMono, fontSize: 'var(--fs-mono-xs)', color: 'var(--fg-2)' }}>{x.misura}</span></span>
                <span style={{ ...kitMono, fontVariantNumeric: 'tabular-nums' }}>{acmEuro(x.prezzo)}</span>
              </label>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
            <PButton onClick={() => { add({ key: c.id + fid + annata, citta: c.citta, piazza: c.piazza, dati, formato: f }); go('carrello'); }}>Aggiungi al carrello · {acmEuro(f.prezzo)}</PButton>
            <button aria-label="Preferiti" style={{ ...kitIconBtn, border: '2px solid var(--acm-inchiostro)', padding: 9 }}><PIcon name="heart" size={20} /></button>
          </div>

          <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', borderTop: '1px solid var(--acm-inchiostro)' }}>
            {rows.map(([k, v]) => (
              <React.Fragment key={k}>
                <dt style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', padding: 'var(--space-2) var(--space-5) var(--space-2) 0', borderBottom: '1px solid var(--border-hair)', color: 'var(--fg-2)' }}>{k}</dt>
                <dd style={{ margin: 0, fontSize: 'var(--fs-text-s)', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--border-hair)' }}>{v}</dd>
              </React.Fragment>
            ))}
          </dl>
          <PDicitura estesa />
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ProdottoScreen });
