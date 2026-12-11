const { TitoloSezione, Tavola, Cartolina, Button, Tag, Trama, Mockup } = window.ArchivioCalcioMinoreDesignSystem_12aca3;

function HomeScreen({ go }) {
  const first = ACM_COLLEZIONI[0];
  return (
    <div>
      <section style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-7)', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-8) 0', borderBottom: '1px solid var(--border-hair)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', flex: '1 1 380px', maxWidth: 560 }}>
          <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', color: 'var(--acm-rosso)' }}>Collezione 01 · {first.citta} · {first.annata}</span>
          <TitoloSezione size="l">Dittici del calcio minore</TitoloSezione>
          <p style={{ margin: 0, fontSize: 'var(--fs-text-l)', lineHeight: 'var(--lh-text)', textWrap: 'pretty' }}>Trame di maglie storiche e gradinate di provincia, stampate su carta avorio. Una collezione per città, una tavola per annata.</p>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button onClick={() => go('collezione', first.id)}>Scopri la collezione</Button>
            <Button variant="secondary" onClick={() => go('home')}>Maglie di Carta</Button>
          </div>
        </div>
        <Mockup src={`../../assets/mockup/${first.id}-parete.jpg`} scena="parete" ratio="4/5" didascalia={`${first.citta} · ${first.annata} · Dittico`} style={{ flex: '1 1 340px', maxWidth: 460 }} />
      </section>

      <section style={{ padding: 'var(--space-8) 0', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2px solid var(--acm-inchiostro)', paddingBottom: 'var(--space-4)' }}>
          <TitoloSezione numero="01" size="m">Collezioni</TitoloSezione>
          <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)' }}>{ACM_COLLEZIONI.length} città</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px,1fr))', gap: 'var(--space-5)' }}>
          {ACM_COLLEZIONI.map((c, i) => <CollezioneTile key={c.id} c={c} n={i + 1} go={go} />)}
        </div>
      </section>

      <section style={{ padding: 'var(--space-6) 0', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-7)', borderTop: '1px solid var(--border-hair)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', paddingTop: 'var(--space-6)', flex: '1 1 260px' }}>
          <TitoloSezione numero="02" size="m">Maglie di Carta</TitoloSezione>
          <p style={{ margin: 0, fontSize: 'var(--fs-text)', lineHeight: 'var(--lh-text)' }}>Cartoline A6 dedicate a colletti, polsini e trame delle maglie d'epoca. Numerate, con retro da spedire.</p>
          <div><Button variant="ghost" onClick={() => go('prodotto', { id: first.id, formato: 'cartolina' })}>Vedi la serie</Button></div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-5)', paddingTop: 'var(--space-6)', flex: '2 1 400px' }}>
          {ACM_COLLEZIONI.slice(0, 3).map((c, i) => (
            <div key={c.id} style={{ '--acm-piazza': c.piazza }}><Cartolina width={190} numero={String(i + 1).padStart(2, '0')} citta={c.citta} dati={`${c.annata} · ${c.serie}`} /></div>
          ))}
        </div>
      </section>
    </div>
  );
}

function CollezioneTile({ c, n, go }) {
  const [h, setH] = React.useState(false);
  return (
    <button onClick={() => go('collezione', c.id)} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ all: 'unset', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', '--acm-piazza': c.piazza }}>
      <div style={{ aspectRatio: '3/4', position: 'relative', overflow: 'hidden', border: '1px solid var(--acm-inchiostro)', outline: h ? '2px solid var(--acm-rosso)' : 'none', outlineOffset: 3 }}><Trama motivo={['righe', 'bande', 'gessato', 'quadri'][(n - 1) % 4]} /></div>
      <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', color: 'var(--acm-rosso)' }}>N. {String(n).padStart(2, '0')}</span>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-display-s)', lineHeight: 'var(--lh-display)', textTransform: 'uppercase', color: h ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)', transition: 'color .12s' }}>{c.citta}</span>
      <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', borderTop: '1px solid var(--border-hair)', paddingTop: 'var(--space-2)' }}>{c.annata} · {c.dittici} dittici · {c.cartoline} cartoline</span>
    </button>
  );
}

Object.assign(window, { HomeScreen, CollezioneTile });
