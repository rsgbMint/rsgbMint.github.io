import { getCollection, type CollectionEntry } from 'astro:content';

const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;
const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) => b.data.date.valueOf() - a.data.date.valueOf();

/** Proyectos visibles, del más reciente al más antiguo, con su referencia P-001, P-002… (por antigüedad). */
export async function getProjects() {
  const all = (await getCollection('proyectos', visible)).sort(byDateDesc);
  return withRefs(all, 'P');
}

/** Apuntes visibles, con su referencia A-001… */
export async function getApuntes() {
  const all = (await getCollection('apuntes', visible)).sort(byDateDesc);
  return withRefs(all, 'A');
}

function withRefs<T extends CollectionEntry<'proyectos'> | CollectionEntry<'apuntes'>>(list: T[], prefix: string) {
  const n = list.length;
  return list.map((entry, i) => ({ entry, ref: `${prefix}-${String(n - i).padStart(3, '0')}` }));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('es-PE', { year: 'numeric', month: 'long', timeZone: 'UTC' });

export const year = (d: Date) => d.getUTCFullYear();
