import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const anh = z.object({ src: z.string(), alt: z.string(), chu_thich: z.string().optional() });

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
    trang_thai: z.string().optional(),
    so_lieu: z.array(z.object({ so: z.string(), nhan: z.string() })).optional(),
    lien_ket: z.array(z.object({ ten: z.string(), url: z.string() })).optional(),
    anh_phu: z.array(anh).optional(),
  }),
});
const duAnEn = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/du-an-en' }), schema: duAn.schema });
export const collections = { 'du-an': duAn, 'du-an-en': duAnEn };
