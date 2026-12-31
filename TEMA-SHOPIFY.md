# Tema Shopify · Archivio Calcio Minore

Tema Online Store 2.0 nella radice di questo repository (cartelle `assets`, `config`, `layout`, `locales`, `sections`, `snippets`, `templates`), costruito sul design system in `project/` (token, componenti, kit `ui_kits/sito`). Carrello e checkout sono quelli nativi di Shopify; nessuna integrazione esterna.

## Pubblicazione

**Collegamento GitHub** (consigliato): *Negozio online → Temi → Aggiungi tema → Collega da GitHub*, repository `magliedicarta`, branch `main`. Le modifiche fatte dall'editor del tema tornano su GitHub come commit. Le cartelle `project/` e `chats/` e i file `.md` non fanno parte del tema.

**Invio automatico (GitHub Actions + Theme Access)**, senza collegare account GitHub a Shopify: a ogni modifica nel repository `.github/workflows/shopify-anteprima.yml` aggiorna il tema non pubblicato «Anteprima Claude». Serve una volta sola: password dell'app Shopify *Theme Access* come secret `SHOPIFY_CLI_THEME_TOKEN` e dominio `xxx.myshopify.com` come variabile `SHOPIFY_FLAG_STORE` (GitHub → Settings → Secrets and variables → Actions). La pubblicazione resta manuale.

Le impostazioni del tema non vengono mai prese da `config/settings_data.json` del repository: una nuova prova parte da quelle del tema online, gli invii successivi lasciano quelle della prova. Per cambiarne una dal repository si modifica `.github/impostazioni-anteprima.json`: in quell'invio la prova riparte dalle impostazioni online con quei valori sopra.

**Shopify CLI**, per l'anteprima in locale:

```bash
cd magliedicarta
shopify theme dev --store <negozio>.myshopify.com    # anteprima locale
shopify theme push --unpublished                     # carica come tema non pubblicato
```

**Senza CLI:** comprimi le cartelle del tema (`assets`, `config`, `layout`, `locales`, `sections`, `snippets`, `templates` alla radice dello zip) e caricalo da *Negozio online → Temi → Aggiungi tema → Carica file zip*.

## Configurazione del negozio

1. **Lingua:** italiano come lingua predefinita.
2. **Formato valuta** (*Impostazioni → Generali → Valuta → Formattazione*): `€ {{amount_with_comma_separator}}` per ottenere «€ 90,00» come nel design.
3. **Menu `main-menu`:** Collezioni (`/collections`), Maglie di Carta, Chi siamo.
4. **Collezioni:** una per città (Taranto, Avellino…).
5. **Prodotti:**
   - un prodotto per dittico (città + annata), **tipo prodotto `Dittico`**, opzione **Formato** con le varianti `Dittico A + B` (due stampe A3 separate), `Tavola singola`, `Cartolina A6`;
   - le cartoline della serie Maglie di Carta come prodotti a sé, **tipo prodotto `Cartolina`**.
   Vedi «Pagine delle collezioni» per come vengono mostrati.

### Pagine delle collezioni

`sections/main-collection.liquid` ha tre forme, scelte da sola:

- **Città** (metafield `custom.annata`): racconto della città, poi un riquadro per ogni articolo, sempre nello stesso ordine (set con due A3, set con due A4, maglia, stadio). Ogni riquadro apre la scheda già sulla variante giusta (`snippets/articoli-citta.liquid`). Il racconto si modifica nell'editor (blocchi «Racconto di una città») o con il metafield `custom.racconto`.
- **Cartoline** (solo prodotti `Cartolina` e cofanetti): il cofanetto, poi le quattro cartoline che contiene, senza prezzo: una cartolina non si vende mai da sola.
- **Tutte le altre**, `/collections/all` compresa: gli articoli raggruppati per città. Se l'handle contiene `stampe`, solo le stampe.

Le sezioni non hanno più un numero: i numeri restano a fascicoli e cartoline.

### Set di una città e galleria

