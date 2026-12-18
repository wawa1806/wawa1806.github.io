// Consultas al contenido, filtradas por idioma y ordenadas.
// Las páginas las usan en vez de llamar a getCollection() directamente.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { splitId, url, type Lang } from '../i18n/ui';
import { experienceDetailsEnabled } from './features.mjs';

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
  if (!experienceDetailsEnabled) return [];
  const entries = await getExperience(lang);
  return entries.map((entry) => ({
    params: { slug: splitId(entry.id).slug },
    props: { entry },
  }));
}

export function experienceHref(entry: PortfolioEntry) {
  if (!experienceDetailsEnabled || entry.collection !== 'experiencia') return undefined;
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

// En Sobre mí se añaden las nuevas participaciones al final de la lista.
// OJO: busca el título exacto "## Participación" / "## Involvement" en sobre-mi.md.
// Si se renombra esa sección, hay que cambiar `heading` aquí también (si no, el build falla).
export async function getRecentEvents(lang: Lang) {
  const about = await getPage(lang, 'sobre-mi');
  const heading = lang === 'es' ? 'Participación' : 'Involvement';
  const lines = (about.body ?? '').split(/\r?\n/);
  const start = lines.findIndex(line => line.trim() === '## ' + heading);
  if (start < 0) throw new Error('Falta la sección ' + heading + ' en ' + about.id);

  const events = [];
  for (const line of lines.slice(start + 1)) {
    if (/^#{1,2}\s/.test(line)) break;
    const item = line.match(/^\s*[-*+]\s+(.+?)(?:\s+\(([^()]+)\))?\s*$/);
    if (item) events.push({ name: item[1], institution: item[2] });
  }
  return {
    recent: events.slice(-3).reverse(),
    allHref: url(lang, 'about') + '#' + heading.toLowerCase(),
  };
}
