// Promptkassa: promptene som vises på siden /promptkassa.
// Selve prompt-teksten skrives ikke her. Den hentes fra guidene, der den allerede står som
// «export const». Retter du en prompt i guiden, blir den rettet her også.
// En MDX-fil kan importeres som en vanlig modul: export const i MDX = en eksport vi kan hente.
import { mal, regler, sprak, limInn as limInnBooking } from '../content/guider/l2-booking/booking-til-sjafor.mdx';
import { kontroll, bareAvvik, ikkeFunnetPa, limInn as limInnKontroll } from '../content/guider/l2-booking/se-over-og-send.mdx';
import { hent, ikkeGjett, svar, limInn as limInnKunde, sitterFast } from '../content/guider/l0-start-her/hva-ai-kan-i-transport.mdx';
import { rolle, stil, sprak as sprakPurring, situasjoner, limInn as limInnPurring } from '../content/guider/l3-dokumenter/purring-signert-fraktbrev.mdx';
import { huskelapp } from '../content/guider/l0-start-her/snakk-inn-prompten.mdx';
import type { LinjeId } from './linjer';

// Jobbene vi filtrerer etter. Rekkefølgen her er rekkefølgen på knappene.
export const promptJobber = ['E-post fra kunde', 'Booking', 'Fraktbrev', 'Når du står fast'] as const;

// typeof promptJobber[number] = én av tekstene i listen over, og ingen andre.
export type PromptJobb = (typeof promptJobber)[number];

export type KassaPrompt = {
  id: string; // brukes som adresse, f.eks. /promptkassa#booking-til-sjafor
  tittel: string;
  nar: string; // én setning: når bruker du denne?
  jobb: PromptJobb;
  linje: LinjeId;
  guide: string; // id-en til guiden prompten kommer fra, f.eks. l2-booking/booking-til-sjafor
  tekst: string;
};

export const prompter: KassaPrompt[] = [
  {
    id: 'hent-fra-e-post',
    tittel: 'Hent opplysningene fra en e-post',
    nar: 'En kunde sender et oppdrag på e-post. Du vil ha lastested, dato, tid og referanse ryddig, uten at AI-en gjetter.',
    jobb: 'E-post fra kunde',
    linje: 'l0',
    guide: 'l0-start-her/hva-ai-kan-i-transport',
    tekst: hent + ikkeGjett + limInnKunde,
  },
  {
    id: 'svar-om-det-som-mangler',
    tittel: 'Svar kunden om det som mangler',
    nar: 'Kunden har glemt dato, tid eller vekt. AI-en skriver svaret der du spør om nøyaktig det som mangler.',
    jobb: 'E-post fra kunde',
    linje: 'l0',
    guide: 'l0-start-her/hva-ai-kan-i-transport',
    tekst: hent + ikkeGjett + svar + limInnKunde,
  },
  {
    id: 'svar-til-kunden',
    tittel: 'Svar til kunden (snakk den inn)',
    nar: 'En kunde spør, for eksempel «Hvor er bilen?». Du sier hva du vet og hva du trenger, og AI-en skriver et kort svar fra deg.',
    jobb: 'E-post fra kunde',
    linje: 'l0',
    guide: 'l0-start-her/snakk-inn-prompten',
    tekst: huskelapp,
  },
  {
    id: 'booking-til-sjafor',
    tittel: 'Booking til sjåfør',
    nar: 'Du har bestillingen fra kunden og innmeldingen fra sjåføren. AI-en lager hele bookingen, sjekker vekt og dato, og skriver på sjåførens språk.',
    jobb: 'Booking',
    linje: 'l2',
    guide: 'l2-booking/booking-til-sjafor',
    tekst: mal + regler + sprak + limInnBooking,
  },
  {
    id: 'kontroller-booking',
    tittel: 'Kontroller bookingen før du sender',
    nar: 'Bookingen er laget. En ny samtale sammenligner den med bestillingen fra kunden og viser bare det som ikke stemmer.',
    jobb: 'Booking',
    linje: 'l2',
    guide: 'l2-booking/se-over-og-send',
    tekst: kontroll + bareAvvik + ikkeFunnetPa + limInnKontroll,
  },
  {
    id: 'purring-signert-fraktbrev',
    tittel: 'Purring på signert fraktbrev',
    nar: 'Du venter på signert fraktbrev fra en transportør. AI-en leser bookingtråden, ser om det allerede er kommet, og skriver ellers riktig purring på hans språk.',
    jobb: 'Fraktbrev',
    linje: 'l3',
    guide: 'l3-dokumenter/purring-signert-fraktbrev',
    tekst: rolle + stil + sprakPurring + situasjoner + limInnPurring,
  },
  {
    id: 'nar-du-star-fast',
    tittel: 'Forklar det enkelt',
    nar: 'Du forstår ikke et svar eller et ord. AI-en forklarer det på nytt, med en analogi fra transport.',
    jobb: 'Når du står fast',
    linje: 'l0',
    guide: 'l0-start-her/hva-ai-kan-i-transport',
    tekst: sitterFast,
  },
];
