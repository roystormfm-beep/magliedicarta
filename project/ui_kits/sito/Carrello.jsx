const { TitoloSezione: KTitolo, Button: KButton, Input: KInput, Icon: KIcon, Card: KCard, Trama: KTrama } = window.ArchivioCalcioMinoreDesignSystem_12aca3;

function CarrelloScreen({ items, setQty, go }) {
  const [sent, setSent] = React.useState(false);
  const sub = items.reduce((s, i) => s + i.formato.prezzo * i.qty, 0);
  const sped = items.length ? 7 : 0;
  return (
    <div style={{ padding: 'var(--space-7) 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,520px),1fr))', gap: 'var(--space-7)', alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <KTitolo numero={String(items.length).padStart(2, '0')} size="l">Carrello</KTitolo>
        <div style={{ borderTop: '2px solid var(--acm-inchiostro)' }}>
          {items.length === 0 && <p style={{ fontSize: 'var(--fs-text)', padding: 'var(--space-6) 0', margin: 0 }}>Il carrello è vuoto. <a href="#" onClick={e => { e.preventDefault(); go('home'); }}>Torna alle collezioni</a></p>}
          {items.map(it => (
            <div key={it.key} style={{ display: 'grid', gridTemplateColumns: '64px minmax(0,1fr) auto auto', gap: 'var(--space-5)', alignItems: 'center', padding: 'var(--space-4) 0', borderBottom: '1px solid var(--border-hair)', '--acm-piazza': it.piazza }}>
              <div style={{ aspectRatio: '3/4', position: 'relative', overflow: 'hidden', border: '1px solid var(--acm-inchiostro)' }}><KTrama passo={12} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                <span style={{ overflowWrap: 'anywhere', fontFamily: 'var(--font-display)', fontSize: 'var(--fs-display-s)', lineHeight: 'var(--lh-display)', textTransform: 'uppercase' }}>{it.citta}</span>
                <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)' }}>{it.dati} · {it.formato.label}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--acm-inchiostro)' }}>
                <button aria-label="Meno" onClick={() => setQty(it.key, it.qty - 1)} style={{ ...kitIconBtn, padding: 8 }}><KIcon name="minus" size={16} /></button>
                <span style={{ ...kitMono, minWidth: 28, textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>{it.qty}</span>
                <button aria-label="Più" onClick={() => setQty(it.key, it.qty + 1)} style={{ ...kitIconBtn, padding: 8 }}><KIcon name="plus" size={16} /></button>
              </div>
              <span style={{ ...kitMono, minWidth: 80, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{acmEuro(it.formato.prezzo * it.qty)}</span>
            </div>
          ))}
        </div>
      </div>

      <KCard kicker="Riepilogo" title="Ordine" style={{ position: 'sticky', top: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {[['Subtotale', sub], ['Spedizione in tubo rigido', sped]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-text-s)' }}><span>{k}</span><span style={{ ...kitMono, fontSize: 'var(--fs-mono)' }}>{acmEuro(v)}</span></div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '2px solid var(--acm-inchiostro)', paddingTop: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
            <span style={{ ...kitMono }}>Totale</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-display-m)', lineHeight: 'var(--lh-display)' }}>{acmEuro(sub + sped)}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
            <KInput label="Email" placeholder="nome@esempio.it" hint="Riceverai la conferma e il numero di spedizione." />
            {sent
              ? <span style={{ ...kitMono, color: 'var(--acm-rosso)' }}>Ordine registrato · N. 0001</span>
              : <KButton disabled={!items.length} onClick={() => setSent(true)} style={{ justifyContent: 'center' }}>Procedi al pagamento</KButton>}
          </div>
        </div>
      </KCard>
    </div>
  );
}

Object.assign(window, { CarrelloScreen });
