// Content collections: Astros måte å holde orden på innhold (her: guidene).
// https://docs.astro.build/en/guides/content-collections/
// reference = lar en guide peke på en annen guide (se byggerPa under).
import { defineCollection, reference } from 'astro:content';
// glob = finner filer ut fra et mønster, f.eks. «alle .mdx-filer i en mappe».
import { glob } from 'astro/loaders';
// Zod = bibliotek som sjekker at data har riktig form. https://zod.dev
import { z } from 'astro/zod';

// Samlingen «guider»: alle .mdx-filer i src/content/guider/ og undermappene (**).
const guider = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/guider' }),

  // Schemaet er en sjekkliste for frontmatter (feltene mellom --- øverst i hver guide).
  // Mangler et felt eller har feil type, stopper bygget med en tydelig feilmelding.
  // Som en kontroll før avgang: mangler fraktbrevet, kjører ikke bilen.
  schema: z.object({
    tittel: z.string(), // må være tekst
    ingress: z.string(),
    utfall: z.string(), // «Dette får du ut av guiden»: én setning om resultatet leseren sitter igjen med
    ferdighet: z.string(), // «Ny ferdighet»: den ene tingen leseren lærer her og tar med videre
    // «Du trenger fra før»: guider leseren bør ha tatt først, skrevet som id, f.eks. l0-start-her/hva-ai-kan-i-transport.
    // reference('guider') sjekker at guiden finnes. Skriver du feil id, stopper bygget.
    // https://docs.astro.build/en/guides/content-collections/#defining-collection-references
    byggerPa: z.array(reference('guider')).default([]),
    reisetid: z.number().int().positive(), // omtrent hvor mange minutter guiden tar
    verktoy: z.array(z.string()).default([]), // liste med tekst, f.eks. ['ChatGPT', 'Excel']. Mangler den: tom liste
    linje: z.enum(['l0', 'l1', 'l2', 'l3', 'l4', 'l5']), // må være én av disse
    rekkefolge: z.number().int().positive(), // stasjonsnummer på linjen: 1, 2, 3 …
    type: z.string(), // vises under stasjonen, f.eks. «Prompt-mal» eller «Les · 6 min»
    niva: z.enum(['lett', 'middels', 'avansert']).default('lett'), // mangler den, blir den «lett»
    utkast: z.boolean().default(false), // true = vises ikke på nettsiden
  }),
});

// Astro leter etter denne eksporten for å vite hvilke samlinger som finnes.
export const collections = { guider };
