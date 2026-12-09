# Neste økt

Skrives om på slutten av hver økt. Historikken ligger i `git log`, ikke her.
Sist oppdatert: 2026-12-09

## Status
- Siden bygger og alt er pushet til GitHub (`OLSBERGX/ai-webguide-transport`, SSH).
- Ferdig: designsystem (farger, skrift, lyst/mørkt), linjekart, jobbvelger, guidemal
  (steg, før/etter, vanlige feil, ordforklaring, hurtigquiz), «Fikk du det til?» med angre og
  «Tilbake til linjekartet», fremdrift i localStorage, «Fortsett der du slapp», ordliste-side,
  tidskalkulator (React).
- Tre eksempelguider: L0 «Hva AI faktisk kan», L2 «Booking til sjåfør», L2 «Se over og send».

## Bug å fikse først
**«↺ Ta den på nytt» i hurtigquizen nullstiller ikke.** Etter at man har svart, fjerner knappen bare
fargen på svaret. Tilbakemeldingen («Riktig! Godt sett.») blir stående.
- Fil: `src/components/guide/Quiz.astro`, klikk-handleren for `[data-igjen]` nederst i skriptet.
- Koden ser riktig ut på papiret (`tilbake.hidden = true`), så noe stopper den underveis.
- Mistanke (ikke bekreftet): en feil inne i `svar.forEach(…)` krasjer løkken før linjen
  `tilbake.hidden = true` rekker å kjøre. Det passer med at bare fargen forsvinner.
- Første steg: åpne konsollen i nettleseren (Cmd+Option+J), trykk «Ta den på nytt», og se om det kommer en rød feilmelding.

## Neste steg
1. **Myk design-finpuss** (steg 6 i planen). Trenger: skjermbilder/lenker fra Granola,
   Wispr Flow, Duolingo i `design/inspirasjon/` med én setning om hva du liker.
2. **Koble repoet til Vercel**, så siden kommer på nett.
3. **Skrive flere ekte guider.** Mal: se `src/content/guider/l2-booking/booking-til-sjafor.mdx`.

## Løse tråder
- LinkedIn-lenken mangler (header, «Fikk du det til?», ønske-skjema).
- Ønske-skjemaet og «Hvem står bak» fra skissen er ikke bygget ennå.
- Øvelse A (prompt-verksted) og C (øv på ekte med testdata) er lagt til side. Bare quiz (B) er bygget.
- HTML-kommentarer `<!-- -->` havner i ferdig HTML. Vurder å bytte til `{/* */}`.
- `astro check` krever pakkene `@astrojs/check` og `typescript` (ikke installert).
- «Start på stasjon 1»-knapp i jobbvelgeren er ikke laget.
- Nettleserutvidelsen (Claude in Chrome) var ikke koblet til, så klikk ble ikke testet av Claude.

## Husk
- Nye guider trenger `utfall` og `reisetid` i frontmatter, ellers stopper bygget.
- `<Ord ord="…">` må finnes i `src/data/ordliste.ts`.
- Quiz-svar skrives på én linje i MDX.
