import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/whatsNew';

export default {
  title: 'Novidades',
  pages: 'Página',
  position: '{{index}} de {{total}}',
  nextPage: 'Próxima página',
  previousPage: 'Página anterior',
  pageArrived: '{{title}}. {{position}}',
  items: {
    findVerse110: {
      title: 'Buscar um versículo',
      body: 'Não sabe o que memorizar agora? Deixe o Meno sugerir um versículo, explore por tema ou busque por palavra ou referência.',
    },
    reader19: {
      title: 'Uma leitura melhor',
      body: 'Escolha o tamanho do texto e mantenha qualquer versículo pressionado para começar a memorizar dali. O Meno lembra onde você parou em cada livro.',
    },
    stats19: {
      title: 'Um progresso que mostra o hábito',
      body: 'Uma grade de prática semana a semana, totais desde o início e medalhas que dizem como conquistá-las.',
    },
  },
  art: {
    findVerse:
      'Buscar um versículo, com um versículo sugerido e uma fileira de temas para explorar',
    reader: 'A leitura mostrando João 15, com números de versículo pequenos e botões de capítulo',
    stats:
      'A aba Progresso, com uma sequência de dias, a precisão em 30 dias e uma grade de dias de prática',
  },
  actions: {
    tryIt: 'Experimentar',
    openReader: 'Abrir a leitura',
    seeStats: 'Ver seu progresso',
  },
} satisfies Catalog<typeof en>;
