# Mockup fotografici

I mockup mostrano tavole, dittici e cartoline come oggetti reali. Si generano con un modello di immagini (es. Gemini) partendo dal file della tavola, poi si salvano in `assets/mockup/` e si inseriscono con il componente `Mockup`.

## Regole
- **Prodotto fedele:** la tavola nel mockup deve essere quella vera (caricare il file della tavola come riferimento). Griglia 3:4, fascia didascalica e simbolo devono restare leggibili e non deformati.
- **Ambiente:** interni sobri, pareti chiare calde (avorio, intonaco, legno naturale). Luce naturale laterale morbida. Niente ambienti di lusso, niente neon.
- **Palette:** toni caldi e desaturati, coerenti con avorio `#F2EBDD`, inchiostro `#1C1C1C`, rosso archivio `#C8102E`. Nessun filtro vintage forzato.
- **Vietato:** volti, persone riconoscibili, stemmi e loghi di club, sponsor, maglie ufficiali riconoscibili, stadi d'autore, testo inventato sulle pareti.
- **Mani:** ammesse solo per le cartoline, senza volto, senza anelli o tatuaggi in evidenza.
- **Cornici:** sottili, legno naturale o nero opaco, passe-partout avorio.
- **Uso nel layout:** sempre dentro `Mockup` (cornice 1 px, didascalia mono). Mai a tutta pagina, mai con testo sovrapposto.

## Scene e formati
| Scena | Formato | Uso |
|---|---|---|
| parete | 4:5 | hero sito, scheda dittico |
| tavolo | 1:1 | serie Maglie di Carta, social |
| mano | 4:5 | cartolina singola |
| packaging | 1:1 | tubo/busta, pagina spedizioni |
| dettaglio | 1:1 | carta, retino, fascia didascalica |

## Prompt di partenza (da adattare)
**Parete:** «Mockup fotografico realistico: due stampe verticali 30×40 cm affiancate, cornici sottili in legno naturale con passe-partout avorio, appese su parete intonacata avorio caldo, luce naturale laterale morbida da finestra, mobile basso in legno sotto. Usa esattamente le due immagini allegate come stampe, senza modificarle. Nessuna persona, nessun testo aggiuntivo, toni caldi desaturati.»

**Tavolo:** «Mockup fotografico dall'alto: tre cartoline A6 su un tavolo in legno chiaro, una girata sul retro, accanto una busta kraft e una matita. Luce naturale morbida. Usa le immagini allegate come fronte e retro delle cartoline, senza alterarle. Nessuna persona, nessun logo.»

**Dettaglio:** «Macro fotografica dell'angolo inferiore di una stampa su carta avorio opaca, si vede la grana della carta e il retino a punti della stampa. Usa l'immagine allegata. Luce radente morbida.»

## Nomi file
`assets/mockup/<citta>-<scena>[-n].jpg`, es. `taranto-parete.jpg`, `taranto-tavolo-2.jpg`. JPG, lato lungo 2000 px.
