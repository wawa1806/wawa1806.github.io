// @ts-check
import { defineConfig } from 'astro/config';
import { experienceDetailsEnabled } from './src/lib/features.mjs';

// https://astro.build/config
export default defineConfig({
  // URL pública del sitio. Si más adelante conectas un dominio propio
  // (p. ej. https://tunombre.cl), solo cambia esta línea y agrega public/CNAME.
  site: 'https://wawa1806.github.io',

  // Astro 7 compacta por defecto el espacio entre elementos en línea
  // (`<a>uno</a> <a>dos</a>` quedaría "unodos"). `true` mantiene el comportamiento clásico.
  compressHTML: true,

  // Mantener los enlaces compartidos antes de separar Experiencia de Proyectos.
  redirects: experienceDetailsEnabled ? {
    '/proyectos/memoria-llm': '/experiencia/memoria-llm/',
    '/proyectos/practica-hospital': '/experiencia/practica-hospital/',
    '/en/projects/memoria-llm': '/en/experience/memoria-llm/',
    '/en/projects/practica-hospital': '/en/experience/practica-hospital/',
  } : {},

  i18n: {
    defaultLocale: 'es', // español en la raíz: /proyectos/
    locales: ['es', 'en'], // inglés con prefijo: /en/projects/
    routing: { prefixDefaultLocale: false },
  },
});
