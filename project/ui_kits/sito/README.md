# UI kit · Sito

Negozio online di Archivio Calcio Minore. **Progetto nuovo**: il sito non esiste ancora, quindi queste schermate non ricostruiscono un prodotto esistente ma applicano il design system alle esigenze del brief.

Schermate (click-through in `index.html`):
- **Home** — apertura con dittico della collezione in evidenza, griglia collezioni per città, serie Maglie di Carta.
- **Collezione** — una città: dittici per annata (Tavola A + B), cartoline della serie.
- **Prodotto** — scheda con anteprima su fondo «scrivania», scelta formato, dati tecnici a filetti.
- **Carrello** — righe a filetto, quantità, riepilogo in `Card`, email.

File: `data.js` (dati d'esempio, prezzi segnaposto), `Chrome.jsx` (header con icone carrello/cerca, breadcrumb, footer), `Home.jsx`, `Collezione.jsx`, `Prodotto.jsx`, `Carrello.jsx`.

Note: il colore di piazza si imposta sovrascrivendo `--acm-piazza` sul contenitore della collezione. Le illustrazioni sono i riempitivi segnaposto dei componenti `Tavola` e `Cartolina`.
