import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/settings';

export default {
  guide: {
    title: 'So richtest du Meno ein',
    hintWide: 'Zeigt die Anleitung neben dieser Liste',
    hint: 'Öffnet eine Schritt-für-Schritt-Anleitung',
  },
  reminders: {
    title: 'Erinnerungen',
    body: 'Eine tägliche Erinnerung ans Üben, dazu Blitzquiz zu Versen, die du auswendig gelernt hast. Nie mehr als zwei am Tag.',
    hintWide: 'Zeigt neben dieser Liste, wie Erinnerungen funktionieren',
    remindAt: 'Erinnere mich um',
    timeLabel: 'Uhrzeit der täglichen Erinnerung',
    focusNote:
      'Ein Fokus oder die geplante Übersicht auf deinem iPhone kann sie trotzdem zurückhalten. Meno sieht keines von beiden.',
    askNote: 'Dein iPhone fragt, ob Meno Mitteilungen senden darf. Tippe auf „Erlauben“.',
    allow: 'Mitteilungen erlauben',
    blockedNote: 'Schalte „Mitteilungen erlauben“ für Meno ein, dann beginnen sie von selbst.',
    openSettings: 'iPhone-Einstellungen öffnen',
  },
  lock: {
    title: 'Aufsagen zum Entsperren',
    hintWide: 'Zeigt die Schritte zur Einrichtung neben dieser Liste',
    on: 'Ein',
    off: 'Aus',
    usage: '{{recitations}}, {{overrides}}.',
    offBody: 'Lass nach einem Vers fragen, bevor sich Apps öffnen, die dich ablenken.',
    unavailable: 'Auf diesem Gerät nicht verfügbar.',
    killSwitch: 'Ausschalten und alle Sperren jetzt aufheben',
    killSwitchDone: 'Aufsagen zum Entsperren ist aus. Alle Sperren sind aufgehoben.',
  },
  update: {
    title: 'Update bereit',
    body: 'Es wird installiert, wenn Meno das nächste Mal geöffnet wird. Deine Verse und dein Fortschritt bleiben, wo sie sind.',
    restart: 'Meno jetzt neu starten',
    hint: 'Startet Meno mit der neuen Version neu',
  },
  about: {
    title: 'Info',
    version: 'Version',
    whatsNew: 'Neuigkeiten',
    whatsNewHint: 'Zeigt, was die letzten Updates gebracht haben',
    updatedVersion: '{{version}}, aktualisiert am {{date}}',
    privacy: 'Datenschutzerklärung',
    support: 'Support',
    linkHint: 'Öffnet sich in deinem Browser',
    credits:
      'Bibeltext: {{translations}} – gemeinfrei. Aufnahmen deines Aufsagens verlassen dieses Gerät nie.',
  },
  catalogCredit:
    'Andere Übersetzungen werden mit Lizenz ihrer Verlage gezeigt, jede mit ihrem eigenen Copyright-Hinweis, und nicht auf diesem Gerät gespeichert.',
} satisfies Catalog<typeof en>;
