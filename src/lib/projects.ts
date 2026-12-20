import { getCollection } from 'astro:content';

/** Proyectos visibles, del más reciente al más antiguo. Los borradores solo aparecen en desarrollo. */
export async function getProjects() {
  const all = await getCollection('proyectos', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('es-PE', { year: 'numeric', month: 'long', timeZone: 'UTC' });
