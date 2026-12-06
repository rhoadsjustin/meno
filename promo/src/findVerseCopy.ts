// Words for the 1.10 "Find a verse" campaign (docs/12), in the two languages
// the app ships in. The feature names match the app's own strings
// (src/i18n/locales/{en,es}/goals.ts, `discover`), so a post and the screen it
// points to say the same thing.
//
// No Scripture text here: the topic cards carry a reference only, so no
// translation notice is needed in either language. The Spanish is a draft
// for a native read before it is posted (docs/12 §7).
export type Locale = 'en' | 'es';

export const TOPIC_IDS = [
  'anxiety',
  'hope',
  'peace',
  'love',
  'faith',
  'forgiveness',
  'strength',
  'wisdom',
  'gratitude',
  'courage',
  'patience',
  'joy',
] as const;
export type TopicId = (typeof TOPIC_IDS)[number];

type Topic = { name: string; reference: string };

type Copy = {
  cut: {
    eyebrow: string;
    title: string;
    question: string;
    features: { id: string; title: string; sub: string; shot: string }[];
    version: string;
    closing: string;
    update: string;
    free: string;
  };
  card: { eyebrow: string; lines: string[] };
  verseFor: { eyebrow: string; invite: string; endTitle: string; endSub: string };
  topics: Record<TopicId, Topic>;
};

export const COPY: Record<Locale, Copy> = {
  en: {
    cut: {
      eyebrow: 'New in Meno',
      title: 'Find a verse',
      question: 'Not sure what to memorize next?',
      features: [
        { id: 'suggest', title: 'A verse for you', sub: 'Let Meno suggest one.', shot: 'discover' },
        {
          id: 'topics',
          title: 'Browse by topic',
          sub: 'Peace, hope, anxiety, forgiveness.',
          shot: 'topic',
        },
        {
          id: 'memorize',
          title: 'Memorize this',
          sub: 'One tap starts the passage.',
          shot: 'memorize',
        },
      ],
      version: 'Meno 1.10',
      closing: 'Find your\nnext verse.',
      update: 'Update on the App Store.',
      free: 'Free on iPhone',
    },
    card: {
      eyebrow: 'New in Meno 1.10',
      lines: ['Find a verse.', 'Browse by topic.', 'Memorize it.'],
    },
    verseFor: {
      eyebrow: 'A verse for',
      invite: 'Find yours in Meno',
      endTitle: 'Find a verse\nfor today.',
      endSub: 'Browse by topic, or search by word or reference.',
    },
    topics: {
      anxiety: { name: 'Anxiety', reference: 'Philippians 4:6–7' },
      hope: { name: 'Hope', reference: 'Romans 15:13' },
      peace: { name: 'Peace', reference: 'John 14:27' },
      love: { name: 'Love', reference: '1 Corinthians 13:4–7' },
      faith: { name: 'Faith', reference: 'Hebrews 11:1' },
      forgiveness: { name: 'Forgiveness', reference: 'Ephesians 4:32' },
      strength: { name: 'Strength', reference: 'Isaiah 40:31' },
      wisdom: { name: 'Wisdom', reference: 'James 1:5' },
      gratitude: { name: 'Gratitude', reference: '1 Thessalonians 5:16–18' },
      courage: { name: 'Courage', reference: 'Joshua 1:9' },
      patience: { name: 'Patience', reference: 'Galatians 6:9' },
      joy: { name: 'Joy', reference: 'Psalm 16:11' },
    },
  },
  es: {
    cut: {
      eyebrow: 'Nuevo en Meno',
      title: 'Buscar un versículo',
      question: '¿No sabes qué memorizar ahora?',
      features: [
        {
          id: 'suggest',
          title: 'Un versículo para ti',
          sub: 'Deja que Meno te sugiera uno.',
          shot: 'discover',
        },
        {
          id: 'topics',
          title: 'Explora por tema',
          sub: 'Paz, esperanza, ansiedad, perdón.',
          shot: 'topic',
        },
        {
          id: 'memorize',
          title: 'Memorizar este',
          sub: 'Con un toque empiezas el pasaje.',
          shot: 'memorize',
        },
      ],
      version: 'Meno 1.10',
      closing: 'Encuentra tu\npróximo versículo.',
      update: 'Actualiza en el App Store.',
      free: 'Gratis en iPhone',
    },
    card: {
      eyebrow: 'Nuevo en Meno 1.10',
      lines: ['Busca un versículo.', 'Explora por tema.', 'Memorízalo.'],
    },
    verseFor: {
      eyebrow: 'Un versículo sobre',
      invite: 'Encuentra el tuyo en Meno',
      endTitle: 'Busca un versículo\npara hoy.',
      endSub: 'Explora por tema, o busca por palabra o referencia.',
    },
    // With the article, as it follows "Un versículo sobre".
    topics: {
      anxiety: { name: 'la ansiedad', reference: 'Filipenses 4:6–7' },
      hope: { name: 'la esperanza', reference: 'Romanos 15:13' },
      peace: { name: 'la paz', reference: 'Juan 14:27' },
      love: { name: 'el amor', reference: '1 Corintios 13:4–7' },
      faith: { name: 'la fe', reference: 'Hebreos 11:1' },
      forgiveness: { name: 'el perdón', reference: 'Efesios 4:32' },
      strength: { name: 'la fortaleza', reference: 'Isaías 40:31' },
      wisdom: { name: 'la sabiduría', reference: 'Santiago 1:5' },
      gratitude: { name: 'la gratitud', reference: '1 Tesalonicenses 5:16–18' },
      courage: { name: 'la valentía', reference: 'Josué 1:9' },
      patience: { name: 'la paciencia', reference: 'Gálatas 6:9' },
      joy: { name: 'el gozo', reference: 'Salmo 16:11' },
    },
  },
};
