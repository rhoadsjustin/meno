import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/android';

/** Android wording; see locales/en/android.ts. */
export default {
  today: {
    focusLabel: 'Passagem atual',
    nowOnWidgets: '{{title}} agora é a sua passagem atual.',
  },
  library: {
    nowOnWidgets: '{{title}} agora é a sua passagem atual.',
    goal: {
      onWidgets: 'Passagem atual',
      showOnWidgets: 'Tornar atual',
    },
  },
  onboarding: {
    notificationsBlocked: {
      body: 'Seu telefone não está permitindo notificações do Meno; por isso, os lembretes não chegam. Para recebê-los, abra as Configurações, toque em Notificações e ative Todas as notificações do Meno.',
      openSettings: 'Abrir Configurações',
    },
    lock: {
      title: 'Comece com um versículo',
      body: 'Escolha uma passagem e o Meno leva você de ler a recitar de memória, com alguns minutos por dia. Não sabe por onde começar? Comece com o versículo que quase todo mundo aprende primeiro.',
    },
  },
  settings: {
    reminders: {
      focusNote:
        'O Não perturbe, o Modo noturno ou a Economia de bateria ainda podem segurar os lembretes. O Meno não consegue ver nenhum deles.',
      askNote: 'Seu telefone vai perguntar se o Meno pode enviar notificações. Toque em Permitir.',
      blockedNote: 'Ative Todas as notificações do Meno e eles começam sozinhos.',
      openSettings: 'Abrir Configurações',
    },
  },
  notifications: {
    status: {
      blockedCanAsk:
        'Ainda não podem chegar. Seu telefone ainda não perguntou se você permite notificações do Meno.',
      blocked:
        'Não podem chegar. As notificações do Meno estão desativadas nas Configurações do seu telefone.',
      allBlockedCanAsk:
        'O lembrete diário, os testes surpresa e o lembrete de sequência estão ativados no Meno, mas seu telefone ainda não perguntou se você permite notificações do Meno.',
      allBlocked:
        'O lembrete diário, os testes surpresa e o lembrete de sequência estão ativados no Meno, mas as notificações do Meno estão desativadas nas Configurações do seu telefone.',
      summaryNeedsSettings: 'Precisa de permissão nas Configurações',
    },
    prompt: {
      bodyViaSettings:
        'Eles estão ativados no Meno, mas as notificações do Meno estão desativadas neste telefone. Ative Todas as notificações do Meno e eles começam sozinhos.',
      bodyBlocked:
        'Eles estão ativados no Meno, mas seu telefone ainda não perguntou se você os permite.',
      openSettings: 'Abrir Configurações',
    },
  },
  help: {
    status: {
      openSettings: 'Precisa de permissão nas Configurações',
    },
    actions: {
      openIphoneSettings: 'Abrir Configurações',
    },
    steps: {
      tapOpenSettings: 'Toque em Abrir Configurações, abaixo.',
    },
    quizzes: {
      blocked:
        'Os lembretes estão ativados no Meno, mas seu telefone não os deixa passar; por isso, nada pode chegar ainda.',
      allowNotifications: 'Ative Todas as notificações do Meno.',
      readyTip:
        'Mude o horário ou desative os lembretes em Ajustes → Lembretes. O Não perturbe, o Modo noturno ou a Economia de bateria ainda podem segurar as notificações; o Meno não consegue ver nenhum deles.',
      offTip:
        'Os lembretes estão desativados no Meno. Se o seu telefone perguntar se o Meno pode enviar notificações, toque em Permitir.',
      askTip: 'Seu telefone vai perguntar se o Meno pode enviar notificações: toque em Permitir.',
    },
    speak: {
      body: 'Nas rodadas de Recitar, você diz o versículo em voz alta e o Meno confere. Sua voz é processada neste telefone e nunca sai dele. Você sempre pode digitar.',
      turnOn: 'Ative o Microfone.',
      askTip: 'Seu telefone vai perguntar sobre o microfone: toque em Permitir.',
    },
    faq: {
      multiple: {
        a: 'Sim. Toque em “Adicionar passagem” em Hoje (ou na Biblioteca). Cada passagem guarda seu próprio progresso, e Hoje mostra todas, com a sua passagem atual no topo.',
      },
      noReminders: {
        a: 'Abra Ajustes → Lembretes. Cada tipo de lembrete diz quando chega o próximo, ou por que ainda não vai chegar nenhum. O lembrete diário chega no horário que você definiu e pula os dias em que você já praticou. Os testes surpresa começam quando um versículo está memorizado e só chegam entre 9h e 21h. Se tudo ali parecer certo, verifique seu telefone: o Não perturbe ou o Modo noturno segura as notificações até terminar, e a Economia de bateria pode atrasá-las. O Meno não consegue ver nenhum deles.',
      },
      voice: {
        a: 'Não. Quando você recita um versículo, seu telefone o transforma em texto no próprio dispositivo. O áudio nunca é salvo nem enviado para lugar nenhum.',
      },
      deleteApp: {
        a: 'O Meno não usa conta (seus versículos e seu progresso ficam neste telefone); por isso, apagar o app também os apaga.',
      },
    },
  },
  lock: {
    setup: {
      unavailableTitle: 'Recitar para desbloquear ainda não está no Android',
      unavailableBody:
        'O recurso depende do Tempo de Uso da Apple, que o Android não tem. Todo o resto do Meno funciona aqui normalmente.',
    },
  },
} as const satisfies Catalog<typeof en>;
