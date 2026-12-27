// Vérifie les fiches des pièces (src/pieces/…/fiche.yaml) : une faute de frappe
// donne un message d'erreur au lieu d'une page cassée.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { prixPour, tailles, types } from './outils/mots.js';

const pieces = defineCollection({
  // Le numéro de la pièce est le nom de son dossier.
  loader: glob({ pattern: '*/fiche.yaml', base: 'src/pieces', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z
    .strictObject({
      type: z.enum(Object.keys(types)),
      matières: z.object({ fr: z.string(), en: z.string() }),
      taille: z.union([z.number(), z.enum(Object.keys(tailles))]).optional(),
      'fait avec': z.string().optional(),
      prix: z.union([z.number(), z.partialRecord(z.enum(Object.keys(prixPour)), z.number())]).optional(),
      vendu: z.enum(['oui', 'non']).default('non'),
      photos: z.array(z.string()).min(1),
      description: z.object({ fr: z.string(), en: z.string() }).optional(),
      ordre: z.number(),
      adresse: z.object({ fr: z.string(), en: z.string() }),
    })
    .refine((piece) => piece.vendu === 'oui' || piece.prix, 'Il faut un prix, ou « vendu: oui »'),
});

export const collections = { pieces };
