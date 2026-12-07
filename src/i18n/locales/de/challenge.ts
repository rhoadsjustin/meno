import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/challenge';

export default {
  invitation: 'Einladung zur Challenge',
  invalidHeading: 'Dieser Link hat nicht funktioniert',
  joinedHeading: 'Du bist schon dabei',
  joinedBody: '„{{title}}“ ist auf diesem Gerät. Bleib dran – jedes Aufsagen zählt.',
  joinedBodyMemorized: 'Du hast „{{title}}“ auswendig gelernt.',
  joinedBodyInactive: '„{{title}}“ ist auf diesem Gerät, aber nicht mehr in Arbeit.',
  translationDue: '{{abbrev}} · bis zum {{date}}',
  translationAiming: '{{abbrev}} · angepeilt: {{date}}',
  summary: '{{verses}} · {{days}}',
  aboutDays_one: 'etwa {{count}} Tag',
  aboutDays_other: 'etwa {{count}} Tage',
  swapped:
    'Geteilt in der {{shared}}, die auf diesem Gerät nicht eingerichtet ist – du lernst stattdessen in der {{local}}.',
  joinNote:
    'Wenn du mitmachst, kommt diese Passage auf dein Gerät. Dein Fortschritt bleibt privat; vorerst siehst nur du ihn.',
  join: 'Mitmachen',
  practice: 'Üben',
  joinFailed: 'Das Mitmachen hat nicht geklappt. Versuch es noch einmal.',
  failedHeading: 'Diese Passage konnte nicht geladen werden',
  failedBody: 'Der Link ist in Ordnung. Versuch es gleich noch einmal.',
  update: 'Meno aktualisieren',
  choosePassage: 'Wähle eine Passage',
  errors: {
    malformed: 'Er ist unvollständig oder veraltet. Bitte um einen neuen.',
    newerVersion:
      'Diese Challenge braucht eine neuere Version von Meno. Aktualisiere die App und öffne den Link noch einmal.',
    unknownTranslation:
      'Diese Challenge nutzt eine Übersetzung, die diese Version von Meno nicht kennt.',
    passageNotFound: 'Diese Challenge verweist auf eine Passage, die Meno nicht findet.',
    multipleBooks:
      'Diese Challenge reicht über mehrere Bücher – das unterstützt Meno noch nicht.',
  },
  share: {
    message:
      'Lern mit mir {{passage}} ({{abbrev}}) in Meno auswendig. Mach bei meiner Challenge mit: {{url}}',
    messageDue:
      'Lern mit mir bis zum {{date}} {{passage}} ({{abbrev}}) in Meno auswendig. Mach bei meiner Challenge mit: {{url}}',
    text: 'Lern mit mir {{passage}} ({{abbrev}}) in Meno auswendig.',
    textDue: 'Lern mit mir bis zum {{date}} {{passage}} ({{abbrev}}) in Meno auswendig.',
    named: '„{{title}}“ – {{message}}',
    subject: 'Meno-Challenge: {{title}}',
    failedTitle: 'Diese Challenge konnte nicht geteilt werden',
    failed: 'Versuch es gleich noch einmal.',
  },
} satisfies Catalog<typeof en>;