- **Set di una città:** un prodotto per città, titolo che comincia con la città (`Catania · Set tavole e cartolina`), tipo `Set`, opzione **Composizione** (`Due A3`, `Due A4`), cartolina sempre in omaggio. Nelle stampe la cartolina si aggiunge solo con il formato `A3 + cartolina`. La scheda prende annata, serie, motto e colore dalla collezione della città.
- **Da dove vengono le foto:** per le quattro città dal tema, sempre complete di cartolina. Con *Impostazioni tema → Foto dei set → Usa le foto caricate nei prodotti* valgono invece le regole qui sotto.
- **Foto grande:** la foto orizzontale assegnata alla variante; se manca, `tris-<città>.jpg` o `tris-a4-<città>.jpg` dagli asset.
- **Che cosa ricevi:** sopra la foto, le due tavole e la cartolina in scala, nelle misure della variante (`snippets/composizione-set.liquid`).
- **Galleria:** tutte le altre foto caricate nel prodotto, senza limite, nell'ordine di Shopify; il testo alternativo fa da didascalia. Nelle stampe si parte dalla terza foto. Se non ce ne sono: `dettaglio-a|b-<città>.jpg` e, nei set, anche `tavola-a|b-` e `cartolina-<città>.jpg`.
- I set con l'opzione **Piazza** (un prodotto per tutte le città) continuano a funzionare, con le foto della piazza scelta dagli asset.

## Home «Prossimamente» (pre-lancio)

Finché il negozio non ha prodotti, la home mostra la sezione **Prossimamente**: manifesto, anteprima delle prime città, iscrizione alla newsletter.

