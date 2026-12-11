const { TitoloSezione: CTitolo, Tavola: CTavola, Cartolina: CCartolina, Button: CButton, Tag: CTag } = window.ArchivioCalcioMinoreDesignSystem_12aca3;

function CollezioneScreen({ id, go }) {
  const c = ACM_COLLEZIONI.find(x => x.id === id) || ACM_COLLEZIONI[0];
  const annate = [c.annata, '1981/82', '1989/90'].slice(0, c.dittici);
  return (
    <div style={{ '--acm-piazza': c.piazza }}>
      <KitBreadcrumb go={go} items={[{ label: 'Collezioni', to: 'home' }, { label: c.citta }]} />
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px,1fr))', gap: 'var(--space-6)', padding: 'var(--space-6) 0 var(--space-7)', borderBottom: '2px solid var(--acm-inchiostro)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}><CTag tone="rosso">Collezione</CTag><CTag>{c.serie}</CTag><CTag tone="piazza">Colore di piazza</CTag></div>
          <CTitolo size="l" style={{ overflowWrap: 'anywhere' }}>{c.citta}</CTitolo>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', justifyContent: 'flex-end' }}>
          <p style={{ margin: 0, fontFamily: 'var(--font-text)', fontStyle: 'italic', fontSize: 'var(--fs-text-l)', lineHeight: 'var(--lh-text)' }}>«{c.motto}»</p>
          <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)' }}>{c.dittici} dittici · {c.cartoline} cartoline · Stampa su carta avorio</span>
        </div>
      </section>

      <section style={{ padding: 'var(--space-7) 0', display: 'flex', flexDirection: 'column', gap: 'var(--space-7)' }}>
        <CTitolo numero="01" size="m">Dittici</CTitolo>
        {annate.map((a, i) => (
          <div key={a} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)', alignItems: 'flex-end', paddingBottom: 'var(--space-7)', borderBottom: '1px solid var(--border-hair)' }}>
            <CTavola tipo="A" width={250} citta={c.citta} dati={`${a} · ${c.serie} · Tavola A`} />
            <CTavola tipo="B" width={250} citta={c.citta} dati={`${a} · ${c.serie} · Tavola B`} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
              <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', color: 'var(--acm-rosso)' }}>Dittico N. {String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-display-m)', lineHeight: 'var(--lh-display)' }}>{a}</span>
              <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)' }}>Da {acmEuro(ACM_FORMATI[1].prezzo)}</span>
              <CButton variant="secondary" onClick={() => go('prodotto', { id: c.id, formato: 'dittico', annata: a })}>Scheda</CButton>
            </div>
          </div>
        ))}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <CTitolo numero="02" size="m">Maglie di Carta</CTitolo>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-5)' }}>
          {['Colletto', 'Polsino', 'Trama'].map((d, i) => (
            <button key={d} onClick={() => go('prodotto', { id: c.id, formato: 'cartolina' })} style={{ all: 'unset', cursor: 'pointer' }}>
              <CCartolina width={200} numero={String(i + 1).padStart(2, '0')} citta={c.citta} dati={`${c.annata} · ${d}`} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { CollezioneScreen });
