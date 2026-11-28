import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const duAn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/du-an' }),
  schema: z.object({
    ten: z.string(),
    mo_ta: z.string(),
    vai_tro: z.string(),
    linh_vuc: z.array(z.string()),
    nam: z.string(),
    don_vi: z.string(),
    anh: z.string(),
    anh_alt: z.string(),
    thu_tu: z.number(),
    lien_ket: z.string().optional(),
  }),
});
export const collections = { 'du-an': duAn };
