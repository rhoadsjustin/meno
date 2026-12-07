import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/notifications';

export default {
  plan: {
    practiceTitle: 'Zeit zum Üben',
    practiceBody: 'Dein Vers wartet. Ein paar Minuten genügen.',
    streakTitle_one: '{{count}} Tag in Serie',
    streakTitle_other: '{{count}} Tage in Serie',
    streakBodyDue_one: 'Eine kurze Wiederholung setzt sie fort – {{count}} Vers ist bereit.',
    streakBodyDue_other: 'Eine kurze Wiederholung setzt sie fort – {{count}} Verse sind bereit.',
    streakBody: 'Eine Minute Üben setzt sie fort.',
    popQuizTitle: 'Blitzquiz',
    popQuizBody: 'Kannst du einen Vers noch, den du auswendig gelernt hast? 30 Sekunden.',
    popQuizTitleNamed: 'Blitzquiz – {{passage}}',
    popQuizBodyNamed: 'Kannst du es noch auswendig? 30 Sekunden.',
  },
  channel: {
    seasonal: 'Hinweise zur Jahreszeit',
  },
  status: {
    titlePractice: 'Tägliche Erinnerung',
    titlePopQuiz: 'Blitzquiz',
    titleStreak: 'Serien-Erinnerung',
    dayToday: 'heute',
    dayTomorrow: 'morgen',
    dayOn: 'am {{weekday}}',
    waitingNothingMemorized: 'Beginnt, sobald du einen Vers auswendig gelernt hast.',
    waitingNoStreak: 'Noch keine Serie. Übe heute, um eine zu beginnen.',
    waitingNothingToPracticeStreak:
      'Nichts ist in Arbeit, deshalb gibt es keine Erinnerung, die deine Serie erwähnt.',
    waitingNothingToPractice:
      'Keine Passage ist in Arbeit, deshalb gibt es nichts, woran zu erinnern wäre.',
    waitingNotScheduled:
      'Im Moment ist nichts geplant. Öffne Meno noch einmal, dann wird die nächste geplant.',
    off: 'Aus. Erinnerungen sind in Meno ausgeschaltet.',
    blockedCanAsk:
      'Kann noch nicht ankommen. Dein iPhone wurde noch nicht gefragt, ob Meno Mitteilungen senden darf.',
    blocked:
      'Kann nicht ankommen. Mitteilungen für Meno sind in den iPhone-Einstellungen ausgeschaltet.',
    nextQuiz: 'Nächstes Blitzquiz {{day}}, irgendwann zwischen {{from}} und {{to}}.',
    streakSafe_one:
      'Deine Serie von {{count}} Tag ist für heute sicher. Die nächste Erinnerung, {{day}} um {{time}}, erwähnt sie.',
    streakSafe_other:
      'Deine Serie von {{count}} Tagen ist für heute sicher. Die nächste Erinnerung, {{day}} um {{time}}, erwähnt sie.',
    streakNext_one:
      'Deine Serie von {{count}} Tag wird in der nächsten Erinnerung erwähnt, {{day}} um {{time}}.',
    streakNext_other:
      'Deine Serie von {{count}} Tagen wird in der nächsten Erinnerung erwähnt, {{day}} um {{time}}.',
    nextReminder: 'Nächste Erinnerung {{day}} um {{time}}.',
    allBlockedTitle: 'Nichts davon kann bisher ankommen',
    allBlockedCanAsk:
      'Die tägliche Erinnerung, Blitzquiz und die Serien-Erinnerung sind in Meno eingeschaltet, aber dein iPhone wurde noch nicht gefragt, ob Meno Mitteilungen senden darf.',
    allBlocked:
      'Die tägliche Erinnerung, Blitzquiz und die Serien-Erinnerung sind in Meno eingeschaltet, aber Mitteilungen für Meno sind in den iPhone-Einstellungen ausgeschaltet.',
    summaryOff: 'Aus',
    summaryNeedsPermission: 'Braucht deine Erlaubnis',
    summaryNeedsSettings: 'Braucht Erlaubnis in den iPhone-Einstellungen',
    summaryNothing: 'Ein, noch nichts zu senden',
    summaryNextAt: 'Ein, als Nächstes {{day}} um {{time}}',
    summaryNext: 'Ein, als Nächstes {{day}}',
    lineLabel: '{{title}}. {{detail}}',
  },
  prompt: {
    titleBlocked: 'Erinnerungen erreichen dich noch nicht',
    titleOff: 'Möchtest du eine tägliche Erinnerung?',
    bodyViaSettings:
      'Sie sind in Meno eingeschaltet, aber Mitteilungen für Meno sind auf diesem iPhone ausgeschaltet. Schalte „Mitteilungen erlauben“ ein, dann beginnen sie von selbst.',
    bodyBlocked:
      'Sie sind in Meno eingeschaltet, aber dein iPhone wurde noch nicht gefragt, ob es sie erlauben soll.',
    bodyOff:
      'Erinnerungen sind aus, deshalb erinnert Meno dich nicht ans Üben. Schalte sie ein für eine am Tag, zu einer Zeit deiner Wahl.',
    openSettings: 'iPhone-Einstellungen öffnen',
    allow: 'Mitteilungen erlauben',
    turnOn: 'Erinnerungen einschalten',
    dismissHint: 'Blendet dies dauerhaft aus. Erinnerungen bleiben in den Einstellungen.',
    dismissed:
      'Meno fragt nicht noch einmal. Du kannst Erinnerungen jederzeit unter Einstellungen → Erinnerungen einschalten.',
  },
} satisfies Catalog<typeof en>;
