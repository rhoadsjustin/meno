import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/notifications';

export default {
  plan: {
    practiceTitle: 'Hora de praticar',
    practiceBody: 'Seu versículo está esperando. Alguns minutos bastam.',
    streakTitle_one: 'Sequência de {{count}} dia',
    streakTitle_other: 'Sequência de {{count}} dias',
    streakBodyDue_one: 'Uma revisão rápida mantém a sequência: {{count}} versículo está pronto.',
    streakBodyDue_other:
      'Uma revisão rápida mantém a sequência: {{count}} versículos estão prontos.',
    streakBody: 'Um minuto de prática mantém a sequência.',
    popQuizTitle: 'Teste surpresa',
    popQuizBody: 'Ainda se lembra de um versículo que você memorizou? 30 segundos.',
    popQuizTitleNamed: 'Teste surpresa: {{passage}}',
    popQuizBodyNamed: 'Ainda sabe de memória? 30 segundos.',
  },
  channel: {
    seasonal: 'Avisos sazonais',
  },
  status: {
    titlePractice: 'Lembrete diário',
    titlePopQuiz: 'Testes surpresa',
    titleStreak: 'Lembrete de sequência',
    dayToday: 'hoje',
    dayTomorrow: 'amanhã',
    // Bare weekday: the sentences below take it after a colon, so no "na/no".
    dayOn: '{{weekday}}',
    waitingNothingMemorized: 'Começa quando você tiver memorizado um versículo.',
    waitingNoStreak: 'Ainda não há sequência. Pratique hoje para começar uma.',
    waitingNothingToPracticeStreak:
      'Não há nada em andamento; por isso, não há lembrete para manter sua sequência.',
    waitingNothingToPractice:
      'Não há nenhuma passagem em andamento; por isso, não há o que lembrar.',
    waitingNotScheduled:
      'Não há nada agendado agora. Abra o Meno de novo e ele agenda o próximo.',
    off: 'Desativado. Os lembretes estão desativados no Meno.',
    blockedCanAsk:
      'Ainda não podem chegar. Seu iPhone ainda não perguntou se você permite notificações do Meno.',
    blocked:
      'Não podem chegar. As notificações do Meno estão desativadas nos Ajustes do iPhone.',
    nextQuiz: 'Próximo teste surpresa: {{day}}, em algum momento entre {{from}} e {{to}}.',
    streakSafe_one:
      'Sua sequência de {{count}} dia está garantida por hoje. O próximo lembrete ({{day}}, às {{time}}) vai mencioná-la.',
    streakSafe_other:
      'Sua sequência de {{count}} dias está garantida por hoje. O próximo lembrete ({{day}}, às {{time}}) vai mencioná-la.',
    streakNext_one:
      'Sua sequência de {{count}} dia será mencionada no próximo lembrete: {{day}}, às {{time}}.',
    streakNext_other:
      'Sua sequência de {{count}} dias será mencionada no próximo lembrete: {{day}}, às {{time}}.',
    nextReminder: 'Próximo lembrete: {{day}}, às {{time}}.',
    allBlockedTitle: 'Nenhum destes pode chegar ainda',
    allBlockedCanAsk:
      'O lembrete diário, os testes surpresa e o lembrete de sequência estão ativados no Meno, mas seu iPhone ainda não perguntou se você permite notificações do Meno.',
    allBlocked:
      'O lembrete diário, os testes surpresa e o lembrete de sequência estão ativados no Meno, mas as notificações do Meno estão desativadas nos Ajustes do iPhone.',
    summaryOff: 'Desativado',
    summaryNeedsPermission: 'Precisa da sua permissão',
    summaryNeedsSettings: 'Precisa de permissão nos Ajustes do iPhone',
    summaryNothing: 'Ativado, nada para enviar ainda',
    summaryNextAt: 'Ativado, próximo: {{day}}, às {{time}}',
    summaryNext: 'Ativado, próximo: {{day}}',
    lineLabel: '{{title}}. {{detail}}',
  },
  prompt: {
    titleBlocked: 'Os lembretes ainda não chegam até você',
    titleOff: 'Quer um lembrete diário?',
    bodyViaSettings:
      'Eles estão ativados no Meno, mas as notificações do Meno estão desativadas neste iPhone. Ative Permitir Notificações e eles começam sozinhos.',
    bodyBlocked:
      'Eles estão ativados no Meno, mas seu iPhone ainda não perguntou se você os permite.',
    bodyOff:
      'Os lembretes estão desativados; por isso, o Meno não vai chamar você para praticar. Ative-os para receber um por dia, no horário que você escolher.',
    openSettings: 'Abrir Ajustes do iPhone',
    allow: 'Permitir notificações',
    turnOn: 'Ativar lembretes',
    dismissHint: 'Oculta isto de vez. Os lembretes continuam em Ajustes.',
    dismissed:
      'O Meno não vai perguntar de novo. Você pode ativar os lembretes quando quiser em Ajustes → Lembretes.',
  },
} satisfies Catalog<typeof en>;
