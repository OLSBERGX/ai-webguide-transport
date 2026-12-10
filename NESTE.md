# Neste økt

Skrives om på slutten av hver økt. Historikken ligger i `git log`, ikke her.
Sist oppdatert: 2026-12-10

## Status
- **Live:** https://ai-webguide-transport.vercel.app (offentlig). Repo: `OLSBERGX/ai-webguide-transport` (offentlig, HTTPS, `gh` er innlogget).
- Publisering: gren → PR → Vercel-forhåndsvisning → Daniel merger med «Squash and merge» → live etter ca. 30 sek. Reglene står i `CLAUDE.md`.
- Ferdig: designsystem, linjekart, jobbvelger, tidskalkulator, guidemal med byggeklosser (PromptVersjon, Eksempel, Sjekkliste, Merk, DuKanNa, Quiz, VanligeFeil), felles `KopierKnapp`, felles avkrysning, 300 ms-rytme, fremdrift i localStorage, ordliste.
- Pilotguiden L2 «Booking til sjåfør» er skrevet etter den nye oppskriften (`STRUKTUR.md`).

## Neste steg
1. **Daniel leser booking-guiden på mobil** og sier fra om fag, språk og lengde. Les også «Vanlige feil» i L0 (skrevet av Claude, ikke sjekket).
2. **Bygg om L0 «Hva AI kan» og L2 «Se over og send»** etter oppskriften i `STRUKTUR.md`. Fagstoff hentes ved å intervjue Daniel.
3. **Branch protection på `main`** (gratis nå som repoet er offentlig): krev PR, krev Vercel-sjekken, ikke tillat omgåelse.

## Løse tråder
- LinkedIn-lenken mangler (header, «Fikk du det til?», ønske-skjema).
- Ønske-skjemaet og «Hvem står bak» er ikke bygget.
- Myk design-finpuss: trenger inspirasjonsbilder i `design/inspirasjon/`.
- Fargene for nivå middels/avansert finnes i koden, men ingen guide bruker dem ennå.
- Resultatkortet i tidskalkulatoren er lyst også i mørkt tema. Sjekk om det er meningen.
- HTML-kommentarer `<!-- -->` havner i ferdig HTML. Vurder `{/* */}`.
- `astro check` krever `@astrojs/check` og `typescript` (ikke installert).
- Claude in Chrome er ikke koblet til. Claude tester med headless Chrome via et CDP-skript i scratchpad (forsvinner mellom økter).

## Husk
- Avkrysning i React: kopier klassene fra `Avkrysning.astro` (som i `Tidskalkulator.tsx`).
