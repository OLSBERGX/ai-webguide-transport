# Mappestruktur

```
tomkjoring/
├── CLAUDE.md               ← regler for alle agenter
├── STRUKTUR.md             ← denne filen
├── NESTE.md                ← hvor vi slapp, neste steg, løse tråder (skrives om hver økt)
├── privat/                 ← Daniels egne notater om rutiner og verktøy. Gitignorert, bare lokalt
├── design/                 ← referanse, publiseres ikke
│   ├── README.md           ← les først ved designarbeid
│   ├── designverdier.md    ← farger, skrift, hjørner, avstander
│   ├── skisse/             ← fasit: skjermbilder + skisse-HTML
│   ├── komponenter/        ← nærbilder av én del om gangen
│   ├── inspirasjon/        ← bilder + notater.md (hva jeg liker)
│   └── utkast/             ← guideutkast til gjennomlesing, før de flyttes inn i src/content/guider/
├── src/
│   ├── content/guider/     ← én MDX-fil per guide, i mappe per linje (l0-start-her/, l2-booking/ …)
│   ├── content.config.ts   ← schema (Zod) for guidene
│   ├── data/               ← faste lister i TypeScript (linjer, jobber, ordliste, prompter til Promptkassa)
│   ├── components/         ← gjenbrukbare deler (Astro, React bare når interaktivt)
│   │   └── guide/          ← byggeklosser til guidene (PromptVersjon, Eksempel, Sjekkliste, Merk, Quiz …), sendes inn til MDX uten import
│   ├── scripts/            ← TypeScript som kjører i nettleseren og deles av flere komponenter (fremdrift.ts)
│   ├── layouts/            ← sidemaler (Base, Guide)
│   ├── pages/              ← ruter: index.astro, guider/[...slug].astro, ordliste.astro, promptkassa.astro
│   └── styles/             ← global CSS
└── public/                 ← publiseres som den er
    ├── maler/              ← nedlastbare filer til guidene
    └── bilder/guider/      ← bilder, én mappe per guide
```

## Regler
- Filnavn: små bokstaver, bindestrek, ingen æ/ø/å
- Et bilde eller en mal hører til én guide: legg den i guidens mappe med samme navn som guiden
- Design i `design/` er referanse. Når verdier er lagt inn i Tailwind-oppsettet, gjelder koden
- Ved uenighet mellom skisse og inspirasjon gjelder skissen
- Ny mappe eller nytt mønster: oppdater denne filen

## Oppskrift: slik bygges en guide
Mal: `src/content/guider/l2-booking/booking-til-sjafor.mdx`. Kopier den og bytt innhold.

**Kjerneidé:** prompten vokser gjennom guiden. Leseren starter enkelt, ser hva som går galt, og legger til én ting per steg. Hvert steg lærer én ny ting.

**Frontmatter** (schema i `src/content.config.ts`, bygget stopper hvis noe mangler):
`tittel`, `ingress`, `utfall` (én setning: hva leseren sitter igjen med), `ferdighet` (den ene tingen leseren lærer), `byggerPa` (guider leseren bør ha tatt før, eller tom), `linje`, `rekkefolge`, `type`, `niva` (lett/middels/avansert), `reisetid` (minutter), `verktoy`. `utkast: true` skjuler guiden.

