// Consultas al contenido, filtradas por idioma y ordenadas.
// Las páginas las usan en vez de llamar a getCollection() directamente.
import { getCollection, getEntry } from 'astro:content';
import { splitId, type Lang } from '../i18n/ui';

async function getEntries(lang: Lang, type: 'proyecto' | 'experiencia') {
  const all = await getCollection(
    'proyectos',
    ({ id, data }) => splitId(id).lang === lang && data.type === type,
  );
  return all.sort(
    (a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** Proyectos (página Proyectos). */
export const getProjects = (lang: Lang) => getEntries(lang, 'proyecto');

/** Memoria y práctica (página Experiencia). */
export const getExperience = (lang: Lang) => getEntries(lang, 'experiencia');

/**
 * Páginas de caso (/proyectos/<slug>/). Por ahora apagadas: las filas enlazan
 * a GitHub. El texto de cada caso sigue en su archivo .md; para volver a
 * publicarlas basta con poner esto en true.
 */
export const CASE_STUDIES_ENABLED = false;

/** Un proyecto tiene página propia solo si su archivo trae texto bajo el encabezado. */
export function hasCaseStudy(project: { body?: string }) {
  return CASE_STUDIES_ENABLED && Boolean(project.body?.trim());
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
