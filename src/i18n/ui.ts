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
};

// Cada página tiene un slug distinto por idioma. El selector de idioma usa
// esta tabla para saltar a la página equivalente.
export const routes = {
  home: { es: '', en: '' },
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
    'nav.projects': 'Proyectos',
    'nav.about': 'Sobre mí',
    'nav.now': 'Ahora',
    'nav.skip': 'Saltar al contenido',
    'theme.toggle': 'Cambiar tema claro/oscuro',
    'lang.switch': 'Read in English',
    'home.hello': 'Hola, soy Lukas.',
    'home.role': 'Ingeniero Civil Biomédico · IA/ML Engineer',
    'home.intro':
      'Titulado en 2026 de la Universidad de Concepción. Durante mi formación me enfoqué bastante en las áreas de Machine Learning y LLMs. Esto llevó a que realizara mi trabajo de memoria de título en el entrenamiento de un LLM pequeño para la clasificación y justificación del riesgo de mortalidad en pacientes en una lista de espera quirúrgica. Actualmente me sigo especializando de manera autodidacta en las áreas de Machine Learning e IA.',
    'home.cta.projects': 'Ver proyectos',
    'home.cta.about': 'Sobre mí',
    'home.cta.contact': 'Escríbeme',
    'home.projects.eyebrow': 'Trabajo seleccionado',
    'home.projects.title': 'Proyectos seleccionados',
    'home.projects.count': 'Casos destacados',
    'home.profile.eyebrow': 'Perfil',
    'home.profile.title': 'De la clínica al modelo.',
    'home.profile.text':
      'Vengo de la ingeniería biomédica: trabajé con datos de mantenimiento de equipos médicos en un hospital y modelé riesgo clínico en mi memoria. Me interesa llevar modelos de IA a problemas reales, con evaluación rigurosa y código reproducible.',
    'home.profile.more': 'Más sobre mí ↗',
    'home.areas': 'Áreas de trabajo',
    'home.area.1': 'LLMs',
    'home.area.1.detail': 'Fine-tuning · Evaluación',
    'home.area.2': 'Machine Learning',
    'home.area.2.detail': 'scikit-learn · PyTorch',
    'home.area.3': 'Datos',
    'home.area.3.detail': 'Python · SQL · Power BI',
    'contact.eyebrow': 'Contacto',
    'contact.title': '¿Qué quieres construir?',
    'contact.text': 'Hablemos de proyectos de ML, ideas o una posible colaboración.',
    'project.fig': 'Fig.',
    'home.featured': 'Proyectos destacados',
    'home.all': 'Todos los proyectos →',
    'home.now': 'En qué estoy ahora',
    'home.now.more': 'Más detalles →',
    'projects.title': 'Proyectos',
    'projects.intro':
      'Cada proyecto cuenta el problema, qué hice, los resultados con números y sus limitaciones.',
    'projects.featured': 'Destacados',
    'projects.others': 'Otros proyectos',
    'project.status.terminado': 'Terminado',
    'project.status.en-curso': 'En curso',
    'project.repo': 'Código en GitHub',
    'project.private': 'Repositorio privado',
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
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.now': 'Now',
    'nav.skip': 'Skip to content',
    'theme.toggle': 'Toggle light/dark theme',
    'lang.switch': 'Leer en español',
    'home.hello': "Hi, I'm Lukas.",
    'home.role': 'Biomedical Engineer · AI/ML Engineer',
    'home.intro':
      'I graduated in 2026 from Universidad de Concepción (Chile). During my studies I focused heavily on machine learning and LLMs, which led me to write my thesis on training a small LLM to classify and justify the mortality risk of patients on a surgical waiting list. I keep specializing in machine learning and AI through self-directed study.',
    'home.cta.projects': 'See projects',
    'home.cta.about': 'About me',
    'home.cta.contact': 'Get in touch',
    'home.projects.eyebrow': 'Selected work',
    'home.projects.title': 'Selected projects',
    'home.projects.count': 'Featured cases',
    'home.profile.eyebrow': 'Profile',
    'home.profile.title': 'From the clinic to the model.',
    'home.profile.text':
      'I come from biomedical engineering: I worked with medical equipment maintenance data at a hospital and modeled clinical risk in my thesis. I want to bring AI models to real problems, with rigorous evaluation and reproducible code.',
    'home.profile.more': 'More about me ↗',
    'home.areas': 'Areas of work',
    'home.area.1': 'LLMs',
    'home.area.1.detail': 'Fine-tuning · Evaluation',
    'home.area.2': 'Machine Learning',
    'home.area.2.detail': 'scikit-learn · PyTorch',
    'home.area.3': 'Data',
    'home.area.3.detail': 'Python · SQL · Power BI',
    'contact.eyebrow': 'Contact',
    'contact.title': 'What do you want to build?',
    'contact.text': "Let's talk about ML projects, ideas or a possible collaboration.",
    'project.fig': 'Fig.',
    'home.featured': 'Featured projects',
    'home.all': 'All projects →',
    'home.now': "What I'm doing now",
    'home.now.more': 'More details →',
    'projects.title': 'Projects',
    'projects.intro':
      'Each project covers the problem, what I did, the results with numbers, and its limitations.',
    'projects.featured': 'Featured',
    'projects.others': 'Other projects',
    'project.status.terminado': 'Completed',
    'project.status.en-curso': 'In progress',
    'project.repo': 'Code on GitHub',
    'project.private': 'Private repository',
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
