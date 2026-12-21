import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;
const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) => b.data.date.valueOf() - a.data.date.valueOf();

type Kind = 'proyectos' | 'apuntes';
export type Item<K extends Kind> = {
  entry: CollectionEntry<K>; // versión en el idioma pedido (o en español si no hay traducción)
  ref: string; // P-001, A-001… (por antigüedad)
  slug: string; // nombre de la carpeta, igual en ambos idiomas
  fallback: boolean; // true si se pidió inglés y solo existe en español
};

async function list<K extends Kind>(kind: K, prefix: string, lang: Lang): Promise<Item<K>[]> {
  const all = (await getCollection(kind)) as CollectionEntry<K>[];
  const en = new Map(all.filter((e) => e.id.endsWith('@en')).map((e) => [e.id.slice(0, -3), e]));
  const base = all.filter((e) => !e.id.endsWith('@en') && visible(e)).sort(byDateDesc);
  const n = base.length;
  return base.map((es, i) => {
    const tr = lang === 'en' ? en.get(es.id) : undefined;
    return {
      entry: tr ?? es,
      ref: `${prefix}-${String(n - i).padStart(3, '0')}`,
      slug: es.id,
      fallback: lang === 'en' && !tr,
    };
  });
}

/** Proyectos visibles, del más reciente al más antiguo. */
export const getProjects = (lang: Lang = 'es') => list('proyectos', 'P', lang);

/** Apuntes visibles, del más reciente al más antiguo. */
export const getApuntes = (lang: Lang = 'es') => list('apuntes', 'A', lang);

export const year = (d: Date) => d.getUTCFullYear();
