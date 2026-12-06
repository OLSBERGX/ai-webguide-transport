# Tomkjøring
 
Gratis norsk nettside med AI-guider for transportbransjen. Målgruppe: speditører/disponenter og ledere i små og mellomstore transportfirmaer. Alt er gratis, ingen e-postvegg. All tekst på siden er på norsk.
 
## Stack
- Astro + TypeScript, ESM (`type: module`, `import`, aldri `require`)
- Guider som MDX i content collections, schema med Zod
- Tailwind. React bare for interaktive deler
- Statisk side. Ønske-skjema: skjematjeneste først, senere Astro-endepunkt + Zod + Postgres
 
## Struktur
- Guidene sorteres etter oppgave og vises som et linjekart (linje = arbeidsflyt, stasjon = guide): L0 Start her, L1 Oppdrag inn, L2 Booking, L3 Dokumenter, L4 Toll, L5 Kundeservice
- Forside: «Hvilken jobb vil du bli kvitt?», linjekart, tidskalkulator, ønske-skjema, LinkedIn-lenke
- Guide: steg for steg, kopierbar prompt, video, maler til nedlasting, «Neste stopp»
 
## Design
Myk og varm, lyst og mørkt tema. Aksent: sky-600 (#0284C7). Lyst tema: hvit bakgrunn, tekst #27272A. Tredje farge: myk oransje (#FBEDE6, tekst #9A3F22).
 
## Filer å lese ved behov
- Mappestruktur og navneregler: `STRUKTUR.md` (les før du lager nye filer eller mapper)
- Design: `design/README.md` (les før du lager eller endrer design)
 
## Slik jobber vi
- Jeg lærer React: forklar kort det som er nytt, og la meg skrive deler selv når jeg ber om det
- Små steg, plan før kode
 