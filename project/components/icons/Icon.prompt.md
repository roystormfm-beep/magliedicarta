Icona d'interfaccia del sistema (carrello, menu, frecce, ricerca…): Lucide ridisegnato con tratto 1,5 e terminazioni vive, in inchiostro.

```jsx
<Icon name="shopping-bag" />
<Icon name="search" size={20} label="Cerca" />
<Icon name="heart" color="var(--fg-accent)" />
```

- Nomi: arrow-left, arrow-right, chevron-down, download, heart, instagram, menu, minus, plus, search, share-2, shopping-bag, sliders-horizontal, user, x, zoom-in.
- Dimensioni: 24 px standard, 20 px dentro pulsanti e campi, 16 px minimo.
- Colore: inchiostro (`currentColor`); rosso archivio solo per stati attivi (preferito salvato). Mai colore di piazza.
- Senza `label` l'icona è decorativa (aria-hidden); nei pulsanti solo icona passare sempre `label`.
- File SVG singoli in `assets/icons/`.
