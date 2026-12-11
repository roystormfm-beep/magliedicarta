Una tavola del dittico. Mettere sempre A e B affiancate con la stessa città e annata. Il colore di piazza si imposta con la variabile `--acm-piazza` sul contenitore.

```jsx
<div style={{ display:'flex', gap:32, '--acm-piazza':'#0F6B3A' }}>
  <Tavola tipo="A" citta="Nome città" motto="Frase d'archivio" />
  <Tavola tipo="B" citta="Nome città" />
</div>
```
