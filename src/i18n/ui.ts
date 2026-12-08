// Todo lo que cambia según el idioma y no es contenido (menús, botones, títulos)
// vive aquí. El contenido largo está en src/content/.
import { getRelativeLocaleUrl } from 'astro:i18n';

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const site = {
  name: 'Lukas Estay',
  github: 'https://github.com/wawa1806',
  linkedin: 'https://www.linkedin.com/in/lukas-estay',
  email: 'lukasestay18@gmail.com',
};

// Cada página tiene un slug distinto por idioma. El selector de idioma usa
// esta tabla para saltar a la página equivalente.
export const routes = {
  home: { es: '', en: '' },
  experience: { es: 'experiencia', en: 'experience' },
  projects: { es: 'proyectos', en: 'projects' },
  about: { es: 'sobre-mi', en: 'about' },
  now: { es: 'ahora', en: 'now' },
} as const;
export type RouteKey = keyof typeof routes;

/** URL interna de una página: url('en', 'projects', 'memoria-llm') → /en/projects/memoria-llm/ */
export function url(lang: Lang, route: RouteKey, slug?: string): string {
  const path = [routes[route][lang], slug].filter(Boolean).join('/');
  return getRelativeLocaleUrl(lang, path);
}

const ui = {
  es: {
    'meta.description':
      'Portafolio de Lukas Estay, Ingeniero Civil Biomédico: IA aplicada a salud, fine-tuning de LLMs, evaluación de modelos y datos.',
    'nav.home': 'Inicio',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.about': 'Sobre mí',
    'nav.now': 'Ahora',
    'nav.skip': 'Saltar al contenido',
    'theme.toggle': 'Cambiar tema claro/oscuro',
    'lang.switch': 'Read in English',
    'home.hello': '¡Hola, soy Lukas!',
    'home.role': 'Ingeniero Civil Biomédico · IA/ML Engineer',
    'home.intro':
      'Titulado en 2026 de la Universidad de Concepción. Durante mi formación me enfoqué bastante en las áreas de Machine Learning y LLMs. Esto llevó a que realizara mi trabajo de memoria de título en el entrenamiento de un LLM pequeño para la clasificación y justificación del riesgo de mortalidad en pacientes en una lista de espera quirúrgica. Actualmente me encuentro en búsqueda de mi primera oportunidad laboral y me sigo especializando de manera autodidacta en las áreas de Machine Learning e IA.',
    'home.cta.about': 'Sobre mí',
    'home.cta.contact': 'Escríbeme',
    'home.experience.title': 'Experiencia',
    'home.projects.title': 'Proyectos',
    'home.more': 'Ver más →',
    'home.profile.eyebrow': 'Perfil',
    'home.now': 'En qué estoy ahora',
    'home.now.more': 'Más detalles →',
    'experience.eyebrow': 'Memoria y práctica',
    'experience.title': 'Experiencia',
    'projects.eyebrow': 'Trabajo seleccionado',
    'projects.title': 'Proyectos',
    'projects.intro':
      'Cada proyecto cuenta el problema, qué hice, los resultados con números y sus limitaciones.',
    'projects.featured': 'Destacados',
    'projects.others': 'Otros proyectos',
    'project.status.terminado': 'Terminado',
    'project.status.en-curso': 'En curso',
    'project.repo': 'Código en GitHub',
    'project.github': 'Ver el código en GitHub',
    'project.private': 'Repositorio privado (por ahora no es público)',
    'project.pdf': 'Abrir el informe de la memoria (PDF)',
    'project.back': '← Volver a proyectos',
    'project.stack': 'Stack',
    'project.read': 'Leer caso →',
    'now.projects': 'Proyectos en curso',
    'now.reading': 'Lecturas y cursos',
    'now.updated': 'Actualizado',
    'reading.libro.actual': 'Leyendo',
    'reading.libro.terminado': 'Leído',
    'reading.libro.pendiente': 'Por leer',
    'reading.curso.actual': 'En curso',
    'reading.curso.terminado': 'Terminado',
    'reading.curso.pendiente': 'Pendiente',
    'reading.kind.libro': 'Libro',
    'reading.kind.curso': 'Curso',
    'footer.built': 'Hecho con Astro · código en GitHub',
    '404.title': 'Página no encontrada',
    '404.text': 'La página que buscas no existe o cambió de lugar.',
    '404.back': 'Volver al inicio',
  },
  en: {
    'meta.description':
      'Portfolio of Lukas Estay, Biomedical Engineer: AI for healthcare, LLM fine-tuning, model evaluation and data.',
    'nav.home': 'Home',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.now': 'Now',
    'nav.skip': 'Skip to content',
    'theme.toggle': 'Toggle light/dark theme',
    'lang.switch': 'Leer en español',
    'home.hello': "Hi, I'm Lukas!",
    'home.role': 'Biomedical Engineer · AI/ML Engineer',
    'home.intro':
      "I graduated in 2026 from Universidad de Concepción (Chile). During my studies I focused heavily on machine learning and LLMs, which led me to write my thesis on training a small LLM to classify and justify the mortality risk of patients on a surgical waiting list. I'm currently looking for my first job, and I keep specializing in machine learning and AI through self-directed study.",
    'home.cta.about': 'About me',
    'home.cta.contact': 'Get in touch',
    'home.experience.title': 'Experience',
    'home.projects.title': 'Projects',
    'home.more': 'See more →',
    'home.profile.eyebrow': 'Profile',
    'home.now': "What I'm doing now",
    'home.now.more': 'More details →',
    'experience.eyebrow': 'Thesis and internship',
    'experience.title': 'Experience',
    'projects.eyebrow': 'Selected work',
    'projects.title': 'Projects',
    'projects.intro':
      'Each project covers the problem, what I did, the results with numbers, and its limitations.',
    'projects.featured': 'Featured',
    'projects.others': 'Other projects',
    'project.status.terminado': 'Completed',
    'project.status.en-curso': 'In progress',
    'project.repo': 'Code on GitHub',
    'project.github': 'View the code on GitHub',
    'project.private': 'Private repository (not public for now)',
    'project.pdf': 'Open the thesis report (PDF)',
    'project.back': '← Back to projects',
    'project.stack': 'Stack',
    'project.read': 'Read case study →',
    'now.projects': 'Ongoing projects',
    'now.reading': 'Reading and courses',
    'now.updated': 'Updated',
    'reading.libro.actual': 'Reading',
    'reading.libro.terminado': 'Read',
    'reading.libro.pendiente': 'To read',
    'reading.curso.actual': 'In progress',
    'reading.curso.terminado': 'Completed',
    'reading.curso.pendiente': 'Planned',
    'reading.kind.libro': 'Book',
    'reading.kind.curso': 'Course',
    'footer.built': 'Built with Astro · source on GitHub',
    '404.title': 'Page not found',
    '404.text': "The page you're looking for doesn't exist or has moved.",
    '404.back': 'Back to home',
  },
} as const;

export type UiKey = keyof (typeof ui)['es'];

/** Devuelve la función t() para un idioma: t('nav.projects') → 'Proyectos' */
export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Fecha legible: formatDate(fecha, 'es') → 'agosto de 2026' */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CL' : 'en-US', {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** Separa el id de un archivo de contenido: 'es/memoria-llm' → { lang: 'es', slug: 'memoria-llm' } */
export function splitId(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}
