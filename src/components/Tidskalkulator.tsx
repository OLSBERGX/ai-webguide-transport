// useState er en «hook» fra React: en funksjon som lar komponenten huske verdier
// mellom hver gang den tegnes. https://react.dev/reference/react/useState
import { useState } from 'react';

// Startverdiene: en vanlig liste (array) med objekter. Hvert objekt er én jobb.
// Ligger UTENFOR komponenten fordi den aldri endres. Det er bare utgangspunktet.
const startJobber = [
  { navn: 'Lage bookinger til sjåfører', minutter: 60, valgt: true },
  { navn: 'Etterspørre signert fraktbrev / POD', minutter: 45, valgt: true },
  { navn: 'Svare på «hvor er bilen?»', minutter: 30, valgt: true },
];

// En React-komponent er bare en funksjon som returnerer HTML-aktig kode (JSX).
// React kjører hele funksjonen på nytt hver gang noe i «state» endrer seg.
// «export default» gjør at andre filer kan importere den (index.astro gjør det).
export default function Tidskalkulator() {
  // useState gir oss to ting:
  //   jobber     = verdien akkurat nå (listen over)
  //   setJobber  = funksjonen vi MÅ bruke for å endre den. Da tegner React på nytt.
  // [a, b] = … kalles «destrukturering»: vi pakker ut to verdier fra én liste.
  const [jobber, setJobber] = useState(startJobber);

  // Endrer én jobb i listen.
  //   index   = hvilken jobb (0, 1 eller 2)
  //   endring = det som skal endres, f.eks. { minutter: 65 } eller { valgt: false }
  // Partial<…> er TypeScript for «et objekt med NOEN av feltene til en jobb».
  // Vi lager en HELT NY liste i stedet for å endre den gamle, fordi React bare
  // oppdager endringer når den får en ny liste (som å levere nytt fraktbrev,
  // ikke rette på det gamle med penn).
  function oppdater(index: number, endring: Partial<(typeof startJobber)[number]>) {
    // .map() går gjennom alle jobbene og lager en ny liste.
    // Er det jobben vi skal endre (i === index)? Lag en kopi med endringen.
    // { ...jobb, ...endring } = «ta alt fra jobb, og overskriv med det som er i endring».
    // Ellers: behold jobben som den er.
    setJobber(jobber.map((jobb, i) => (i === index ? { ...jobb, ...endring } : jobb)));
  }

  // Summen regnes ut på nytt hver gang komponenten tegnes. Derfor trenger den ikke egen state.
  //   .filter() beholder bare jobbene som er krysset av
  //   .reduce() legger sammen minuttene, og starter på 0
  const minutterTotalt = jobber.filter((j) => j.valgt).reduce((sum, j) => sum + j.minutter, 0);

  // Gjør om til timer med norsk komma og maks én desimal: 135 min → "2,3"
  const timer = (minutterTotalt / 60).toLocaleString('nb-NO', { maximumFractionDigits: 1 });

  // Alt under er JSX: ser ut som HTML, men det er JavaScript.
  // To forskjeller fra HTML: «className» i stedet for «class», og {…} setter inn verdier.
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Den mørke boksen med summen. {timer} oppdateres automatisk når state endres. */}
      <div className="rounded-stor bg-tekst p-8 text-bakgrunn">
        <p className="text-sm opacity-80">Du bruker omtrent</p>
        <p className="font-overskrift text-6xl">{timer} timer</p>
        <p className="mt-2 text-sm opacity-80">i uka på jobber AI kan ta.</p>
      </div>

      <ul className="space-y-3">
        {/* .map() lager ett <li> per jobb. Slik lager vi lister i React. */}
        {jobber.map((jobb, index) => (
          // key = en unik merkelapp per rad, så React vet hvilken rad som er hvilken
          // når listen endres. Uten den gir React en advarsel.
          <li key={jobb.navn} className="flex items-center gap-3 rounded-kort border border-kant bg-flate p-3">
            {/* Samme avkrysning som Avkrysning.astro (se forklaringen der): ekte boks er usynlig (sr-only),
                og den synlige boksen etter den reagerer med peer-checked:. Astro-komponenter kan ikke
                brukes inni React, derfor er klassene kopiert. Endrer du stilen, endre begge steder. */}
            <label className="group flex min-h-11 flex-1 cursor-pointer items-center gap-3 text-sm select-none">
              {/* checked = React bestemmer om boksen er krysset av (fra state).
                  onChange = kjøres når brukeren klikker. e.target.checked er true/false. */}
              <input
                type="checkbox"
                className="peer sr-only"
                checked={jobb.valgt}
                onChange={(e) => oppdater(index, { valgt: e.target.checked })}
              />
              <span
                aria-hidden="true"
                className="grid size-[18px] shrink-0 place-items-center rounded-[4px] border border-kant bg-flate transition-all group-hover:border-aksent peer-checked:border-aksent peer-checked:bg-aksent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-aksent motion-safe:peer-checked:animate-hake [&_polyline]:[stroke-dasharray:16] [&_polyline]:[stroke-dashoffset:16] [&_polyline]:transition-all [&_polyline]:delay-100 peer-checked:[&_polyline]:[stroke-dashoffset:0]"
              >
                <svg viewBox="0 0 12 10" className="h-2.5 w-3">
                  <polyline
                    points="1.5 6 4.5 9 10.5 1"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {jobb.navn}
            </label>

            {/* Minus: trekk fra 5 min. Math.max(0, …) gjør at vi aldri går under 0. */}
            <button
              type="button"
              aria-label={`Mindre tid på ${jobb.navn}`}
              className="size-11 rounded-full border border-kant"
              onClick={() => oppdater(index, { minutter: Math.max(0, jobb.minutter - 5) })}
            >
              −
            </button>

            <span className="w-20 text-center text-sm">{jobb.minutter} min/uke</span>

            {/* Pluss: legg til 5 min. onClick tar en funksjon. () => … er en kort måte å skrive den på. */}
            <button
              type="button"
              aria-label={`Mer tid på ${jobb.navn}`}
              className="size-11 rounded-full border border-kant"
              onClick={() => oppdater(index, { minutter: jobb.minutter + 5 })}
            >
              +
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
