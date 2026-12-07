// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL pública del sitio. Si más adelante conectas un dominio propio
  // (p. ej. https://tunombre.cl), solo cambia esta línea y agrega public/CNAME.
  site: 'https://wawa1806.github.io',

  // Astro 7 compacta por defecto el espacio entre elementos en línea
  // (`<a>uno</a> <a>dos</a>` quedaría "unodos"). `true` mantiene el comportamiento clásico.
  compressHTML: true,

  i18n: {
    defaultLocale: 'es', // español en la raíz: /proyectos/
    locales: ['es', 'en'], // inglés con prefijo: /en/projects/
    routing: { prefixDefaultLocale: false },
  },
});
