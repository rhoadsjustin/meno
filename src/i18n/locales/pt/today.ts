import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/today';

export default {
  streak_one: 'Sequência de {{count}} dia',
  streak_other: 'Sequência de {{count}} dias',
  streakSecured_one: 'Sequência de {{count}} dia, garantida hoje',
  streakSecured_other: 'Sequência de {{count}} dias, garantida hoje',
  focusLabel: 'Seu foco',
  nowOnWidgets: '{{title}} agora é o seu foco. Seus widgets também mostram.',
  widgetsFailed: 'Não foi possível tornar {{title}} o seu foco',
  loadFailed: {
    title: 'Não foi possível carregar Hoje',
    body: 'Suas passagens e seu progresso continuam neste dispositivo.',
  },

  empty: {
    titleFirst: 'Comece com um versículo',
    titleAgain: 'Quer começar outra passagem?',
    bodyFirst:
      'Escolha um que você talvez já saiba pela metade e experimente agora: leva só alguns minutos.',
    bodyAgain:
      'Não há nada em andamento. Comece um versículo agora ou escolha a sua própria passagem.',
    startFailed:
      'Não foi possível começar esse versículo. Tente de novo ou escolha a sua própria passagem.',
    startersFailed: 'Não foi possível carregar os versículos para começar.',
    chooseOwn: 'Escolher minha própria passagem',
    findVerse: 'Buscar um versículo por tema',
  },

  hero: {
    chunkPlace: 'Trecho {{index}} de {{total}}',
    placeAndDetail: '{{place}} · {{detail}}',
    spokenWithPlace: '{{spoken}} {{place}}.',
    passageFirstLetters: 'Passagem atual, {{ref}}, mostrada com as primeiras letras',
    passageFull: 'Passagem atual, {{ref}}. {{text}}',
    attribution: '{{ref}} · {{translation}}',
    sealSpoken:
      'Opcional. Ainda se lembra de {{ref}}? Uma recitação sem erros deixa o trecho memorizado.',
    sealOffer: 'Ainda se lembra de {{ref}}? Uma recitação sela o trecho; hoje é opcional.',
    recite: 'Recitar {{ref}}',
    memorizedTitle: '{{title}}: memorizado',
    memorizedBody: 'Cada trecho está guardado no seu coração. Quer começar outra passagem?',
    chooseAnother: 'Escolher outra passagem',
  },

  stitch: {
    title: 'Una tudo',
    body: 'Recite tudo o que você aprendeu até agora como uma só passagem.',
  },

  due: {
    title: 'Para revisar',
    body_one: '{{count}} versículo pronto para ser mantido fresco.',
    body_other: '{{count}} versículos prontos para serem mantidos frescos.',
  },

  others: {
    header: 'Também em prática',
    stitch: 'Unir',
    stitchSpoken: 'Unir {{title}}',
    stepSpoken: '{{title}}. {{spoken}}',
    sealSpoken: 'Opcional. Sele {{ref}} com uma recitação sem erros.',
    seal: 'Selar {{ref}}',
  },

  continueReading: 'Continuar lendo {{range}}',
  addPassage: 'Adicionar passagem',

  ladder: {
    title: 'Como está',
  },
} satisfies Catalog<typeof en>;
