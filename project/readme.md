# Archivio Calcio Minore — Design System

Progetto editoriale e grafico indipendente nato nel Meridione e scalabile sull'intero calcio minore italiano, per collezioni cittadine o territoriali. Si articola in tre linee:
- dittici da arredo (Tavola A, pattern tessile o maglia di carta; Tavola B, stadio o curva a tinte piatte e retino);
- coordinato visivo completo (sito, app, packaging, social, stampa);
- la serie prodotto «Maglie di Carta» (cartoline A6, tavole singole, Tavola A del dittico).

Target: appassionati di calcio minore e di design.

**Origine:** importato dal progetto design system `/projects/5c2cb343-8134-4a41-b5ac-e9113f70fac3` (token, componenti, schede, asset, guide). I file Brand Book / Logo Redesign restano nel progetto d'origine.

**Fonti:** brief e linee guida fornite dall'utente (vedi `Brand Guidelines.md` e `CLAUDE.md`), logo originale `uploads/logo acm.jpeg` (superato), ridisegno in `Logo Redesign.dc.html` (opzione 1b «Timbro», definitiva), manuale in `Brand Book v2.dc.html`.

## Content fundamentals
- **Lingua:** italiano. Voce storica, sobria, identitaria. Niente superlativi, niente toni da marketing sportivo.
- **Persona:** impersonale o «noi» editoriale; ci si rivolge al lettore col «tu» solo nelle azioni (es. «Scopri la collezione»).
- **Maiuscole:** titoli e nomi città sempre in maiuscolo (Archivo Black). Dati tecnici e diciture in maiuscolo mono. Testo corrente in tondo con maiuscole normali.
- **Lessico:** annata, categoria, serie, tavola, piazza, curva, gradinata, torre faro, colletto, polsino, trama, frase d'archivio.
- **Formati dati:** `1977/78 · Serie C · Tavola A` (punto mediano come separatore). Numerazioni a due cifre: `N. 01`.
- **Citazioni:** motti e frasi d'archivio tra caporali «…», in Libre Baskerville corsivo.
- **Nomi:** solo il nome della città. Mai nomi ufficiali di club, sponsor, volti, slogan registrati.
- **Dicitura obbligatoria:** «PRODOTTO NON UFFICIALE» (estesa sul retro: «… · NESSUN LEGAME CON SOCIETÀ SPORTIVE»).
- **Emoji:** mai.

