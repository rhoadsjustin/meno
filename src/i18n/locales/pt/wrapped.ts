import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/wrapped';

/** Persona names and lines follow the set approved on 2026-10-31 (docs/10 D5). */
export default {
  title: 'Meu ano na Palavra',
  cover: 'Seu {{year}} na Palavra',
  coverHint: 'Toque para começar',
  span: {
    year: 'Em {{year}}',
    firstSeason: 'Desde que você começou, em {{month}}',
  },
  cards: {
    words: {
      heading: 'Palavras guardadas no seu coração',
      words_one: 'palavra',
      words_other: 'palavras',
      verses_one: 'versículo',
      verses_other: 'versículos',
      across_one: 'em {{value}} versículo',
      across_other: 'em {{value}} versículos',
      // Almeida Revista e Corrigida (public domain).
      echo: '“Escondi a tua palavra no meu coração.”',
      echoRef: 'Salmos 119:11',
    },
    passage: {
      heading: 'Sua passagem do ano',
      minutes_one: '{{value}} minuto com ela',
      minutes_other: '{{value}} minutos com ela',
    },
    days: {
      heading: 'Dias com a Palavra',
      days_one: 'dia',
      days_other: 'dias',
      longest_one: 'Maior sequência: {{value}} dia',
      longest_other: 'Maior sequência: {{value}} dias',
      grace_one: 'A graça cobriu {{value}} dia perdido',
      grace_other: 'A graça cobriu {{value}} dias perdidos',
    },
    minutes: {
      heading: 'Tempo com as Escrituras',
      minutes_one: 'minuto',
      minutes_other: 'minutos',
    },
    spoken: {
      heading: 'Recitado de memória',
      times_one: 'vez em voz alta',
      times_other: 'vezes em voz alta',
    },
    unlocks: {
      heading: 'As Escrituras abriram seu telefone',
      times_one: 'vez',
      times_other: 'vezes',
    },
    persona: {
      heading: 'Seu ritmo',
      also: 'Também: {{names}}',
    },
    badges: {
      heading: 'Medalhas conquistadas',
      count_one: 'medalha',
      count_other: 'medalhas',
    },
    summary: {
      heading: 'Meu {{year}} na Palavra',
      invite: 'Comece {{next}} comigo',
    },
  },
  persona: {
    morningWatch: {
      name: 'A vigília da manhã',
      line: 'Você se encontrou com a Palavra antes de o dia começar.',
    },
    nightMeditator: {
      name: 'Meditação noturna',
      line: 'Você guardou a Palavra nas horas de silêncio.',
    },
    middayPause: {
      name: 'A pausa do meio-dia',
      line: 'Você abriu espaço para a Palavra no meio do dia.',
    },
    voiceInTheRoom: {
      name: 'Uma voz que proclama',
      line: 'Você disse a Palavra em voz alta, uma e outra vez.',
    },
    faithfulKeeper: {
      name: 'Fiel no pouco',
      line: 'Dia após dia, você voltou.',
    },
    steadyWalker: {
      name: 'Passo firme',
      line: 'Sempre que pôde, você voltou à Palavra.',
    },
  },
  screen: {
    close: 'Fechar',
    share: 'Compartilhar',
    shareLabel: 'Compartilhar este cartão como imagem',
    shareHeading: 'Compartilhe este cartão',
    storyFormat: 'Para Stories',
    postFormat: 'Para uma publicação',
    position: 'Cartão {{index}} de {{total}}',
    next: 'Próximo cartão',
    previous: 'Cartão anterior',
    shareFailed: 'Não foi possível transformar este cartão em imagem. Tente de novo.',
    notYetTitle: 'Ainda não',
    practiceToday: 'Praticar hoje',
    loadFailedTitle: 'Não foi possível carregar seu ano na Palavra',
    shareFailedTitle: 'Não foi possível compartilhar este cartão',
    sharing: 'Preparando a imagem…',
  },
  notYet: 'Seu ano na Palavra abre quando você tiver praticado em 3 dias.',
  todayCard: 'Seu {{year}} na Palavra está pronto',
  todayCardHint: 'Um olhar para as Escrituras que você levou consigo',
  todayCardDismiss: 'Ocultar este cartão',
  todayCardDismissed: 'Oculto. Seu ano na Palavra continua na aba Progresso.',
  notYetDismissed: 'Oculto',
  statsRow: '{{year}} na Palavra',
  pastYears: 'Ano na Palavra',
  notification: {
    title: 'Seu {{year}} na Palavra',
    body: 'Um olhar para as Escrituras que você levou consigo este ano.',
  },
  share: {
    footer: 'meno-scripture.org',
    dialogTitle: 'Compartilhe seu ano na Palavra',
    text: 'Meu {{year}} na Palavra, com o Meno: {{link}}',
  },
} satisfies Catalog<typeof en>;
