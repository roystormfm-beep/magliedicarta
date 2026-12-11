Trama tessile segnaposto in SVG (righe nel colore di piazza su avorio, armatura diagonale sottile) per riempire il campo di Tavola A e Cartolina finché non arrivano le illustrazioni vere.

```jsx
<div style={{ position: 'relative', width: 240, height: 320 }}><Trama /></div>
<Tavola tipo="A"><Trama motivo="bande" /></Tavola>
```

- `motivo`: righe (default), bande, gessato, quadri.
- Si posiziona in assoluto e riempie il genitore (che deve essere `position: relative`).
- Usa `--acm-piazza`: il colore cambia con la collezione. Mai dentro il marchio.
- È un segnaposto: non usarlo come illustrazione definitiva.
