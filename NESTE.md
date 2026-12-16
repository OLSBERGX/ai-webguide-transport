# Neste økt

Skrives om på slutten av hver økt. Historikken ligger i `git log`, ikke her.
Sist oppdatert: 2026-12-16

## Mål nå
Få siden klar til å deles på LinkedIn, så folk tester den, før vi bruker mer tid på nye guider. **Ikke skriv nye guider før lanseringen er gjort, med mindre Daniel ber om det.**

## Status
- **Live:** https://ai-webguide-transport.vercel.app. Repo: `OLSBERGX/ai-webguide-transport` (offentlig). Publisering og regler: `CLAUDE.md`.
- **Guider live:** L0 «Hva AI faktisk kan» · L2 «Booking til sjåfør med AI» og «Se over og send» · L3 «Purring på signert fraktbrev med AI» (lett) og «Ingen faktura uten signert fraktbrev» (avansert, Grok-agent, instruksfil i `public/maler/`).
- **To typer guider:** prompt-guide (lett) først, så «Slik gjør jeg det» (avansert) om samme rutine. Oppskriftene står i `STRUKTUR.md`. Ny komponent `StatusFlyt` til avanserte guider.
- **Mobil er rettet** (PR #19): siden er 360 px bred på telefon.
- **`privat/`** (gitignorert): `sammendrag.md` (les før en guide, alle beslutninger og intervjusvar), `automatisering.md` (hele beskrivelsen), `pod_instruks.md` (Daniels ekte POD-instruks).

## Neste steg (i denne rekkefølgen)
1. **Daniel tester før lansering:** kjør de ferdige promptene i L0, «Se over og send» og «Purring på signert fraktbrev» i Claude eller Grok med eksemplene, og send svarene. AI-svarene i guidene er skrevet av Claude, ikke kjørt. Les alle fem guidene på mobil. Sjekk at «Steg for steg» i den avanserte L3-guiden stemmer med Grok.
2. **Rett det Daniel finner**, én liten PR om gangen.
3. **Lanseringsklar forside:** vurder sammen med Daniel om forsiden skal løfte fram den avanserte L3-guiden («Slik gjør jeg det») som bevis på at han bruker dette selv. Spør før du endrer.
4. **Daniel deler på LinkedIn.** Lenke til forsiden eller én guide. Han skriver innlegget selv (skill `linkedin-post` kan hjelpe hvis han ber om det).
5. **Etter tilbakemeldinger:** neste rutine er L2 Booking Bot (avansert), så L1 kundemail/lastebrett, L0 trafikklys, L4 Tollagent. Hver rutine: kort intervju → instruksfil (Daniel legger den i `privat/`) → guide.

## Løse tråder
- **Branch protection:** krev grønn Vercel-sjekk, og slå på «Automatically delete head branches».
- Etter lansering: Promptkassa synlig i headeren.
- Resultatkortet i tidskalkulatoren er lyst også i mørkt tema. Sjekk om det er meningen.
- `###` i guidene har ingen stil. Bruk `##` eller fet tekst.
- Tegnet innboks-skjerm til avanserte guider: vurder når Daniel har sett L3-guiden. Ekte skjermbilder bare fra testkonto.
- Mobilsjekk: headless Chrome tar ikke skjermbilder smalere enn ca. 500 px. Mål bredden med en `<iframe>` på 375 px fra `astro preview` (scrollWidth mot skjermbredde).

## Husk
- Bare det Daniel bruker i dag. Ikke finn på noe. Tid er alltid anslag. Ingen kunde-, transportør- eller personnavn fra bedriften.
- Eksempelnavn er norske og tradisjonelle (Per, Kari, Lars).
- Avanserte guider forklares enkelt, som til en femåring, med hverdagseksempler.
- Grok: Daniel bruker Premium (30 USD/mnd). Han har ikke erfaring med andre verktøy til agenter, så si det ærlig.
- Agentene kalles ved rollenavn: Chief of Staff (ikke Quoli), LinkedIn-agent (ikke Content Wali), Admin & Invoicing osv.
- Den ferdige prompten merkes «(ferdig prompt)» i tittelen. Nye prompter legges også i `src/data/prompter.ts`.
- `utkast: true` skjuler guiden også i forhåndsvisningen. Merge = live.
- Nye tabeller og brede blokker: sjekk mobilbredden.
- Talegjenkjenning: «GlockBot»/«Groq»/«Rockbot»/«Grobot» = Grok, «Quality» = Quoli, «Os for Logistikk» = Olsberg Logistikk.
