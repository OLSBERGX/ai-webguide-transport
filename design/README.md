# Design

Referanse for utseendet til Tomkjøring. Publiseres ikke.

## Hva ligger hvor
- `designverdier.md`: farger (lyst/mørkt), skrift, hjørner, avstander. Les alltid først.
- `skisse/`: fasiten. Hele sider som bilde (`*-light.png`, `*-dark.png`) og kildefil (`*.html`) med eksakte verdier.
- `komponenter/`: nærbilde av én del. Les bare den du jobber med.
- `inspirasjon/`: følelsen vi vil ha. Les `notater.md` først.

## Følelsen
Myk, varm og luftig. Rolig, ikke teknisk. Mye luft, store avrundede hjørner,
serif i overskrifter, sans-serif i brødtekst. Skal føles som en kollega som
forklarer, ikke som et dataprogram.

## Regler
1. Skissen går foran inspirasjonen hvis de er uenige.
2. Når en verdi er lagt inn i Tailwind-oppsettet, gjelder koden. Oppdater `designverdier.md` hvis du endrer den.
3. Alt skal fungere på mobil og i både lyst og mørkt tema.
4. Ikke kopier oppsettet til andre nettsider. Vi låner følelsen, ikke designet.
5. Bruk byggeklosser som finnes fra før før du lager nye.
   Avkrysningsbokser: bruk alltid `src/components/Avkrysning.astro` (blå boks, hake som tegnes inn). Trengs den i React, kopier klassene derfra (som i `Tidskalkulator.tsx`).
6. Bevegelse: alt bruker samme rytme, 300 ms og samme kurve (satt i `global.css`). Ikke skriv egne `duration-*` uten god grunn. Tekst som bytter i en knapp: stable begge tekstene oppå hverandre, så knappen ikke endrer bredde (se `KopierKnapp.astro`). Alt som kan kopieres bruker `KopierKnapp.astro`.
6. `skisse/*.html` er skissefiler i et designformat, ikke kode å kopiere. Les dem for tall og tekst.
