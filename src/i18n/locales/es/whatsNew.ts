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
    reader19: {
      title: 'Un mejor lector',
      body: 'Elige el tamaño del texto y mantén pulsado cualquier versículo para empezar a memorizar ahí. Meno recuerda dónde te quedaste en cada libro.',
    },
    stats19: {
      title: 'Un progreso que muestra el hábito',
      body: 'Una cuadrícula de práctica semana a semana, totales de siempre e insignias que dicen cómo ganarlas.',
    },
  },
  art: {
    reader: 'El lector mostrando Juan 15, con números de versículo pequeños y botones de capítulo',
    stats:
      'La pestaña Progreso con una racha de días, la precisión de 30 días y una cuadrícula de días de práctica',
  },
  actions: {
    tryIt: 'Probar',
    openReader: 'Abrir el lector',
    seeStats: 'Ver tu progreso',
  },
} satisfies Catalog<typeof en>;
