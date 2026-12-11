const { Logotipo, Icon, Dicitura, SiteFooter } = window.ArchivioCalcioMinoreDesignSystem_12aca3;

const kitMono = { fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', letterSpacing: 'var(--tracking-mono)', textTransform: 'uppercase' };

function KitHeader({ page, go, count }) {
  const links = [['home', 'Collezioni'], ['maglie', 'Maglie di Carta'], ['chi', 'Chi siamo']];
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-5)', padding: 'var(--space-4) 0', borderBottom: '2px solid var(--acm-inchiostro)' }}>
      <button onClick={() => go('home')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}><Logotipo size={36} /></button>
      <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
        {links.map(([id, l]) => (
          <a key={id} href="#" onClick={e => { e.preventDefault(); go(id === 'chi' ? page : 'home'); }} style={{ ...kitMono, color: page === id ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)', textDecoration: page === id ? 'underline' : 'none', textUnderlineOffset: 6 }}>{l}</a>
        ))}
        <span style={{ width: 1, height: 20, background: 'var(--border-hair)' }}></span>
        <button aria-label="Cerca" style={kitIconBtn}><Icon name="search" size={20} /></button>
        <button aria-label="Carrello" onClick={() => go('carrello')} style={{ ...kitIconBtn, gap: 6, color: page === 'carrello' ? 'var(--acm-rosso)' : 'var(--acm-inchiostro)' }}>
          <Icon name="shopping-bag" size={20} />
          <span style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', fontVariantNumeric: 'tabular-nums' }}>{String(count).padStart(2, '0')}</span>
        </button>
      </nav>
    </header>
  );
}
const kitIconBtn = { display: 'inline-flex', alignItems: 'center', background: 'none', border: 0, padding: 4, cursor: 'pointer', color: 'var(--acm-inchiostro)' };

function KitBreadcrumb({ items, go }) {
  return (
    <div style={{ ...kitMono, fontSize: 'var(--fs-mono-s)', display: 'flex', gap: 8, padding: 'var(--space-4) 0', color: 'var(--fg-2)' }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span>·</span>}
          {it.to ? <a href="#" onClick={e => { e.preventDefault(); go(it.to, it.arg); }} style={{ color: 'var(--acm-inchiostro)', textDecoration: 'none' }}>{it.label}</a> : <span>{it.label}</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function KitFooter() { return <SiteFooter style={{ marginTop: 'var(--space-9)' }} />; }

Object.assign(window, { KitHeader, KitBreadcrumb, KitFooter, kitMono, kitIconBtn });
