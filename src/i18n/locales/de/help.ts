import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/help';

export default {
  title: 'So richtest du Meno ein',
  intro:
    'Meno funktioniert am besten, wenn ein paar Dinge eingeschaltet sind. Jedes dauert etwa eine Minute. Tippe auf einen Eintrag, um zu seinen Schritten zu springen.',
  sections: {
    quizzes: 'Erinnerungen',
    homeWidget: 'Widget für den Home-Bildschirm',
    lockWidget: 'Widget für den Sperrbildschirm',
    speak: 'Vers laut aufsagen',
    lock: 'Aufsagen zum Entsperren',
  },
  status: {
    ready: 'Bereit',
    notYet: 'Noch nicht eingerichtet',
    openSettings: 'Braucht Erlaubnis in den iPhone-Einstellungen',
    unavailable: 'Auf diesem Gerät nicht verfügbar',
    manual: 'Selbst hinzufügen – Schritte unten',
  },
  overviewLabel: '{{title}}: {{status}}',
  overviewHint: 'Zeigt die Schritte',
  stepLabel: 'Schritt {{number}}: {{text}}',
  actions: {
    openIphoneSettings: 'iPhone-Einstellungen öffnen',
    allowNotifications: 'Mitteilungen erlauben',
    turnOnReminders: 'Erinnerungen einschalten',
    allowMicrophone: 'Mikrofon erlauben',
    setUpLock: 'Aufsagen zum Entsperren einrichten',
    changeLock: 'Apps oder Zeitplan ändern',
  },
  steps: {
    tapOpenSettings: 'Tippe unten auf „iPhone-Einstellungen öffnen“.',
    comeBack: 'Komm zurück zu Meno – diese Seite aktualisiert sich von selbst.',
  },
  quizzes: {
    body: 'Eine tägliche Erinnerung ans Üben, zu einer Zeit deiner Wahl, und kurze Blitzquiz zu Versen, die du auswendig gelernt hast (zwischen 9 und 21 Uhr). Nie mehr als zwei Mitteilungen am Tag.',
    blocked:
      'Erinnerungen sind in Meno eingeschaltet, aber dein iPhone lässt sie nicht durch, deshalb kann noch nichts ankommen.',
    tapNotifications: 'Tippe auf „Mitteilungen“.',
    allowNotifications: 'Schalte „Mitteilungen erlauben“ ein.',
    readyTip:
      'Die Uhrzeit ändern oder Erinnerungen ausschalten kannst du unter Einstellungen → Erinnerungen. Ein Fokus oder die geplante Übersicht auf deinem iPhone kann Mitteilungen trotzdem zurückhalten; Meno sieht keines von beiden.',
    offTip:
      'Erinnerungen sind in Meno ausgeschaltet. Wenn dein iPhone fragt, ob Meno Mitteilungen senden darf, tippe auf „Erlauben“.',
    askTip: 'Dein iPhone fragt, ob Meno Mitteilungen senden darf – tippe auf „Erlauben“.',
  },
  homeWidget: {
    body: 'Zeigt deinen aktuellen Vers auf dem Home-Bildschirm. Während du ihn lernst, verschwinden Wörter, und du ergänzt sie aus dem Gedächtnis.',
    imageLabel:
      'Beispiel: das Meno-Widget auf einem Home-Bildschirm mit {{ref}}, einige Wörter sind ausgeblendet',
    steps: {
      goHome:
        'Geh zu deinem Home-Bildschirm. (Streiche vom unteren Rand nach oben, um Meno zu verlassen.)',
      holdEmpty: 'Lege den Finger auf eine leere Stelle, bis die Apps zu wackeln beginnen.',
      tapEdit: 'Tippe oben links auf „Bearbeiten“ und dann auf „Widget hinzufügen“.',
      search: 'Gib „Meno“ in das Suchfeld ein und tippe dann auf Meno.',
      pickSize:
        'Streiche nach links oder rechts, um eine Größe zu wählen, und tippe dann auf „Widget hinzufügen“.',
      tapDone: 'Tippe oben rechts auf „Fertig“.',
    },
    tip: 'Tipp: Du lernst mehr als eine Passage? Tippe in „Heute“ oder in der Bibliothek unter der gewünschten Passage auf „Als Schwerpunkt wählen“. Um zu wählen, wie viel vom Vers zu sehen ist, lege den Finger auf das Widget und tippe auf „Widget bearbeiten“.',
  },
  lockWidget: {
    body: 'Setzt deinen Vers direkt unter die Uhr, sodass du ihn jedes Mal siehst, wenn du dein Telefon in die Hand nimmst.',
    imageLabel: 'Beispiel: das Meno-Widget unter der Uhr auf einem Sperrbildschirm mit {{ref}}',
    steps: {
      wake: 'Drücke die Seitentaste, um dein iPhone zu sperren, und tippe dann auf den Bildschirm, um es zu aktivieren. Bleib auf dem Sperrbildschirm – streiche nicht nach oben.',
      hold: 'Lege den Finger auf den Sperrbildschirm, bis unten „Anpassen“ erscheint.',
      customize: 'Tippe auf „Anpassen“. Falls dein iPhone fragt, wähle „Sperrbildschirm“.',
      widgetArea: 'Tippe auf den Widget-Bereich (dort steht vielleicht „Widgets hinzufügen“).',
      addMeno: 'Scrolle zu Meno, tippe darauf und dann auf das Widget, um es hinzuzufügen.',
      done: 'Schließe die Widget-Liste und tippe dann auf „Fertig“.',
    },
    tip: 'Tipp: Ziehe das Widget beim Anpassen nach oben, damit es direkt unter der Uhr sitzt, oder tippe darauf, um zu ändern, wie viel vom Vers zu sehen ist.',
  },
  speak: {
    body: 'In Aufsagen-Runden sagst du den Vers laut auf, und Meno prüft ihn. Deine Stimme wird auf diesem iPhone verarbeitet und verlässt es nie. Du kannst stattdessen immer schreiben.',
    turnOn: 'Schalte „Mikrofon“ und „Spracherkennung“ ein.',
    readyTip: 'Alles bereit – tippe in einer Aufsagen-Runde auf das Mikrofon.',
    askTip:
      'Dein iPhone fragt nach dem Mikrofon und der Spracherkennung – tippe bei beiden auf „Erlauben“.',
  },
  lock: {
    body: 'Optional. Wähle die Apps, die dich ablenken; bevor sich eine öffnet, bittet Meno dich, deinen Vers aufzusagen. „Übergehen“ ist immer nur ein Tippen entfernt, und du kannst es jederzeit ausschalten.',
    unavailable:
      'Aufsagen zum Entsperren beruht auf Apples Bildschirmzeit, die auf diesem Gerät nicht verfügbar ist.',
    readyTip:
      'Es ist eingeschaltet. Um es ganz auszuschalten, geh zu Einstellungen → Ausschalten und alle Sperren jetzt aufheben.',
    steps: {
      tapSetUp: 'Tippe unten auf „Aufsagen zum Entsperren einrichten“.',
      allowScreenTime:
        'Wenn dein iPhone nach der Bildschirmzeit fragt, erlaube den Zugriff (eventuell brauchst du Face ID oder deinen Code).',
      pickApps: 'Wähle die Apps, die zuerst nach einem Vers fragen sollen.',
      chooseWhen: 'Wähle, wann Meno fragen soll, und schließe die Einrichtung ab.',
    },
  },
  faqHeading: 'Häufige Fragen',
  faq: {
    multiple: {
      q: 'Kann ich mehr als eine Passage gleichzeitig lernen?',
      a: 'Ja. Tippe in „Heute“ (oder in der Bibliothek) auf „Passage hinzufügen“. Jede Passage behält ihren eigenen Fortschritt, und „Heute“ zeigt sie alle – ganz oben die, die auf deinen Widgets steht.',
    },
    widgetVerse: {
      q: 'Wie wähle ich, welchen Vers meine Widgets zeigen?',
      a: 'Tippe in „Heute“ oder in der Bibliothek unter der gewünschten Passage auf „Als Schwerpunkt wählen“. Alle Meno-Widgets wechseln gleich darauf zu ihr, und auch Aufsagen zum Entsperren fragt dann nach diesem Vers.',
    },
    oldVerse: {
      q: 'Mein Widget zeigt einen alten Vers.',
      a: 'Widgets aktualisieren sich, wenn du Meno verlässt. Öffne Meno und geh dann zurück zum Home-Bildschirm. Dein iPhone braucht manchmal ein paar Minuten, um es zu aktualisieren.',
    },
    referenceOnly: {
      q: 'Mein Widget zeigt nur die Stellenangabe, nicht den Text.',
      a: 'Das ist Absicht, sobald du einen Vers gut kannst – versuch, ihn auswendig aufzusagen! Um mehr anzuzeigen, lege den Finger auf das Widget, tippe auf „Widget bearbeiten“ und ändere „Vers anzeigen als“.',
    },
    noReminders: {
      q: 'Ich bekomme keine Erinnerungen.',
      a: 'Öffne Einstellungen → Erinnerungen. Bei jeder Art von Erinnerung steht, wann die nächste kommt oder warum noch keine kommt. Die tägliche Erinnerung kommt zu der Zeit, die du eingestellt hast, und entfällt an Tagen, an denen du schon geübt hast. Blitzquiz beginnen, sobald ein Vers auswendig gelernt ist, und kommen nur zwischen 9 und 21 Uhr. Wenn dort alles stimmt, sieh auf deinem iPhone nach: Ein Fokus wie „Schlafen“ oder „Nicht stören“ hält Mitteilungen zurück, bis er endet, und die geplante Übersicht sammelt sie für feste Tageszeiten. Meno sieht keines von beiden.',
    },
    shielded: {
      q: 'Eine App ist gesperrt, und ich brauche sie sofort.',
      a: 'Tippe auf der Sperre auf „Übergehen“ – das funktioniert immer. Um Aufsagen zum Entsperren ganz auszuschalten, öffne die Einstellungen in Meno und tippe auf „Ausschalten und alle Sperren jetzt aufheben“.',
    },
    voice: {
      q: 'Nimmt Meno meine Stimme auf?',
      a: 'Nein. Wenn du einen Vers aufsagst, wandelt dein iPhone ihn direkt auf dem Gerät in Text um. Die Aufnahme wird nie gespeichert oder irgendwohin gesendet.',
    },
    deleteApp: {
      q: 'Was passiert, wenn ich Meno lösche?',
      a: 'Dein iPhone entfernt alle Sperren, die Meno gesetzt hat. Meno braucht keinen Account – deine Verse und dein Fortschritt liegen auf diesem iPhone –, deshalb werden sie mit der App gelöscht.',
    },
  },
} satisfies Catalog<typeof en>;
