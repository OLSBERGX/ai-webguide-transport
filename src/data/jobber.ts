// Jobbene i jobbvelgeren på forsiden («Hvilken jobb vil du bli kvitt?»).
// Hver jobb peker på linjen i linjekartet som handler om den jobben.

// «import type» henter bare en type, ingen kode. Den brukes bare av TypeScript.
import type { LinjeId } from './linjer';

// Typen sier hvordan en jobb skal se ut: en tekst og en gyldig linje-id.
// Skriver du feil linje (f.eks. 'l9'), sier TypeScript fra med en gang.
type Jobb = { tekst: string; linje: LinjeId };

export const jobber: Jobb[] = [
  { tekst: 'Lage bookinger', linje: 'l2' },
  { tekst: 'Jage POD og fraktbrev', linje: 'l3' },
  { tekst: 'Legge inn nye lass', linje: 'l1' },
  { tekst: 'Tolldokumenter', linje: 'l4' },
  { tekst: 'Prisforespørsler', linje: 'l5' },
  { tekst: '«Hvor er bilen?»', linje: 'l5' },
  { tekst: 'Jeg er helt ny på AI', linje: 'l0' },
];
