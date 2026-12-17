// De seks linjene i linjekartet. Én kilde, brukt av både forsiden og guidesidene.
// «laerer» står under navnet i linjekartet og fullfører setningen «Du lærer å …».
// Fargene finnes også som Tailwind-klasser (bg-l0 …) i global.css, men her trenger vi
// dem som tekst, fordi Tailwind ikke forstår klasser som bygges i koden (f.eks. `bg-${id}`).

// «export» gjør at andre filer kan importere listen.
// «as const» sier til TypeScript: dette endres aldri, så husk de eksakte verdiene
// ('l0', 'l1' …) i stedet for bare «en tekst».
export const linjer = [
  { id: "l0", kode: "L0", navn: "Start her", laerer: "bruke AI trygt i jobben", farge: "#5B6470" },
  { id: "l1", kode: "L1", navn: "Nye lass", laerer: "gjøre kundens e-post om til en rad på lastebrettet", farge: "#2F7F76" },
  { id: "l2", kode: "L2", navn: "Booking", laerer: "sende ferdig booking til sjåfør eller transportør", farge: "#C2611F" },
  { id: "l3", kode: "L3", navn: "Fraktbrev", laerer: "få inn signert fraktbrev, så du kan fakturere", farge: "#3E64C4" },
  { id: "l4", kode: "L4", navn: "Toll", laerer: "lage tolldokumenter riktig", farge: "#8A55B0" },
  { id: "l5", kode: "L5", navn: "Svar kunden", laerer: "svare på «Hvor er bilen?» og andre spørsmål", farge: "#B23E62" },
] as const;

// En type er en regel for hvilke verdier som er lov. Les den innenfra og ut:
//   typeof linjer          = typen til listen over
//   [number]               = ett element i listen
//   ['id']                 = id-feltet i elementet
// Resultat: LinjeId kan bare være 'l0' | 'l1' | 'l2' | 'l3' | 'l4' | 'l5'.
export type LinjeId = (typeof linjer)[number]["id"];

// Finner én linje ut fra id-en, f.eks. finnLinje('l2') → { navn: 'Booking', … }.
// «!» til slutt lover TypeScript at linjen alltid finnes. Det er trygt, fordi
// LinjeId bare tillater id-er som står i listen.
export function finnLinje(id: LinjeId) {
  return linjer.find((linje) => linje.id === id)!;
}
