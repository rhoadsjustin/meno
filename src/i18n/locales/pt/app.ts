import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/app';

export default {
  updateAlert: {
    title: 'O Meno tem uma correção pronta',
    body: 'Reinicie agora para recebê-la. Seus versículos e seu progresso ficam exatamente onde estão.',
    later: 'Depois',
    restart: 'Reiniciar',
  },
  tabs: {
    today: 'Hoje',
    library: 'Biblioteca',
    stats: 'Progresso',
    settings: 'Ajustes',
  },
  migrationError: {
    title: 'O Meno não conseguiu abrir seus dados',
    body: 'Seus versículos e seu progresso continuam neste dispositivo. Tente de novo, ou feche o Meno e abra outra vez.',
  },
  recovery: {
    title: 'Algo deu errado.',
    body: 'Seus versículos e seu progresso estão seguros neste dispositivo.',
  },
} satisfies Catalog<typeof en>;
