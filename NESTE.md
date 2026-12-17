# Neste økt

Skrives om på slutten av hver økt. Historikken ligger i `git log`, ikke her.
Sist oppdatert: 2026-12-17

## Mål nå
Få siden klar til å deles på LinkedIn, så folk tester den. **Ikke skriv nye guider før lanseringen er gjort, med mindre Daniel ber om det.**

## Status
- **Live:** https://ai-webguide-transport.vercel.app. Repo: `OLSBERGX/ai-webguide-transport` (offentlig). Publisering og regler: `CLAUDE.md`.
- **Linjene:** L0 Start her · L1 Nye lass · L2 Booking · L3 Fraktbrev · L4 Toll · L5 Svar kunden. Navn og «hva du lærer» står i `src/data/linjer.ts`. Linjekartet er tegnet som T-banekart (stiplet = kommer).
- **Guider live (7):** L0 «Hva AI faktisk kan», «Snakk inn prompten» (lett) og «Slik bruker jeg Wispr Flow» (avansert) · L2 «Booking til sjåfør med AI» og «Se over og send» · L3 «Purring på signert fraktbrev med AI» og «Ingen faktura uten signert fraktbrev».
- **Nytt denne økten:** mykere tidskalkulator (glidende tall, arbeidsdager i året, mørkt kort i begge tema), `SprakKort` (snus mellom norsk og engelsk), EORI i ordlisten, fingerpeker på alt som kan klikkes.
- **`privat/`** (gitignorert): `sammendrag.md` har nå også Wispr Flow-intervjuet og EORI-funnene fra toll.no. `snippet-tolldokumentinfo.md` = Daniels snippet (godkjent for visning).

## Neste steg (i denne rekkefølgen)
1. **Daniel tester før lansering:** kjør promptene i L0 «Hva AI kan», «Snakk inn prompten», «Se over og send» og «Purring på signert fraktbrev» i Claude eller Grok, og send svarene. AI-svarene i guidene er skrevet av Claude, ikke kjørt. Les alle sju guidene på mobil.
2. **Wispr Flow-guiden:** Daniel sjekker at telefon og klokke dukker opp under Edit Ranking (steg 3). Det står ikke i Wispr Flows dokumentasjon. Sjekk også den norske oversettelsen av snippeten.
3. **Rett det Daniel finner**, én liten PR om gangen.
4. **Lanseringsklar forside:** vurder sammen med Daniel om forsiden skal løfte fram «Slik gjør jeg det»-guidene. Spør før du endrer.
5. **Daniel deler på LinkedIn.** Han skriver innlegget selv (skill `linkedin-post` hvis han ber om det).
6. **Etter tilbakemeldinger:** L2 Booking Bot (avansert), så L1 «Fra kundemail til lastebrett», L4 Tollagent.

## Ideer som venter på Daniels ja eller nei
- **Kalkulatoren:** oppsettet fra skissen (overskrift og kort til venstre), rader for L1 og L4, «Se guiden →» per rad, timepris-felt (kr i året).
- **Nye sider:** «Hva kan jeg lime inn i AI?» (personvern, bygg på Datatilsynet), «Verktøyene jeg bruker», «Fikk du et dårlig svar?», malbibliotek.
- **Ryddigere design på hele siden:** Daniel vil drøfte det senere. Én ting om gangen.
- **Prisforespørsler:** egen linje, under «Svar kunden» eller vente? Jobbvelgeren peker til L5 i dag.

## Løse tråder
- **Branch protection:** krev grønn Vercel-sjekk, og slå på «Automatically delete head branches».
- Etter lansering: Promptkassa synlig i headeren.
- `###` i guidene har ingen stil. Bruk `##` eller fet tekst.
- Tegnet innboks-skjerm til avanserte guider: vurder når Daniel har sett L3-guiden. Ekte skjermbilder bare fra testkonto.
- Skjermbilder: headless Chrome spiller ikke ferdig CSS-overganger. Slå av `transition` i testen for å se sluttilstanden. Mobilbredde: mål med en `<iframe>` på 375 px fra `astro preview`.

## Husk
- Bare det Daniel bruker i dag. Ikke finn på noe. Tid er alltid anslag. Ingen kunde-, transportør- eller personnavn fra bedriften.
- Regler (toll, vekt): bare Norge og EU, og sjekk mot offisiell kilde (toll.no) før de skrives. «EORI brukes ikke i Norge.»
- Fakta om verktøy (pris, menyer): sjekk på verktøyets egen side, og skriv når det ble sjekket.
- Eksempelnavn er norske og tradisjonelle (Per, Kari, Lars).
- Avanserte guider forklares enkelt, med hverdagseksempler.
- Grok: Daniel bruker Premium (30 USD/mnd). Wispr Flow: Mac og iPhone, Pro.
- Agentene kalles ved rollenavn: Chief of Staff (ikke Quoli), LinkedIn-agent (ikke Content Wali), Admin & Invoicing osv.
- Den ferdige prompten merkes «(ferdig prompt)» i tittelen. Nye prompter legges også i `src/data/prompter.ts`.
- Kolon i frontmatter-tekst: sett teksten i anførselstegn, ellers stopper YAML bygget.
- `utkast: true` skjuler guiden også i forhåndsvisningen. Merge = live.
- Talegjenkjenning: «GlockBot»/«Groq»/«Rockbot» = Grok, «Whizz på Flow»/«Puspa Flow» = Wispr Flow, «LH» = L0. Sangtekst i meldinger = fanget opp av dikteringen, se bort fra den.
