import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/whatsNew';

export default {
  title: 'Novedades',
  pages: 'Página',
  position: '{{index}} de {{total}}',
  nextPage: 'Página siguiente',
  previousPage: 'Página anterior',
  pageArrived: '{{title}}. {{position}}',
  items: {
    readTab111: {
      title: 'Un lugar para leer',
      body: 'La nueva pestaña Leer abre la Biblia donde la dejaste. Toca un versículo para memorizarlo o guardarlo para después, o encuentra cualquier pasaje con una sola búsqueda.',
    },
    findVerse110: {
      title: 'Buscar un versículo',
      body: '¿No sabes qué memorizar ahora? Deja que Meno te sugiera un versículo, explora por tema o busca por palabra o referencia.',
    },
    reader19: {
      title: 'Un mejor lector',
      body: 'Elige el tamaño del texto y toca cualquier versículo para empezar a memorizar ahí. Meno recuerda dónde te quedaste en cada libro.',
    },
    stats19: {
      title: 'Un progreso que muestra el hábito',
      body: 'Una cuadrícula de práctica semana a semana, totales de siempre e insignias que dicen cómo ganarlas.',
    },
  },
  art: {
    readTab: 'La pestaña Leer con el Salmo 23 y dos versículos seleccionados',
    findVerse: 'Buscar un versículo con un versículo sugerido y una fila de temas para explorar',
    reader: 'El lector mostrando Juan 15, con números de versículo pequeños y botones de capítulo',
    stats:
      'La pestaña Progreso con una racha de días, la precisión de 30 días y una cuadrícula de días de práctica',
  },
  actions: {
    startReading: 'Empezar a leer',
    tryIt: 'Probar',
    openReader: 'Abrir el lector',
    seeStats: 'Ver tu progreso',
  },
} satisfies Catalog<typeof en>;
