// Dati dimostrativi del kit Sito. Città e annate d'esempio; prezzi segnaposto.
const ACM_COLLEZIONI = [
  { id: 'taranto', citta: 'Taranto', piazza: '#1F3A93', annata: '1977/78', serie: 'Serie C', motto: "Frase d'archivio della collezione.", dittici: 3, cartoline: 6 },
  { id: 'avellino', citta: 'Avellino', piazza: '#1E6B3A', annata: '1973/74', serie: 'Serie C', motto: "Frase d'archivio della collezione.", dittici: 2, cartoline: 4 },
  { id: 'salerno', citta: 'Salerno', piazza: '#7A1F2B', annata: '1966/67', serie: 'Serie C', motto: "Frase d'archivio della collezione.", dittici: 3, cartoline: 5 },
  { id: 'lecce', citta: 'Lecce', piazza: '#C8102E', annata: '1975/76', serie: 'Serie C', motto: "Frase d'archivio della collezione.", dittici: 2, cartoline: 4 },
];
const ACM_FORMATI = [
  { id: 'dittico', label: 'Dittico A + B', misura: '2 × 30 × 40 cm', prezzo: 90 },
  { id: 'tavola', label: 'Tavola singola', misura: '30 × 40 cm', prezzo: 50 },
  { id: 'cartolina', label: 'Cartolina A6', misura: '10,5 × 14,8 cm', prezzo: 4 },
];
const acmEuro = n => '€ ' + n.toFixed(2).replace('.', ',');
Object.assign(window, { ACM_COLLEZIONI, ACM_FORMATI, acmEuro });