## Visual foundations
- **Fondo:** sempre carta avorio `#F2EBDD`. Nessuna fotografia a tutta pagina, nessun gradiente, nessuna texture di carta simulata.
- **Mockup fotografici:** tavole e cartoline si mostrano come oggetti reali in foto di mockup (generate con IA a partire dal file vero), sempre dentro il componente `Mockup` (cornice 1 px, didascalia mono). Toni caldi desaturati, luce naturale, nessuna persona. Regole e prompt in `guidelines/mockup.md`.
- **Colore:** inchiostro `#1C1C1C` per testo e tratti; rosso archivio `#C8102E` per torre faro, numerazioni, filetti d'accento. Un solo colore di piazza per collezione (`--acm-piazza`), solo dentro le tavole.
- **Tipografia:** Archivo Black (display, interlinea 0,95), Libre Baskerville (testo, corsivo per i motti), IBM Plex Mono (dati, +8% di spaziatura, cifre tabellari).
- **Struttura:** la pagina è disegnata con filetti. 2 px inchiostro aprono le sezioni, 1 px separa righe e schede, filetto rosso per avvisi e «No».
- **Angoli:** vivi (raggio 0) ovunque.
- **Schede:** bordo 1 px inchiostro, fondo avorio, nessuna ombra.
- **Ombre:** solo `--shadow-plate` per presentare le tavole come oggetti stampati.
- **Illustrazione:** tinte piatte e retino a punti nella palette; trame tessili a righe e geometrie di maglie; gradinate e torri faro generiche (mai architetture d'autore riconoscibili).
- **Hover:** il pulsante pieno passa da inchiostro a rosso; il pulsante a filetto si riempie d'inchiostro; i link passano da rosso a inchiostro.
- **Press/focus:** focus con outline 2 px rosso archivio, offset 2 px. Nessun effetto di scala.
- **Animazioni:** quasi assenti; transizioni di colore di 120 ms. Niente rimbalzi.
- **Trasparenza e blur:** non usati, tranne l'inchiostro al 25% per i filetti sottili.
- **Layout:** griglie a colonne con molto spazio bianco. Header con logotipo orizzontale a sinistra, footer con dicitura a destra.
- **Griglia del dittico:** 3:4, margine 5%, campo illustrato 86%, fascia didascalica 14%, simbolo nell'angolo destro della fascia.

## Iconography
- Il sistema non ha un set di icone proprio. L'unico segno grafico è il marchio Timbro (`assets/logo/`).
- Per le interfacce si usa **Lucide** (ISC, v0.460.0) ridisegnato con **tratto 1,5 px e terminazioni vive** (linecap square, linejoin miter), coerente con il raggio 0 del sistema. Colore inchiostro; rosso archivio solo per stati attivi. Mai colore di piazza.
- Componente `Icon` (`components/icons/`) e SVG singoli in `assets/icons/`: carrello (shopping-bag), menu, chiudi, cerca, utente, preferiti, condividi, download, frecce, chevron, più/meno, filtri, lente, Instagram.
- Dimensioni: 24 px standard, 20 px in pulsanti e campi, 16 px minimo.
- Niente emoji. Il punto mediano «·» e i caporali «» sono gli unici caratteri usati come separatori.

## Marchio
«Timbro» d'archivio a doppio anello con «ARCHIVIO · CALCIO MINORE» in circolo e torre faro rossa al centro. Tre livelli: marchio completo, logotipo orizzontale, simbolo (semplificato sotto i 64 px). Area di rispetto pari al 28% del lato. Versioni positivo, negativo, monocromia. File in `assets/logo/` (SVG; il testo è ancora in `<text>`: convertire in tracciati nel file master).

## Indice
- `styles.css` — punto d'ingresso, solo `@import`.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css`.
- `assets/logo/` — timbro, simbolo, marchio completo, logotipo, favicon.
- `guidelines/` — schede di fondamenta (Brand, Colors, Type, Spacing, Layout).
- `components/brand/` — `Timbro`, `Logotipo`, `Dicitura`.
- `components/core/` — `Button`, `Tag`, `Input`, `Card`.
- `components/icons/` — `Icon` (Lucide).
- `assets/icons/` — SVG delle icone d'interfaccia.
- `assets/fonts/` — TTF locali con licenze OFL.
- `components/editorial/` — `FasciaDidascalica`, `Tavola`, `Cartolina`, `TitoloSezione`, `Trama` (segnaposto), `Mockup`.
- `assets/mockup/` — foto di mockup (`<citta>-<scena>.jpg`), da caricare.
- `components/navigation/` — `SiteHeader`, `SiteFooter`.
- `ui_kits/sito/` — negozio online (home, collezione, prodotto, carrello). Progetto nuovo, non ricostruzione.
- `SKILL.md` — istruzioni per l'uso come Agent Skill.

## Intentional additions
Nessuna fonte definisce componenti: il set è stato costruito sulle esigenze del brief (tavole, cartoline, fascia didascalica) più un minimo di primitive d'interfaccia per sito e app.
- `Icon`: il brand non ha un set di icone proprio; serve un unico punto d'accesso alle icone Lucide adattate.

## Lacune note
- Font tutti locali in `assets/fonts/` (TTF, licenza OFL); nessuna dipendenza da Google Fonts.
- Kit Sito: progettato da zero sul brief (il sito non esiste ancora); kit App ancora da fare.
- Illustrazioni delle tavole: la Tavola A e le cartoline usano il segnaposto `Trama` (righe SVG nel colore di piazza); la Tavola B usa ancora il retino CSS. Da sostituire con le illustrazioni vere.
