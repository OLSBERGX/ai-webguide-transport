# Neste økt

Skrives om på slutten av hver økt. Historikken ligger i `git log`, ikke her.
Sist oppdatert: 2026-12-15

## Status
- **Live:** https://ai-webguide-transport.vercel.app (offentlig). Repo: `OLSBERGX/ai-webguide-transport` (offentlig, HTTPS, `gh` er innlogget).
- Publisering: gren → PR → Vercel-forhåndsvisning → Daniel merger med «Squash and merge». Reglene står i `CLAUDE.md`.
- **Mål nå:** siden skal være klar for LinkedIn-innlegg som lenker til forsiden og bygger tillit.
- **L0 og hele L2 er skrevet:** L0 «Hva AI faktisk kan», «Booking til sjåfør med AI» (kilden er kundens bestilling, ikke lastelisten) og «Se over og send» (kontroll-prompt i en ny samtale, nivå middels).
- **Forsiden:** «Ny her?», kontaktboksen «Savner du en guide?» (LinkedIn, erstatter ønske-skjemaet), bunntekst på alle sider. Guidene har «Hent den ferdige prompten».
- **Mobil (PR #19):** siden holder skjermbredden på telefon (tabellen i L0 presset den før ut), brødtekst 17 px og 20 px kant på mobil.
- **Tall for tid er merket som anslag.** Ingen tidsbesparelser er målt.
- **`privat/`** (gitignorert, bare lokalt): Daniels beskrivelse av agentene og rutinene hans. Les `privat/sammendrag.md` før du skriver en guide. Beslutningene om retningen står der.

## Neste steg
1. **Daniel, før første lenke:** kjør øvelsen i L0 og den ferdige kontroll-prompten i «Se over og send» i Claude eller Grok, og send svarene. AI-svarene i guidene er skrevet av Claude, ikke kjørt. Les L0, booking-guiden og «Se over og send» på mobil etter mobil-rettelsen, og si fra om noe fortsatt er trangt eller smått.
2. **Rett det Daniel finner.** Da kan siden deles.
3. **Første avanserte guide: «Ingen faktura uten signert fraktbrev»** (POD/CMR, L3). Skriv først oppskriften for avanserte guider i `STRUKTUR.md` (se `privat/sammendrag.md`), og intervju så Daniel.

## Løse tråder
- Etter lansering: Promptkassa synlig i headeren, og eventuelt valgfri e-post om nye linjer (krever skjematjeneste og personvernerklæring).
- **Branch protection:** krev at Vercel-sjekken er grønn (Settings → Branches), og slå på «Automatically delete head branches».
- Myk design-finpuss: trenger inspirasjonsbilder i `design/inspirasjon/`.
- Resultatkortet i tidskalkulatoren er lyst også i mørkt tema. Sjekk om det er meningen.
- HTML-kommentarer `<!-- -->` havner i ferdig HTML. Vurder `{/* */}`.
- `###` i guidene har ingen stil. Bruk `##`, eller legg til stil.
- `astro check` krever `@astrojs/check` og `typescript` (ikke installert).
- Mobilsjekk: headless Chrome kan ikke ta skjermbilder smalere enn ca. 500 px. Mål heller bredden ved å laste sidene i en `<iframe>` på 375 px fra `astro preview` (scrollWidth mot skjermbredde). Claude in Chrome er ikke prøvd.

## Husk
- Guidene skal passe både for megling og for egne biler. Pris sendes bare til en innleid transportør.
- Agentene kalles ved rollenavn på siden: Chief of Staff (ikke Quoli) og LinkedIn-agent (ikke Content Wali).
- Den ferdige prompten merkes med «(ferdig prompt)» i tittelen. Da får guiden snarveien øverst.
- LinkedIn-adressen står ett sted: `src/data/kontakt.ts`.
- Nye tabeller og brede blokker i guidene: sjekk at siden ikke blir bredere enn skjermen på mobil.
- En gren som bygger på en PR som ikke er merget, får konflikt etter squash-merge. Vent, eller bruk `git rebase --onto main <gammel-gren> <ny-gren>`.
- Talegjenkjenning gir rare navn: «GlockBot»/«Groq»/«Rockbot» = Grok, «Biskeflow»/«Wisprofil» = Wispr Flow, «Quality» = Quoli, «Os for Logistikk» = Olsberg Logistikk.
