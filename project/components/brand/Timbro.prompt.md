Il marchio «Timbro»: usarlo ovunque serva il simbolo del progetto (favicon, avatar, angolo della fascia, header).

```jsx
<Timbro size={120} />
<Timbro size={32} />            {/* simbolo semplificato automatico */}
<Timbro size={110} tone="negativo" />
```

- `tone`: positivo | negativo | monocromia. Mai colori di piazza.
- Sotto 64 px si usa sempre il simbolo (lanterna a 6 luci, traliccio pieno).
- Area di rispetto: 28% del lato su ogni lato. Non ruotare, deformare o ombreggiare.
