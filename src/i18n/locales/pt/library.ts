import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/library';

export default {
  inProgress: 'Em andamento',
  memorized: 'Memorizados',
  nowOnWidgets: '{{title}} agora é o seu foco. Seus widgets também mostram.',
  widgetsFailed: 'Não foi possível tornar {{title}} o seu foco',
  loadFailed: {
    title: 'Não foi possível carregar sua biblioteca',
    body: 'Suas passagens continuam neste dispositivo.',
  },

  goal: {
    summary_one: '{{translation}} · {{done}} de {{count}} trecho memorizado',
    summary_other: '{{translation}} · {{done}} de {{count}} trechos memorizados',
    heatmap:
      'Progresso dos trechos de {{title}}: {{memorized}} memorizados, {{learning}} em andamento, {{locked}} não iniciados',
    share: 'Compartilhar desafio',
    onWidgets: 'Seu foco',
    showOnWidgets: 'Tornar meu foco',
    moreSpoken: 'Mais ações para {{title}}',
  },

  emptyInProgressTitle: 'Ainda não há passagens',
  emptyInProgressBody: 'Adicione uma passagem e ela fica aqui enquanto você a aprende.',
  addPassage: 'Adicionar passagem',
  findVerse: 'Buscar um versículo',

  emptyMemorizedTitle: 'Nada memorizado ainda',
  emptyMemorizedBody:
    'Os trechos que você memorizou aparecem aqui, com o quanto cada um está fresco.',
  memorizedDetail: '{{translation}} · {{health}}',
  health: {
    fresh: 'fresco',
    fading: 'desvanecendo',
    atRisk: 'em risco',
  },

  remove: {
    tryAgain: 'Tente de novo daqui a pouco.',
    delete: {
      spoken: 'Apagar {{title}}',
      title: 'Apagar {{title}}?',
      message:
        'Seu histórico de prática desta passagem será apagado. Sua sequência e suas medalhas ficam.',
      confirm: 'Apagar passagem',
      done: 'Você apagou {{title}}.',
      failed: 'Não foi possível apagar {{title}}',
    },
    stop: {
      spoken: 'Parar {{title}}',
      title: 'Parar {{title}}?',
      message:
        'Os versículos memorizados ficam na sua estante Memorizados e nas suas revisões. Sua prática no restante desta passagem será apagada.',
      confirm: 'Parar passagem',
      done: 'Você parou {{title}}. Os versículos memorizados estão na sua estante Memorizados.',
      failed: 'Não foi possível parar {{title}}',
    },
  },
} satisfies Catalog<typeof en>;
