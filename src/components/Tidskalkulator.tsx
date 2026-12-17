// useState er en «hook» fra React: en funksjon som lar komponenten huske verdier
// mellom hver gang den tegnes. https://react.dev/reference/react/useState
// useEffect kjører kode ETTER at React har tegnet, f.eks. en animasjon. https://react.dev/reference/react/useEffect
// useRef husker en verdi uten å tegne på nytt når den endres. https://react.dev/reference/react/useRef
import { useEffect, useRef, useState } from 'react';

// Startverdiene: en vanlig liste (array) med objekter. Hvert objekt er én jobb.
// Ligger UTENFOR komponenten fordi den aldri endres. Det er bare utgangspunktet.
const startJobber = [
  { navn: 'Lage bookinger til sjåfører', minutter: 60, valgt: true },
  { navn: 'Etterspørre signert fraktbrev / POD', minutter: 45, valgt: true },
  { navn: 'Svare på «hvor er bilen?»', minutter: 30, valgt: true },
];

// Til regnestykket «arbeidsdager i året» (samme som i skissen). Bare et anslag.
const ARBEIDSUKER_I_AARET = 46;
const TIMER_PER_ARBEIDSDAG = 7.5;

// Lar et tall gli mykt fra gammel til ny verdi i stedet for å hoppe, som en kilometerteller.
// Returnerer tallet som skal vises akkurat nå. Har leseren skrudd av animasjoner, hopper det rett til målet.
function useGlidendeTall(mal: number) {
  const [vist, setVist] = useState(mal);
  // Husker hvor tallet står nå, så en ny animasjon kan starte der den forrige slapp.
  const naa = useRef(mal);

  // Kjøres hver gang «mal» endres (listen [mal] til slutt sier det).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      naa.current = mal;
      setVist(mal);
      return;
    }
    const fra = naa.current;
    const start = performance.now();
    let ramme = 0;

    // Kjøres én gang per skjermbilde (ca. 60 ganger i sekundet) til animasjonen er ferdig.
    function steg(tid: number) {
      const t = Math.min(1, (tid - start) / 300); // 0 → 1 på 300 ms, samme rytme som resten av siden
      const myk = 1 - Math.pow(1 - t, 3); // rask start, myk landing
      naa.current = fra + (mal - fra) * myk;
      setVist(naa.current);
      if (t < 1) ramme = requestAnimationFrame(steg);
    }
    ramme = requestAnimationFrame(steg);

    // «Rydd opp»: endres tallet igjen før vi er ferdige, stopper vi den gamle animasjonen.
    return () => cancelAnimationFrame(ramme);
  }, [mal]);

  return vist;
}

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

  // Tallet som vises glir mot den ekte summen.
  const minutterVist = useGlidendeTall(minutterTotalt);

  // Gjør om til timer med norsk komma og maks én desimal: 135 min → "2,3"
  const timer = (minutterVist / 60).toLocaleString('nb-NO', { maximumFractionDigits: 1 });
  const arbeidsdager = Math.round(((minutterVist / 60) * ARBEIDSUKER_I_AARET) / TIMER_PER_ARBEIDSDAG);

  // Alt under er JSX: ser ut som HTML, men det er JavaScript.
  // To forskjeller fra HTML: «className» i stedet for «class», og {…} setter inn verdier.
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Resultatkortet. Mørkt i begge tema (i mørkt tema litt lysere enn bakgrunnen, med kant).
          overflow-hidden klipper den blå gløden så den holder seg inne i kortet.
          group: gløden reagerer når musa er over kortet. */}
      <div className="group relative overflow-hidden rounded-stor bg-tekst p-8 text-bakgrunn shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)] dark:bg-flate dark:text-tekst dark:ring-1 dark:ring-kant">
        {/* Myk blå glød i hjørnet. blur-3xl gjør en skarp sirkel om til en uskarp sky. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-aksent/40 blur-3xl transition-transform group-hover:scale-125"
        />
        <div className="relative">
          <p className="text-sm opacity-75">Du bruker omtrent</p>
          {/* tabular-nums: alle sifre like brede, så teksten ikke vrikker mens tallet glir.
              aria-live: skjermlesere leser opp det nye tallet. */}
          <p className="mt-1 font-overskrift text-6xl leading-none tabular-nums sm:text-7xl" aria-live="polite">
            {timer} timer
          </p>
          <p className="mt-3 text-sm opacity-75">
            i uka på jobber AI kan ta. Det er rundt <strong className="font-semibold">{arbeidsdager} arbeidsdager</strong> i året.
          </p>
        </div>
      </div>

      <ul className="space-y-3">
        {/* .map() lager ett <li> per jobb. Slik lager vi lister i React. */}
        {jobber.map((jobb, index) => (
          // key = en unik merkelapp per rad, så React vet hvilken rad som er hvilken
          // når listen endres. Uten den gir React en advarsel.
          // Avkrysset rad: svak blå tone. Ikke avkrysset: dempet, så det er lett å se hva som teller med.
          // hover: kanten blir blåaktig og raden løfter seg litt (skygge + 1 px opp).
          <li
            key={jobb.navn}
            className={`flex items-center gap-3 rounded-kort border p-3 transition hover:-translate-y-px hover:border-aksent/40 hover:shadow-[0_8px_24px_-12px_rgb(2_132_199/0.35)] motion-reduce:hover:translate-y-0 ${
              jobb.valgt ? 'border-kant bg-flate' : 'border-dashed border-kant bg-transparent'
            }`}
          >
            {/* Samme avkrysning som Avkrysning.astro (se forklaringen der): ekte boks er usynlig (sr-only),
                og den synlige boksen etter den reagerer med peer-checked:. Astro-komponenter kan ikke
                brukes inni React, derfor er klassene kopiert. Endrer du stilen, endre begge steder. */}
            <label
              className={`group flex min-h-11 flex-1 cursor-pointer items-center gap-3 text-sm transition-opacity select-none ${
                jobb.valgt ? '' : 'opacity-55'
              }`}
            >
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

            {/* Minus: trekk fra 5 min. Math.max(0, …) gjør at vi aldri går under 0.
                disabled ved 0, så knappen ser «tom» ut i stedet for å ikke gjøre noe. */}
            <button
              type="button"
              aria-label={`Mindre tid på ${jobb.navn}`}
              disabled={jobb.minutter === 0}
              className={knappKlasser}
              onClick={() => oppdater(index, { minutter: Math.max(0, jobb.minutter - 5) })}
            >
              −
            </button>

            {/* key={jobb.minutter}: nytt tall = ny «key», så React lager tallet på nytt og animasjonen
                (animate-tall-inn) spilles hver gang. Et lite triks for å starte en CSS-animasjon på nytt. */}
            <span className={`w-20 text-center text-sm tabular-nums ${jobb.valgt ? '' : 'opacity-55'}`}>
              <span key={jobb.minutter} className="inline-block motion-safe:animate-tall-inn">
                {jobb.minutter}
              </span>{' '}
              min/uke
            </span>

            {/* Pluss: legg til 5 min. onClick tar en funksjon. () => … er en kort måte å skrive den på. */}
            <button
              type="button"
              aria-label={`Mer tid på ${jobb.navn}`}
              className={knappKlasser}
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

// Felles stil for − og +, så de to knappene alltid er like.
// hover: fylles med aksentfarge. active: trykkes ned (scale-90). disabled: halvt gjennomsiktig, ingen hover.
const knappKlasser =
  'grid size-11 shrink-0 place-items-center rounded-full border border-kant text-lg transition hover:border-aksent hover:bg-aksent hover:text-pa-aksent active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-kant disabled:hover:bg-transparent disabled:hover:text-tekst motion-reduce:active:scale-100';
