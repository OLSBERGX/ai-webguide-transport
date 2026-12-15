# Source of Truth

Kodebasen er fasiten. Hvis noe i denne filen ikke stemmer med koden, stol på koden, si fra om avviket og oppdater denne filen. Ikke anta at filer, funksjoner eller pakker finnes. Sjekk først.

# Tomkjøring

Gratis norsk nettside med AI-guider for transportbransjen. Målgruppe: speditører/disponenter og ledere i små og mellomstore transportfirmaer. Alt er gratis, ingen e-postvegg. All tekst på siden er på norsk.

## Stack

- Astro + TypeScript, ESM (`type: module`, `import`, aldri `require`)
- Bruk `type`, ikke `interface` (også for `Props`). Trengs `interface` en gang (f.eks. sammenslåing av deklarasjoner): forklar hvorfor og spør før du bruker det
- Guider som MDX i content collections, schema med Zod
- Tailwind. React bare for interaktive deler
- Statisk side. Ønske-skjema: skjematjeneste først, senere Astro-endepunkt + Zod + Postgres

## Struktur

- Guidene sorteres etter oppgave og vises som et linjekart (linje = arbeidsflyt, stasjon = guide): L0 Start her, L1 Oppdrag inn, L2 Booking, L3 Dokumenter, L4 Toll, L5 Kundeservice
- Forside: «Hvilken jobb vil du bli kvitt?», linjekart, tidskalkulator, ønske-skjema, LinkedIn-lenke
- Guide: prompten vokser steg for steg, kopierbar prompt, maler til nedlasting, «Neste stopp». Oppskriften står i `STRUKTUR.md`, les den før du skriver eller endrer en guide

## Design

Myk og varm, lyst og mørkt tema. Aksent: sky-600 (#0284C7). Lyst tema: hvit bakgrunn, tekst #27272A. Tredje farge: myk oransje (#FBEDE6, tekst #9A3F22).

## Start og slutt på en økt

- Start: les `NESTE.md` for status, neste steg og løse tråder. Sjekk at du står på `main` og har kjørt `git pull` før du lager en ny gren.
- «Vi avslutter»: sjekk at alt er committet og pushet, og skriv om `NESTE.md` (kort, ikke logg).

## Publisering

- GitHub → Vercel: det som ligger i `main` er den ekte nettsiden. Andre grener og pull requests skal få en egen forhåndsvisning.
- Hver endring får egen gren og pull request (`gh pr create`). Grennavn: kort, små bokstaver, bindestrek (f.eks. `guide-tolldokumenter`). Push aldri rett til `main` uten at jeg ber om det.
- Små commits på grenen underveis. Vi merger med «Squash and merge», så `main` får én commit per PR.
- Kjør `npm run build` før push. Feiler bygget, push ikke.
- Merge gjør jeg selv, etter at jeg har sett forhåndsvisningen. Du merger aldri. Etter merge: `git switch main && git pull` og slett den lokale grenen (`git branch -D navn`, `-D` fordi squash gir nye commits).
- Status på bygget: `gh pr checks <nr>`. Live: https://ai-webguide-transport.vercel.app
- Hemmeligheter legges i Vercel → Settings → Environment Variables, aldri i koden.

## Filer å lese ved behov

- Mappestruktur og navneregler: `STRUKTUR.md` (les før du lager nye filer eller mapper)
- Design: `design/README.md` (les før du lager eller endrer design)
- Daniels automatisering i dag: `privat/sammendrag.md` (les før du skriver en guide; hele `privat/automatisering.md` ved behov). Mappen er gitignorert og finnes bare lokalt. Ingenting derfra publiseres uten Daniels ja

## Slik jobber vi

Jeg lærer mens vi bygger, særlig React og Astro. Målet er at jeg forstår og kan vedlikeholde all koden selv.

- Små steg. Plan før kode når oppgaven gjelder mer enn én fil.
- Etter hver endring: forklar kort hva du gjorde og hvorfor, mest det som er nytt for meg. Maks 5 linjer.
- Nytt begrep: én setning om hva det er, og lenke til offisiell dokumentasjon.
- «Jeg prøver selv»: spør «Hvor mye hjelp, 1–7?» hvis jeg ikke har sagt det. Gi det nivået, ikke mer. «+1» = neste nivå. Se over koden min etterpå og forklar feilene.
  1. Bare oppgaven og hva som er «ferdig»
  2. \+ hvilke filer og begreper som er involvert
  3. \+ ett hint om fremgangsmåten
  4. \+ plan steg for steg i ord, ingen kode
  5. \+ skjelett med tomme hull (`// TODO`) jeg fyller ut
  6. \+ nesten ferdig kode, jeg skriver de viktigste linjene
  7. Hele løsningen, forklart linje for linje
- «Hvorfor?»: forklar valget og ett alternativ du valgte bort.
- Ved bug: forklar årsaken før du retter den, og hvorfor rettelsen virker. Bruk en enkel analogi fra hverdagen som er lett å se for seg, gjerne fra transport når den passer naturlig.
- Kommentarer: gi hver funksjon en kort kommentar om hva den gjør og hvorfor. Kommenter alt som kan være vanskelig for en nybegynner: React (state, hooks, props), TypeScript-typer, Astro-spesifikke ting og JS-mønstre som map/filter/reduce. Vanlig HTML trenger ikke kommentar. Enkelt språk, kan skumles, men aldri så kort at det blir uklart.
- Commit: si fra når en liten endring virker og er klar til å committes, med forslag til commit-melding. Mange små commits, ikke én stor.
- Ingen nye biblioteker eller mønstre uten at du sier fra først.

## Tenk som en seniorutvikler

- Velg den enkleste løsningen som holder. Dropp abstraksjoner, biblioteker og «kanskje senere»-kode vi ikke trenger nå.
- Si fra om god praksis og om ting som er viktige å forstå, men bare når det betyr noe for koden vi skriver akkurat da.
- Sikkerhet er ikke valgfritt, selv på en statisk side. Ingen `set:html`/`innerHTML` med tekst vi ikke har skrevet selv, `rel="noopener noreferrer"` på eksterne lenker med `target="_blank"`, ingen hemmeligheter i koden eller i `PUBLIC_`-variabler, valider all input (Zod) og send så lite tredjepartskode og sporing som mulig.
- Ingen backend ennå, så ikke design for skala, caching eller dataflyt. Dukker det opp i frontend (f.eks. mange klikk på en knapp, dobbel innsending av skjema, data i localStorage), ta det opp kort.
- Ytelse er et mål: Astro sender null JavaScript som standard. Bruk React (`client:*`) bare når noe må være interaktivt, og velg den lateste `client:`-varianten som virker.
