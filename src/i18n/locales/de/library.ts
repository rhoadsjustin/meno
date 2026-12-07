import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/library';

export default {
  inProgress: 'In Arbeit',
  memorized: 'Auswendig gelernt',
  nowOnWidgets: '{{title}} ist jetzt dein Schwerpunkt. Auch deine Widgets zeigen ihn.',
  widgetsFailed: '{{title}} konnte nicht als Schwerpunkt gewählt werden',
  loadFailed: {
    title: 'Deine Bibliothek konnte nicht geladen werden',
    body: 'Deine Passagen sind weiterhin auf diesem Gerät.',
  },

  goal: {
    summary_one: '{{translation}} · {{done}} von {{count}} Abschnitt auswendig',
    summary_other: '{{translation}} · {{done}} von {{count}} Abschnitten auswendig',
    heatmap:
      'Fortschritt der Abschnitte von {{title}}: {{memorized}} auswendig gelernt, {{learning}} in Arbeit, {{locked}} nicht begonnen',
    share: 'Challenge teilen',
    onWidgets: 'Dein Schwerpunkt',
    showOnWidgets: 'Als Schwerpunkt wählen',
    moreSpoken: 'Weitere Aktionen für {{title}}',
  },

  emptyInProgressTitle: 'Noch keine Passagen',
  emptyInProgressBody: 'Füge eine Passage hinzu – sie bleibt hier, solange du sie lernst.',
  addPassage: 'Passage hinzufügen',
  findVerse: 'Vers finden',

  emptyMemorizedTitle: 'Noch nichts auswendig gelernt',
  emptyMemorizedBody:
    'Abschnitte, die du auswendig gelernt hast, erscheinen hier – jeweils mit dem Hinweis, wie frisch sie sind.',
  memorizedDetail: '{{translation}} · {{health}}',
  health: {
    fresh: 'frisch',
    fading: 'verblasst',
    atRisk: 'gefährdet',
  },

  remove: {
    tryAgain: 'Versuch es gleich noch einmal.',
    delete: {
      spoken: '{{title}} löschen',
      title: '{{title}} löschen?',
      message:
        'Dein Übungsverlauf für diese Passage wird gelöscht. Deine Serie und deine Abzeichen bleiben.',
      confirm: 'Passage löschen',
      done: '{{title}} gelöscht.',
      failed: '{{title}} konnte nicht gelöscht werden',
    },
    stop: {
      spoken: '{{title}} beenden',
      title: '{{title}} beenden?',
      message:
        'Auswendig gelernte Verse bleiben in deiner Ablage „Auswendig gelernt“ und in deinen Wiederholungen. Was du vom Rest dieser Passage geübt hast, wird gelöscht.',
      confirm: 'Passage beenden',
      done: '{{title}} beendet. Die auswendig gelernten Verse sind in deiner Ablage „Auswendig gelernt“.',
      failed: '{{title}} konnte nicht beendet werden',
    },
  },
} satisfies Catalog<typeof en>;
