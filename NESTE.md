# Neste økt

Skrives om på slutten av hver økt. Historikken ligger i `git log`, ikke her.
Sist oppdatert: 2026-12-11

## Status
- **Live:** https://ai-webguide-transport.vercel.app (offentlig). Repo: `OLSBERGX/ai-webguide-transport` (offentlig, HTTPS, `gh` er innlogget).
- Publisering: gren → PR → Vercel-forhåndsvisning → Daniel merger med «Squash and merge» → live etter ca. 30 sek. Reglene står i `CLAUDE.md`.
- Ferdig: designsystem, linjekart, jobbvelger, tidskalkulator, guidemal med byggeklosser, felles `KopierKnapp` og avkrysning, 300 ms-rytme, fremdrift i localStorage, ordliste.
- L2 «Booking til sjåfør» følger oppskriften i `STRUKTUR.md`.
- **L0 «Hva AI faktisk kan» er skrevet om etter intervju med Daniel** og er live (PR #6).
- **Promptkassa** (`/promptkassa`): fire prompter fra guidene, filter etter jobb. Live (PR #7). Nye ferdige prompter legges inn i `src/data/prompter.ts`.

## Neste steg
1. **Gjør ferdig L0 (live, men ikke sjekket):**
   - Daniel leser den live på mobil: stemme, tabellen «Dette gjør du» (særlig tollagent-raden), knappen til Wispr Flow.
   - Kjør øvelsen på ekte i Claude og Grok. AI-svarene i guiden er laget av Claude, ikke kjørt. Gjetter ikke AI-en på e-posten, gjør fellene tydeligere.
   - Løs de to TODO-kommentarene: vilkår for trening på data hos Anthropic, OpenAI og xAI (lenk til hver), og lenke/pris til Wispr Flow.
2. **Daniel leser booking-guiden på mobil** og sier fra om fag, språk og lengde.
3. **Bygg om L2 «Se over og send»** etter oppskriften. Fagstoff hentes ved å intervjue Daniel.
4. **Branch protection:** PR er påkrevd, men Vercel-sjekken er ikke krevd ennå (Settings → Branches → «Require status checks»).

## Løse tråder
- LinkedIn-lenken mangler (header, «Fikk du det til?», ønske-skjema).
- Ønske-skjemaet og «Hvem står bak» er ikke bygget.
- Myk design-finpuss: trenger inspirasjonsbilder i `design/inspirasjon/`.
- Fargene for nivå middels/avansert finnes i koden, men ingen guide bruker dem ennå.
- Resultatkortet i tidskalkulatoren er lyst også i mørkt tema. Sjekk om det er meningen.
- HTML-kommentarer `<!-- -->` havner i ferdig HTML. Vurder `{/* */}`.
- `###` i guidene har ingen stil (bare `##` er stylet). Bruk `##`, eller legg til stil hvis vi trenger underoverskrifter.
- «Neste stopp» peker bare innenfor samme linje, så L0 (eneste stasjon) har ingen. L0 lenker til booking-guiden i «Du kan nå».
- `astro check` krever `@astrojs/check` og `typescript` (ikke installert).
- Claude in Chrome er ikke koblet til. Claude tester med headless Chrome via et CDP-skript i scratchpad (forsvinner mellom økter).
- Slå gjerne på «Automatically delete head branches» på GitHub, så slipper vi å slette grener etter merge.

## Husk
- Avkrysning i React: kopier klassene fra `Avkrysning.astro` (som i `Tidskalkulator.tsx`).
- En gren som bygger på en annen PR som ikke er merget, får konflikt etter squash-merge. Vent, eller rydd med `git rebase --onto main <gammel-gren> <ny-gren>`.
- Talegjenkjenning gir rare navn: «GlockBot» = Grok, «Biskeflow»/«Wisprofil» = Wispr Flow.
