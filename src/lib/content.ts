// Consultas al contenido, filtradas por idioma y ordenadas.
// Las páginas las usan en vez de llamar a getCollection() directamente.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { splitId, url, type Lang } from '../i18n/ui';

export type PortfolioEntry = CollectionEntry<'proyectos' | 'experiencia'>;

async function getEntries<C extends 'proyectos' | 'experiencia'>(lang: Lang, collection: C) {
  const entries = await getCollection(collection, ({ id }) => splitId(id).lang === lang);
  return entries.sort(
    (a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime(),
  );
}

export const getProjects = (lang: Lang) => getEntries(lang, 'proyectos');
export const getExperience = (lang: Lang) => getEntries(lang, 'experiencia');

export async function getExperiencePaths(lang: Lang) {
  const entries = await getExperience(lang);
  return entries.map((entry) => ({
    params: { slug: splitId(entry.id).slug },
    props: { entry },
  }));
}

export function isProjectHighlight(entry: PortfolioEntry) {
  return ['servidor-mcp', 'dashboard-equipos-medicos'].includes(splitId(entry.id).slug);
}

export function experienceHref(entry: PortfolioEntry) {
  if (entry.collection !== 'experiencia') return undefined;
  const { lang, slug } = splitId(entry.id);
  return url(lang, 'experience', slug);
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