- **Accendere / spegnere:** *Personalizza → Impostazioni tema → Prossimamente → Negozio in arrivo*. Con la spunta la sezione compare e l'apertura «dittico» si nasconde; togliendola torna la home normale, senza toccare codice.
- **Città:** blocchi «Città» della sezione (nome, dati, motto, stampe, mockup). I mockup di Catania, Foggia, Matera e Taranto sono già negli asset del tema (`mockup-<città>.jpg`, `mockup-apertura.jpg`); una foto caricata dall'editor ha la precedenza. Se scegli una collezione che ha prodotti, la scheda mostra il pulsante «Preordina» verso la collezione.
- **Newsletter:** modulo cliente nativo di Shopify. Gli iscritti finiscono in *Clienti* con i tag `newsletter` e `prossimamente` e il consenso al marketing via email; al lancio crea un codice sconto e mandalo da Shopify Email a quel segmento. La promessa di sconto si modifica nei testi della sezione.
- **Sezioni vuote:** «Collezioni» e «Maglie di Carta» si nascondono da sole finché nessuna collezione ha prodotti (nell'editor resta una nota).

## Scheda cartoline A6 e cofanetto

Per il set A6 «Maglie di Carta» c'è il modello prodotto **`cartoline`** (*Prodotto → Modello del tema → cartoline*).

- **Prodotto:** un prodotto «Set A6» con opzione **Piazza** (Catania, Foggia, Matera, Taranto).
- **Foto**, nell'ordine: 1 scatto principale del set, 2 flat-lay delle quattro piazze, 3 macro della carta. Se il prodotto non ha immagini, il tema usa quelle negli asset (`cartoline-set.jpg`, `cartoline-piazze.jpg`, `cartoline-macro.jpg`). Il macro va nella fascia «220 g». Se ogni variante ha la foto della sua cartolina, la foto principale segue la piazza scelta e le altre due arrivano dagli asset.
- **Cofanetto:** sotto la scheda c'è la sezione «Cofanetto cartoline». Scegli nell'editor il prodotto cofanetto (4 cartoline, una per piazza): compaiono prezzo e pulsante. Foto: packaging (`cofanetto.jpg`, oppure l'immagine principale del prodotto cofanetto), flat-lay delle cartoline e dettaglio (`cofanetto-dettaglio.jpg`).

## Foto delle varianti

Nella scheda prodotto la variante scelta comanda la foto (Tavola A, Tavola B, dittico; per i set la piazza). Ordine di ricerca: metafield → foto assegnata alla variante in Shopify → file negli asset del tema per città (`tavola-a-<città>.jpg`, `tavola-b-…`, `tavola-a-b-…`). Il ruolo si ricava dal titolo della variante (`snippets/ruolo-variante.liquid`), quindi l'ordine delle foto non conta. Le tavole e le cartoline verticali già complete di titolo si vedono intere. Nei set, se alla variante è assegnata una tavola verticale, il tema mostra il set completo dagli asset (`tris-<città>.jpg`, `tris-a4-<città>.jpg`, `snippets/foto-set.liquid`). Le foto d'ambiente senza immagine non compaiono.

## Preordini

Shopify non ha un preordine nativo: il tema lo gestisce così.

1. Sul prodotto aggiungi il tag `preordine` (oppure il metafield booleano `custom.preordine`).
2. Sulle varianti attiva **Continua a vendere quando esaurito** (con quantità 0), altrimenti il pulsante resta «Esaurito».
3. In *Impostazioni tema → Prossimamente e preordini* scrivi la **spedizione prevista** (per prodotto: metafield `custom.spedizione_prevista`, testo).

Il pulsante diventa «Preordina», sotto compare la nota con la data, e la riga d'ordine porta la proprietà «Preordine: Spedizione prevista …», visibile nel carrello e nell'ordine in admin. Il pagamento è incassato subito, come un ordine normale.

## Metafield (Impostazioni → Dati personalizzati)

Tutti nel namespace `custom`. Nessuno è obbligatorio: se mancano, il tema usa i segnaposto.

**Collezione**

| Chiave | Tipo | Uso |
|---|---|---|
| `piazza` | Colore | Colore di piazza della città (trame, tag, Tavola B) |
| `annata` | Testo a riga singola | «1977/78» nei riquadri e nell'apertura |
| `serie` | Testo a riga singola | «Serie C» |
| `motto` | Testo a riga singola | Frase d'archivio, tra caporali |
| `motivo` | Testo a riga singola | `righe`, `bande`, `gessato` o `quadri` (trama segnaposto) |

**Prodotto**

| Chiave | Tipo | Uso |
|---|---|---|
| `citta` | Testo | Se manca: titolo della prima collezione |
| `annata`, `serie`, `motto`, `numero`, `motivo` | Testo | Come sopra; `numero` = «01» |
| `dettaglio` | Testo | Cartoline: Colletto, Polsino, Trama |
| `piazza` | Colore | Sovrascrive quello della collezione |
| `tavola_a`, `tavola_b` | File (immagine) | Illustrazioni vere delle tavole |
| `fronte` | File (immagine) | Fronte illustrato della cartolina |
| `mockup_parete`, `mockup_tavolo`, `mockup_dettaglio` | File (immagine) | Foto di mockup (Gemini) |
| `carta`, `stampa` | Testo | Sovrascrivono «Avorio 300 g» e «Tinte piatte e retino» |

**Variante:** `misura` (testo), per esempio «2 × 30 × 40 cm». Se manca, il tema la ricava dal nome del formato.

## Mockup

Finché le foto non ci sono, ogni riquadro mostra il segnaposto del componente `Mockup` con il nome della scena (parete, tavolo, dettaglio). La foto della home si carica dall'editor del tema (sezione «Apertura · dittico»); quelle di prodotto dai metafield. Regole e prompt in `project/guidelines/mockup.md`.

## Differenze rispetto al prototipo

- **Email nel carrello:** tolta, perché il checkout Shopify la chiede già. Resta la nota «Riceverai la conferma…».
- **Spedizione:** Shopify la calcola nel checkout, quindi il riepilogo mostra un testo («Al pagamento», modificabile) invece dei 7 € fissi.
- **Preferiti:** il cuore salva nel browser del visitatore (nessun account).
- **Carrello su desktop:** lista e riepilogo stanno affiancati. Nel prototipo il riepilogo finiva sotto la lista anche a 1280 px.
- **Menu su telefono:** sotto gli 860 px le voci passano in un menu a tendina (icona `menu`).
- **Trama:** resa in CSS invece che in SVG. Stesso aspetto, nessun id da gestire.

## Struttura

- `layout/` — `theme.liquid` (font locali, header/footer group), `password.liquid`
- `sections/` — header, footer, `prossimamente`, `hero-dittico`, `collezioni-griglia`, `maglie-di-carta`, `main-collection`, `main-product`, `main-cart`, pagine di servizio
- `snippets/` — componenti del design system: `timbro`, `logotipo`, `dicitura`, `icon`, `trama`, `tavola`, `fascia-didascalica`, `cartolina`, `mockup`, `titolo-sezione`, `collezione-tile`
- `assets/` — `acm.css` (token e componenti), `acm.js`, font TTF con licenze OFL, favicon
- `locales/it.default.json` — testi dell'interfaccia

## SEO

- `snippets/seo-meta.liquid`: title, meta description, Open Graph e Twitter. I campi SEO dell'admin (titolo e descrizione per i motori di ricerca) vincono sempre; se mancano, prodotti e collezioni ricevono un suffisso descrittivo («Stampa illustrata A4 e A3», «Cartolina illustrata A6», «Stampe e cartoline di calcio»). Ricerca, carrello e filtri per tag sono `noindex, follow`.
- `snippets/dati-strutturati.liquid`: JSON-LD Organization + WebSite (home), Product con un'offerta per variante e disponibilità `PreOrder` per i preordini, BreadcrumbList su prodotti e collezioni. Il marchio dichiarato è sempre il negozio.
- Impostazioni tema → SEO e condivisione: descrizione predefinita, immagine per le condivisioni (1200 × 630), logo per Google, profilo Instagram.
- Font in WOFF2 (circa un terzo del peso dei TTF); i TTF originali restano in `project/assets/fonts`.
