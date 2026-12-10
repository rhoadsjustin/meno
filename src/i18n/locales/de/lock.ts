import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/lock';

export default {
  setup: {
    unavailableTitle: 'Aufsagen zum Entsperren ist auf diesem Gerät nicht verfügbar',
    unavailableBody:
      'Es beruht auf Apples Bildschirmzeit, die dieses Gerät nicht bietet. Alles andere in Meno funktioniert hier wie gewohnt.',
    explainerTitle: 'Aufsagen zum Entsperren',
    explainerBody:
      'Wähle Apps, die dich leicht ablenken. Wenn du eine öffnest, bittet Meno dich zuerst, deinen aktuellen Vers aufzusagen – und macht dann den Weg frei.',
    explainerPrivacy:
      'Als Nächstes fragt iOS nach der Erlaubnis für die Bildschirmzeit. Apple teilt Meno nie mit, welche Apps du wählst, und du kannst die Sperre jederzeit übergehen oder ausschalten.',
    authTitle: 'Erlaubnis für die Bildschirmzeit',
    authDenied:
      'Die Erlaubnis wurde abgelehnt. Versuch es noch einmal, oder erlaube Meno den Zugriff auf die Bildschirmzeit in den iPhone-Einstellungen.',
    openSettings: 'iPhone-Einstellungen öffnen',
    pickTitle: 'Apps zum Sperren wählen',
    pickBody: 'Wähle die Apps oder Kategorien, die zuerst nach einem Vers fragen sollen.',
    pickApps: 'Apps wählen',
    changeApps: 'Apps ändern',
    configureTitle: 'Wann soll Meno fragen?',
    modeFirstPickup: 'Beim ersten Mal am Tag',
    modeFirstPickupDetail: 'Einmal aufsagen hebt die Sperren bis morgen auf.',
    modeEveryPickup: 'Jedes Mal',
    modeEveryPickupDetail_one: 'Die Sperren kehren {{count}} Minute nach jedem Entsperren zurück.',
    modeEveryPickupDetail_other:
      'Die Sperren kehren {{count}} Minuten nach jedem Entsperren zurück.',
    modeSchedule: 'Abends (21–23 Uhr)',
    modeScheduleDetail: 'Die Sperren gelten im Zeitfenster am Abend.',
    relockLabel: 'Sperren kehren zurück nach',
    relockOption: '{{count}} Min.',
    notificationNote:
      'Auf einer Sperre sendet „Aufsagen zum Entsperren“ eine Mitteilung, die dich zu deinem Vers bringt. Dein iPhone fragt deshalb vielleicht, ob es Mitteilungen erlauben soll.',
    turnOn: 'Einschalten',
    turnOnFailed:
      'Aufsagen zum Entsperren konnte nicht eingeschaltet werden. Versuch es noch einmal.',
    doneTitle: 'Alles bereit',
    doneFirstPickup:
      'Deine gesperrten Apps fragen nach deinem Vers, wenn du am Tag zum ersten Mal eine öffnest.',
    doneEveryPickup_one:
      'Deine gesperrten Apps fragen jetzt nach deinem Vers und wieder {{count}} Minute nach jedem Entsperren.',
    doneEveryPickup_other:
      'Deine gesperrten Apps fragen jetzt nach deinem Vers und wieder {{count}} Minuten nach jedem Entsperren.',
    doneSchedule: 'Deine gesperrten Apps fragen zwischen 21 und 23 Uhr nach deinem Vers.',
    doneNotification:
      'Tippe auf der Sperre auf „Aufsagen zum Entsperren“ und dann auf die Mitteilung von Meno.',
    doneNoNotification:
      'Mitteilungen sind für Meno ausgeschaltet, deshalb kann die Sperre dich nicht hierher bringen. Wenn du eine Sperre siehst, öffne Meno zum Aufsagen, oder erlaube Mitteilungen in den iPhone-Einstellungen.',
    doneEscape:
      '„Übergehen“ ist immer nur ein Tippen entfernt, und „Ausschalten und alle Sperren jetzt aufheben“ in den Einstellungen hebt alles auf.',
  },
  unlock: {
    errorNoGoal: 'Im Moment ist keine Passage in Arbeit, die du aufsagen könntest.',
    errorNothingToRecite: 'Noch nichts zum Aufsagen',
    errorClear:
      'Meno konnte die Sperren nicht aufheben. Tippe auf „Übergehen“ oder nutze „Ausschalten und alle Sperren jetzt aufheben“ in den Einstellungen.',
    missedRetry: 'Knapp – ein paar Wörter sind dir entfallen. Noch ein Versuch?',
    missedFinal: 'Knapp – ein paar Wörter sind dir entfallen.',
    keepTrying: 'Weiter versuchen',
    success: 'Das Wort bleibt in dir. Weiter geht’s.',
    override: 'Übergehen',
  },
  /** The Screen Time shield and the notification its button sends. Keep short. */
  shield: {
    subtitleFallback: 'Sag deinen Vers auf, um fortzufahren.',
    primaryButton: 'Aufsagen zum Entsperren',
    secondaryButton: 'Übergehen',
    notificationTitle: 'Aufsagen zum Entsperren',
    notificationBody: 'Tippe hier, um aufzusagen und fortzufahren.',
  },
} satisfies Catalog<typeof en>;
