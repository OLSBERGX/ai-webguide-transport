# Designverdier

Alle designvalg samlet. Navnene brukes som CSS-variabler og Tailwind-klasser.
Når en verdi er lagt inn i koden, gjelder koden. Endrer du noe, oppdater denne filen.

## Farger
| Navn          | Lyst      | Mørkt     | Brukes til                          |
|---------------|-----------|-----------|-------------------------------------|
| bakgrunn      | #FFFFFF   | #141416   | Sidens bakgrunn                     |
| flate         | #FFFFFF   | #1C1C1F   | Kort, felt, knapper med kant        |
| flate-dempet  | #F7F5F2   | #18181B   | Seksjoner som skal skille seg ut    |
| tekst         | #27272A   | #F4F4F5   | All hovedtekst                      |
| tekst-dempet  | #5F5F66   | #A1A1AA   | Ingresser, hjelpetekst, metadata    |
| kant          | #E7E5E4   | #2E2E33   | Rammer og skillelinjer              |
| aksent        | #0284C7   | #0284C7   | Knapper, lenker, uthevede ord       |
| på-aksent     | #FFFFFF   | #FFFFFF   | Tekst/ikon oppå aksent              |
| varm-flate    | #FBEDE6   | #2A1A14   | Merkelapper, ønske-boks, «Etter»    |
| varm-tekst    | #9A3F22   | #F0A585   | Tekst oppå varm-flate               |

Linjefarger (linjekartet, samme i begge tema):
L0 #5B6470 · L1 #2F7F76 · L2 #C2611F · L3 #3E64C4 · L4 #8A55B0 · L5 #B23E62

Statusfarger («du er her»-prikken i guiden, pulserer):
status-underveis #F59E0B (gul) · status-ferdig #10B981 (grønn, endestasjon og riktig svar) · status-feil #E5484D (rød, feil svar i quiz)

Nivå-merkelapp i guiden: lett = status-ferdig (grønn) · middels = status-underveis (gul) · avansert = niva-avansert #C0564B (rolig rød). Reisetid = varm (oransje), verktøy = aksent (blå).

## Skrift
- overskrift: Instrument Serif, vekt 400, tett linjeavstand (1–1.1)
- brødtekst: Inter, 400 / 500 / 600
- kode og prompts: JetBrains Mono
- Størrelser: hero 48–92px (skalerer) · h1 60 · h2 44 · ingress 19–20 · brødtekst 16–17 · liten 14 · etikett 13 (store bokstaver, luft mellom)

## Hjørner
- liten: 12px (felt, små knapper)
- middels: 20px (kort)
- stor: 28px (store seksjonsbokser)
- pille: 999px (knapper, merkelapper)

## Avstander
- Skala: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96px
- Luft mellom seksjoner: 96px
- Maks bredde side: 1200px · lesebredde guide: 760px
- Klikkflater minst 44×44px
