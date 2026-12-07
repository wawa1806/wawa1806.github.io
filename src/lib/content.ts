// Consultas al contenido, filtradas por idioma y ordenadas.
// Las páginas las usan en vez de llamar a getCollection() directamente.
import { getCollection, getEntry } from 'astro:content';
import { splitId, type Lang } from '../i18n/ui';

export async function getProjects(lang: Lang) {
  const all = await getCollection('proyectos', ({ id }) => splitId(id).lang === lang);
  return all.sort(
    (a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** Un proyecto tiene página propia solo si su archivo trae texto bajo el encabezado. */
export function hasCaseStudy(project: { body?: string }) {
  return Boolean(project.body?.trim());
}

const statusOrder = { actual: 0, terminado: 1, pendiente: 2 } as const;

export async function getReadings() {
  const all = await getCollection('lecturas');
  return all.sort(
    (a, b) =>
      statusOrder[a.data.status] - statusOrder[b.data.status] ||
      (b.data.started?.getTime() ?? 0) - (a.data.started?.getTime() ?? 0),
  );
}

export async function getPage(lang: Lang, name: 'sobre-mi' | 'ahora') {
  const page = await getEntry('paginas', `${lang}/${name}`);
  if (!page) throw new Error(`Falta src/content/paginas/${lang}/${name}.md`);
  return page;
}
