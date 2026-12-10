import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/android';

/** Android wording; see locales/en/android.ts. */
export default {
  today: {
    focusLabel: 'Aktuelle Passage',
    nowOnWidgets: '{{title}} ist jetzt deine aktuelle Passage.',
  },
  library: {
    nowOnWidgets: '{{title}} ist jetzt deine aktuelle Passage.',
    goal: {
      onWidgets: 'Aktuelle Passage',
      showOnWidgets: 'Als aktuell wählen',
    },
  },
  onboarding: {
    notificationsBlocked: {
      body: 'Dein Telefon erlaubt keine Benachrichtigungen von Meno, deshalb können Erinnerungen nicht ankommen. Um sie durchzulassen, öffne die Einstellungen, tippe auf „Benachrichtigungen“ und schalte „Alle Benachrichtigungen von Meno“ ein.',
      openSettings: 'Einstellungen öffnen',
    },
    lock: {
      title: 'Fang mit einem Vers an',
      body: 'Wähle eine Passage, und Meno führt dich vom Lesen zum Aufsagen aus dem Gedächtnis, ein paar Minuten am Tag. Du weißt nicht, wo du anfangen sollst? Beginne mit dem Vers, den die meisten zuerst lernen.',
    },
  },
  settings: {
    reminders: {
      focusNote:
        '„Bitte nicht stören“, der Schlafenszeitmodus oder der Energiesparmodus können sie trotzdem zurückhalten. Meno sieht keines davon.',
      askNote: 'Dein Telefon fragt, ob Meno Benachrichtigungen senden darf. Tippe auf „Zulassen“.',
      blockedNote: 'Schalte „Alle Benachrichtigungen von Meno“ ein, dann beginnen sie von selbst.',
      openSettings: 'Einstellungen öffnen',
    },
  },
  notifications: {
    status: {
      blockedCanAsk:
        'Kann noch nicht ankommen. Dein Telefon wurde noch nicht gefragt, ob Meno Benachrichtigungen senden darf.',
      blocked:
        'Kann nicht ankommen. Benachrichtigungen für Meno sind in den Einstellungen deines Telefons ausgeschaltet.',
      allBlockedCanAsk:
        'Die tägliche Erinnerung, Blitzquiz und die Serien-Erinnerung sind in Meno eingeschaltet, aber dein Telefon wurde noch nicht gefragt, ob Meno Benachrichtigungen senden darf.',
      allBlocked:
        'Die tägliche Erinnerung, Blitzquiz und die Serien-Erinnerung sind in Meno eingeschaltet, aber Benachrichtigungen für Meno sind in den Einstellungen deines Telefons ausgeschaltet.',
      summaryNeedsSettings: 'Braucht Erlaubnis in den Einstellungen',
    },
    prompt: {
      bodyViaSettings:
        'Sie sind in Meno eingeschaltet, aber Benachrichtigungen für Meno sind auf diesem Telefon ausgeschaltet. Schalte „Alle Benachrichtigungen von Meno“ ein, dann beginnen sie von selbst.',
      bodyBlocked:
        'Sie sind in Meno eingeschaltet, aber dein Telefon wurde noch nicht gefragt, ob es sie erlauben soll.',
      openSettings: 'Einstellungen öffnen',
    },
  },
  help: {
    status: {
      openSettings: 'Braucht Erlaubnis in den Einstellungen',
    },
    actions: {
      openIphoneSettings: 'Einstellungen öffnen',
    },
    steps: {
      tapOpenSettings: 'Tippe unten auf „Einstellungen öffnen“.',
    },
    quizzes: {
      blocked:
        'Erinnerungen sind in Meno eingeschaltet, aber dein Telefon lässt sie nicht durch, deshalb kann noch nichts ankommen.',
      allowNotifications: 'Schalte „Alle Benachrichtigungen von Meno“ ein.',
      readyTip:
        'Die Uhrzeit ändern oder Erinnerungen ausschalten kannst du unter Einstellungen → Erinnerungen. „Bitte nicht stören“, der Schlafenszeitmodus oder der Energiesparmodus können Benachrichtigungen trotzdem zurückhalten; Meno sieht keines davon.',
      offTip:
        'Erinnerungen sind in Meno ausgeschaltet. Wenn dein Telefon fragt, ob Meno Benachrichtigungen senden darf, tippe auf „Zulassen“.',
      askTip: 'Dein Telefon fragt, ob Meno Benachrichtigungen senden darf – tippe auf „Zulassen“.',
    },
    speak: {
      body: 'In Aufsagen-Runden sagst du den Vers laut auf, und Meno prüft ihn. Deine Stimme wird auf diesem Telefon verarbeitet und verlässt es nie. Du kannst stattdessen immer schreiben.',
      turnOn: 'Schalte „Mikrofon“ ein.',
      askTip: 'Dein Telefon fragt nach dem Mikrofon – tippe auf „Zulassen“.',
    },
    faq: {
      multiple: {
        a: 'Ja. Tippe in „Heute“ (oder in der Bibliothek) auf „Passage hinzufügen“. Jede Passage behält ihren eigenen Fortschritt, und „Heute“ zeigt sie alle – ganz oben deine aktuelle Passage.',
      },
      noReminders: {
        a: 'Öffne Einstellungen → Erinnerungen. Bei jeder Art von Erinnerung steht, wann die nächste kommt oder warum noch keine kommt. Die tägliche Erinnerung kommt zu der Zeit, die du eingestellt hast, und entfällt an Tagen, an denen du schon geübt hast. Blitzquiz beginnen, sobald ein Vers auswendig gelernt ist, und kommen nur zwischen 9 und 21 Uhr. Wenn dort alles stimmt, sieh auf deinem Telefon nach: „Bitte nicht stören“ oder der Schlafenszeitmodus hält Benachrichtigungen zurück, bis er endet, und der Energiesparmodus kann sie verzögern. Meno sieht keines davon.',
      },
      voice: {
        a: 'Nein. Wenn du einen Vers aufsagst, wandelt dein Telefon ihn direkt auf dem Gerät in Text um. Die Aufnahme wird nie gespeichert oder irgendwohin gesendet.',
      },
      deleteApp: {
        a: 'Meno braucht kein Konto – deine Verse und dein Fortschritt liegen auf diesem Telefon –, deshalb werden sie mit der App gelöscht.',
      },
    },
  },
  lock: {
    setup: {
      unavailableTitle: 'Aufsagen zum Entsperren gibt es auf Android noch nicht',
      unavailableBody:
        'Es beruht auf Apples Bildschirmzeit, die es auf Android nicht gibt. Alles andere in Meno funktioniert hier wie gewohnt.',
    },
  },
} as const satisfies Catalog<typeof en>;
