// Ordlisten: fagord forklart på vanlig norsk.
// Brukes av <Ord> (forklaringsboblen i guidene) og av siden /ordliste.
// Nytt ord? Legg det til her, så kan du bruke <Ord ord="nøkkel" /> i alle guider.

// Record<A, B> er TypeScript for «et oppslagsverk»: nøkler av type A, verdier av type B.
// Nøkkelen (f.eks. 'ai-agent') er det du skriver i <Ord ord="…">.
export const ordliste: Record<string, { ord: string; forklaring: string }> = {
  prompt: {
    ord: 'Prompt',
    forklaring:
      'Teksten du skriver til AI-en for å si hva den skal gjøre. Tenk på det som en arbeidsordre: jo tydeligere den er, jo bedre blir jobben.',
  },
  'ai-agent': {
    ord: 'AI-agent',
    forklaring:
      'En AI som ikke bare svarer på spørsmål, men gjør oppgaver for deg. For eksempel: leser e-posten, finner lasset i lastelisten og skriver et utkast.',
  },
  utkast: {
    ord: 'Utkast',
    forklaring:
      'En e-post eller melding som er ferdig skrevet, men ikke sendt. Du ser over og trykker send selv, så du har alltid kontrollen.',
  },
  eori: {
    ord: 'EORI-nummer',
    forklaring:
      'EUs organisasjonsnummer i tollen. Det brukes ikke i Norge, der bruker Tolletaten organisasjonsnummeret. Men skal sendingen gjennom EU-tollen, for eksempel når bilen kjører fra Norge inn i EU, trengs det.',
  },
  pod: {
    ord: 'POD',
    forklaring: 'Proof of Delivery. Signert bevis på at varene er levert, ofte et bilde av fraktbrevet.',
  },
  lasteliste: {
    ord: 'Lasteliste',
    forklaring:
      'Oversikten over lassene dine: hvor de skal hentes og leveres, når, og med hvilke referanser. Ofte et regneark.',
  },
  chatgpt: {
    ord: 'ChatGPT / Claude',
    forklaring:
      'AI-verktøy du skriver til som i en chat. Begge har gratisversjoner som holder fint til å komme i gang.',
  },
  personopplysninger: {
    ord: 'Personopplysninger',
    forklaring:
      'Opplysninger som kan knyttes til en bestemt person, for eksempel navn, telefonnummer eller personnummer. Firmaet har ansvaret for hvordan de brukes og deles.',
  },
};
