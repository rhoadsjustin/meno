import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/challenge';

export default {
  invitation: 'Convite para um desafio',
  invalidHeading: 'Este link não funcionou',
  joinedHeading: 'Você já está participando',
  joinedBody: '“{{title}}” está neste dispositivo. Continue: cada recitação conta.',
  joinedBodyMemorized: 'Você memorizou “{{title}}”.',
  joinedBodyInactive: '“{{title}}” está neste dispositivo, mas não está mais em andamento.',
  translationDue: '{{abbrev}} · concluir até {{date}}',
  translationAiming: '{{abbrev}} · com a meta de {{date}}',
  summary: '{{verses}} · {{days}}',
  aboutDays_one: 'cerca de {{count}} dia',
  aboutDays_other: 'cerca de {{count}} dias',
  swapped:
    'Compartilhado na {{shared}}, que não está configurada neste dispositivo; você vai memorizar na {{local}}.',
  joinNote:
    'Ao participar, esta passagem é adicionada ao seu dispositivo. Seu progresso continua privado; por enquanto, só você o vê.',
  join: 'Participar do desafio',
  practice: 'Praticar',
  joinFailed: 'Não foi possível participar deste desafio. Tente de novo.',
  failedHeading: 'Não foi possível carregar esta passagem',
  failedBody: 'O link está certo. Tente de novo daqui a pouco.',
  update: 'Atualizar o Meno',
  choosePassage: 'Escolha uma passagem',
  errors: {
    malformed: 'Ele está incompleto ou desatualizado. Peça um novo.',
    newerVersion:
      'Este desafio precisa de uma versão mais recente do Meno. Atualize o app e tente o link de novo.',
    unknownTranslation: 'Este desafio usa uma tradução que esta versão do Meno não conhece.',
    passageNotFound: 'Este desafio aponta para uma passagem que o Meno não encontra.',
    multipleBooks: 'Este desafio abrange mais de um livro, o que o Meno ainda não permite.',
  },
  share: {
    message:
      'Memorize {{passage}} ({{abbrev}}) comigo no Meno. Participe do meu desafio: {{url}}',
    messageDue:
      'Memorize {{passage}} ({{abbrev}}) comigo até {{date}} no Meno. Participe do meu desafio: {{url}}',
    text: 'Memorize {{passage}} ({{abbrev}}) comigo no Meno.',
    textDue: 'Memorize {{passage}} ({{abbrev}}) comigo até {{date}} no Meno.',
    named: '“{{title}}” — {{message}}',
    subject: 'Desafio do Meno: {{title}}',
    failedTitle: 'Não foi possível compartilhar este desafio',
    failed: 'Tente de novo daqui a pouco.',
  },
} satisfies Catalog<typeof en>;
