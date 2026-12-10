import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/onboarding';

export default {
  // The native bar: the way out on every step, and the page dots' spoken label.
  skip: 'Überspringen',
  progress: 'Schritt {{current}} von {{total}}',
  welcome: {
    title: 'Lass das Wort in dir bleiben.',
    body: 'Meno hilft dir, Gottes Wort im Herzen zu bewahren: Wähle eine Passage, geh Schritt für Schritt vom Lesen zum Aufsagen und halte sie frisch – ein paar Minuten am Tag.',
    dissolve:
      'Während ein Vers sich im Gedächtnis festigt, löst sich sein Text auf dem Bildschirm auf.',
  },
  notifications: {
    title: 'Erinnerungen einschalten?',
    body: 'Eine tägliche Erinnerung ans Üben, dazu Blitzquiz zu Versen, die du auswendig gelernt hast. Nie mehr als zwei am Tag, jeweils etwa 30 Sekunden.',
    optIn: 'Erinnerungen einschalten',
    later: 'Jetzt nicht',
  },
  notificationsBlocked: {
    title: 'Erinnerungen erreichen dich noch nicht',
    body: 'Dein iPhone erlaubt keine Mitteilungen von Meno, deshalb können Erinnerungen nicht ankommen. Um sie durchzulassen, öffne die iPhone-Einstellungen, tippe auf „Mitteilungen“ und schalte „Mitteilungen erlauben“ ein.',
    hint: '„Jetzt nicht“ ist auch in Ordnung. Unter Einstellungen → Erinnerungen in Meno siehst du immer, ob sie ankommen.',
    openSettings: 'iPhone-Einstellungen öffnen',
  },
  widget: {
    title: 'Behalte ihn vor Augen',
    previewLabel:
      'Vorschau: Menos Widget für den Home-Bildschirm mit {{ref}}, die Hälfte der Wörter ist ausgeblendet, und das Widget für den Sperrbildschirm unter der Uhr',
    body: 'Menos Widgets halten deinen aktuellen Vers auf dem Home-Bildschirm und dem Sperrbildschirm, und er löst sich auf, während du ihn lernst.',
    howTo:
      'Home-Bildschirm: lange drücken → Bearbeiten → Widget hinzufügen → Meno.\nSperrbildschirm: lange auf die Uhr drücken → Anpassen → Meno hinzufügen.',
  },
  lock: {
    title: 'Öffne deine Apps auswendig',
    previewLabel:
      'Vorschau: eine gesperrte App bittet dich, deinen Vers aufzusagen, bevor sie sich öffnet – mit einer Taste „Übergehen“, die immer funktioniert',
    body: 'Optional: Sperre die Apps, die dich ablenken, und sag deinen aktuellen Vers auswendig auf, um eine zu öffnen. „Übergehen“ ist immer da – du bist nie aus deinem eigenen Telefon ausgesperrt.',
    unavailableHint: 'Aufsagen zum Entsperren ist auf diesem Gerät nicht verfügbar.',
    chooseOwn: 'Eigene Passage wählen',
    setUpLock: 'Aufsagen zum Entsperren einrichten',
    exploreFirst: 'Erst umsehen',
  },
  shieldMock: {
    app: 'Diese App ist gesperrt',
    verse: '{{ref}} – auswendig',
    recite: 'Aufsagen zum Entsperren',
    override: 'Übergehen',
  },
} satisfies Catalog<typeof en>;
