# Mappestruktur

```
tomkjoring/
├── CLAUDE.md               ← regler for alle agenter
├── STRUKTUR.md             ← denne filen
├── NESTE.md                ← hvor vi slapp, neste steg, løse tråder (skrives om hver økt)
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
│   ├── data/               ← faste lister i TypeScript (linjer, jobber, ordliste)
│   ├── components/         ← gjenbrukbare deler (Astro, React bare når interaktivt)
│   │   └── guide/          ← byggeklosser til guidene (Steg, ForEtter, VanligeFeil, Ord …), sendes inn til MDX uten import
│   ├── scripts/            ← TypeScript som kjører i nettleseren og deles av flere komponenter (fremdrift.ts)
│   ├── layouts/            ← sidemaler (Base, Guide)
│   ├── pages/              ← ruter: index.astro, guider/[...slug].astro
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