**Rekkefølge i guiden:**
1. `export const` med promptbitene øverst (f.eks. `mal`, `regler`, `sprak`, `limInn`). Versjonene settes sammen med `+`, så teksten bare finnes ett sted.
2. `<ForEtter>`: hvordan det er i dag mot etterpå.
3. **Hvorfor dette er verdt tiden:** konkrete tall (minutter per oppgave × antall per dag, hva en feil koster).
4. **Før du starter:** `<Sjekkliste>` med det du trenger, og `<Merk tone="advarsel">` om å øve med oppdiktede data.
5. **Eksempelet:** `<Eksempel>` med realistiske, oppdiktede data (aldri ekte kunder eller sjåfører).
6. **Steg 1:** `<PromptVersjon versjon={1}>`, den enkleste prompten.
7. **Steg 2:** vis svaret i `<Eksempel>` med nummererte feil (①②③), og forklar hver feil.
8. **Steg 3 og utover:** én ny `<PromptVersjon>` per steg. Teksten mellom taggene blir boksen «Nytt i denne versjonen». Siste versjon er den ferdige prompten, og tittelen skal slutte med «(ferdig prompt)». Da får guiden lenken «Hent den ferdige prompten» øverst.
9. **Se over før du sender:** `<Sjekkliste>`. AI-en sender aldri selv, mennesket trykker send.
10. **Gjør det til en vane:** hvor prompten lagres, neste nivå.
    Legg den ferdige prompten inn i Promptkassa: importer bitene fra guiden i `src/data/prompter.ts` og velg en jobb.
11. `<Quiz>` (1–2 spørsmål), `<VanligeFeil>`, `<DuKanNa>` (3–4 ferdigheter leseren tar med videre).

**Regler for innholdet:**
- Stemme: personlig, «jeg viser deg», ikke korporativt. Konkret framfor vagt, heller mer tekst enn uklar tekst.
- Fagstoff kommer fra Daniel (intervju). Ikke finn på rutiner, systemer (TMS) eller tall fra bransjen.
- Ord som trenger forklaring: `<Ord ord="…">`, og ordet må finnes i `src/data/ordliste.ts`.
- Quiz-svar skrives på én linje i MDX.
- Avkrysning bruker alltid `src/components/Avkrysning.astro` (via `<Sjekkliste>`).

## Oppskrift: avansert guide («Slik gjør jeg det»)
En avansert guide viser en rutine Daniel bruker i dag, og hvordan leseren kan gjøre det samme. Den er stasjonen etter prompt-guiden om samme jobb på linjen: først gjør leseren jobben for hånd med en prompt, så ser hen hvordan den kan gå av seg selv.

**Frontmatter:** som over, med `niva: avansert`. `byggerPa` peker på prompt-guiden om samme jobb. `utkast: true` til Daniel har godkjent guiden.

**Rekkefølge i guiden:**
1. **Problemet:** jobben slik den er uten rutinen, og hva den koster (tid som anslag, penger som står fast, feil).
2. **Slik gjør jeg det i dag:** hva rutinen gjør, når den kjører, og ett ekte resultat (bare målte tall, ingen navn). Vis veien en sak går med `<StatusFlyt>`.
3. **Dette trenger du:** `<Sjekkliste>` med verktøy og oppsett, pris per måned og regnestykket «lønner det seg?» (se under).
4. **Steg for steg:** `<Steg>` for hvert steg i oppsettet, i den rekkefølgen leseren gjør det.
5. **Der jeg godkjenner:** trafikklyset 🟢 agenten gjør det selv, 🟡 jeg godkjenner, 🔴 bare jeg (pris, kontrakt, betaling). Si ærlig fra om det som skjer automatisk, og hvorfor Daniel har sagt ja til det.
6. **Kom i gang:** test først, bare til deg selv. Den vaskede instruksfilen (MD) til nedlasting.
7. `<Merk tone="info">` «Bruker du et annet verktøy?»: bare det som er sjekket.
8. `<VanligeFeil>` og `<DuKanNa>`.

**«Lønner det seg?»:** pris per måned mot tiden rutinen sparer. Tiden er alltid et eksempel leseren endrer, ikke en måling. Regn i år: pris × 12 mot timer spart per dag × arbeidsdager × hva timen er verdt.

**Regler for innholdet:**
- Bare rutiner som er i drift. Det som er planlagt eller usikkert, skrives ikke som fakta.
- Rollenavn, ikke kallenavn: Chief of Staff, Transport Ops, Admin & Invoicing, Tollagent, Booking Bot, LinkedIn-agent.
- Ingen kunde-, transportør- eller personnavn, priser til kunder, marginer eller Daniels mål.
- Instruksfilen vaskes for navn, adresser og interne detaljer, og Daniel godkjenner den før publisering.
