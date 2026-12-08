// Husker leserens fremdrift i nettleseren (localStorage). Ingen konto, ingenting sendes til oss.
// Alt lagres under én nøkkel som tekst (JSON), f.eks.:
//   {"fullfort":["l2-booking/booking-til-sjafor"],"sistBesokt":{"id":"…","tittel":"…"}}
// Filen brukes av <script>-er i nettleseren (Linjekart, guidesiden, FikkDuDetTil, forsiden).

const NOKKEL = 'tomkjoring:fremdrift';

// Formen på det vi lagrer. «| null» = sistBesokt kan også være tom.
type Fremdrift = {
  fullfort: string[]; // id-ene til guidene leseren har svart «Ja» på
  sistBesokt: { id: string; tittel: string } | null;
};

// Lager et tomt utgangspunkt. En funksjon (ikke en fast verdi), så vi alltid får et nytt objekt.
function tom(): Fremdrift {
  return { fullfort: [], sistBesokt: null };
}

// Leser fremdriften. try/catch = «prøv, og hvis noe krasjer, gjør dette i stedet».
// Det kan krasje hvis lagringen er skrudd av eller teksten er ødelagt. Da starter vi bare på nytt.
export function hentFremdrift(): Fremdrift {
  try {
    const tekst = localStorage.getItem(NOKKEL);
    // JSON.parse gjør tekst om til et objekt. { ...tom(), ...lagret } fyller inn felt som mangler.
    return tekst ? { ...tom(), ...JSON.parse(tekst) } : tom();
  } catch {
    return tom();
  }
}

// Skriver fremdriften tilbake. JSON.stringify gjør objektet om til tekst (localStorage tar bare tekst).
function lagre(fremdrift: Fremdrift) {
  try {
    localStorage.setItem(NOKKEL, JSON.stringify(fremdrift));
  } catch {
    // Lagring ikke tilgjengelig (f.eks. privat modus i enkelte nettlesere). Siden virker likevel.
  }
}

// Har leseren fullført denne guiden?
export function erFullfort(id: string): boolean {
  return hentFremdrift().fullfort.includes(id);
}

// Krysser av en guide som fullført. includes-sjekken hindrer at den legges inn to ganger.
export function merkFullfort(id: string) {
  const fremdrift = hentFremdrift();
  if (!fremdrift.fullfort.includes(id)) {
    fremdrift.fullfort.push(id);
    lagre(fremdrift);
  }
}

// Husker hvilken guide leseren sist åpnet, så forsiden kan si «Fortsett der du slapp».
export function settSistBesokt(id: string, tittel: string) {
  const fremdrift = hentFremdrift();
  fremdrift.sistBesokt = { id, tittel };
  lagre(fremdrift);
}

// Fyller inn prikkene for fullførte stasjoner, både i linjekartet og i guidens marg.
// Finner alle elementer med data-guide="…" og gir dem data-fullfort. Fargen fikses i CSS.
export function visFullforte() {
  const { fullfort } = hentFremdrift();
  document.querySelectorAll<HTMLElement>('[data-guide]').forEach((prikk) => {
    if (fullfort.includes(prikk.dataset.guide ?? '')) {
      prikk.setAttribute('data-fullfort', '');
      // For skjermlesere: prikken leses opp som «Fullført».
      prikk.setAttribute('role', 'img');
      prikk.setAttribute('aria-label', 'Fullført');
    }
  });
}
