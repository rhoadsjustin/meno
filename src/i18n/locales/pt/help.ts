import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/help';

export default {
  title: 'Como configurar o Meno',
  intro:
    'O Meno funciona melhor com algumas coisas ativadas. Cada uma leva cerca de um minuto. Toque em um item para ir direto aos passos.',
  sections: {
    quizzes: 'Lembretes',
    homeWidget: 'Widget da Tela de Início',
    lockWidget: 'Widget da Tela Bloqueada',
    speak: 'Recitar em voz alta',
    lock: 'Recitar para desbloquear',
  },
  status: {
    ready: 'Pronto',
    notYet: 'Ainda não configurado',
    openSettings: 'Precisa de permissão nos Ajustes do iPhone',
    unavailable: 'Não disponível neste dispositivo',
    manual: 'Você mesmo adiciona: passos abaixo',
  },
  overviewLabel: '{{title}}: {{status}}',
  overviewHint: 'Mostra os passos',
  stepLabel: 'Passo {{number}}: {{text}}',
  actions: {
    openIphoneSettings: 'Abrir Ajustes do iPhone',
    allowNotifications: 'Permitir notificações',
    turnOnReminders: 'Ativar lembretes',
    allowMicrophone: 'Permitir microfone',
    setUpLock: 'Configurar Recitar para desbloquear',
    changeLock: 'Alterar apps ou horário',
  },
  steps: {
    tapOpenSettings: 'Toque em Abrir Ajustes do iPhone, abaixo.',
    comeBack: 'Volte ao Meno: esta página se atualiza sozinha.',
  },
  quizzes: {
    body: 'Um lembrete diário para praticar, no horário que você escolher, e testes surpresa curtos sobre versículos que você já memorizou (entre 9h e 21h). Nunca mais de duas notificações por dia.',
    blocked:
      'Os lembretes estão ativados no Meno, mas seu iPhone não os deixa passar; por isso, nada pode chegar ainda.',
    tapNotifications: 'Toque em Notificações.',
    allowNotifications: 'Ative Permitir Notificações.',
    readyTip:
      'Mude o horário ou desative os lembretes em Ajustes → Lembretes. Um Foco ou o Resumo Programado do seu iPhone ainda pode segurar as notificações; o Meno não consegue ver nenhum dos dois.',
    offTip:
      'Os lembretes estão desativados no Meno. Se o seu iPhone perguntar se o Meno pode enviar notificações, toque em Permitir.',
    askTip: 'Seu iPhone vai perguntar se o Meno pode enviar notificações: toque em Permitir.',
  },
  homeWidget: {
    body: 'Mostra seu versículo atual na Tela de Início. À medida que você aprende, as palavras somem, para que você as complete de memória.',
    imageLabel:
      'Exemplo: o widget do Meno em uma Tela de Início, mostrando {{ref}} com algumas palavras ocultas',
    steps: {
      goHome:
        'Vá para a Tela de Início. (Deslize para cima a partir da borda inferior para sair do Meno.)',
      holdEmpty: 'Mantenha um espaço vazio pressionado até os apps começarem a tremer.',
      tapEdit: 'Toque em Editar, no canto superior esquerdo, e depois em Adicionar Widget.',
      search: 'Digite “Meno” no campo de busca e toque em Meno.',
      pickSize:
        'Deslize para a esquerda ou para a direita para escolher um tamanho e toque em Adicionar Widget.',
      tapDone: 'Toque em OK, no canto superior direito.',
    },
    tip: 'Dica: está aprendendo mais de uma passagem? Toque em “Tornar meu foco” abaixo da que você quer, em Hoje ou na Biblioteca. Para escolher quanto do versículo aparece, mantenha o widget pressionado e toque em Editar Widget.',
  },
  lockWidget: {
    body: 'Coloca seu versículo logo abaixo do relógio, para que você o veja toda vez que pegar o telefone.',
    imageLabel:
      'Exemplo: o widget do Meno abaixo do relógio em uma Tela Bloqueada, mostrando {{ref}}',
    steps: {
      wake: 'Pressione o botão lateral para bloquear o iPhone e toque na tela para ativá-la. Fique na Tela Bloqueada: não deslize para cima.',
      hold: 'Mantenha a Tela Bloqueada pressionada até Personalizar aparecer na parte inferior.',
      customize: 'Toque em Personalizar. Se o iPhone perguntar, escolha Tela Bloqueada.',
      widgetArea: 'Toque na área de widgets (pode estar escrito Adicionar Widgets).',
      addMeno: 'Role até Meno, toque nele e depois toque no widget para adicioná-lo.',
      done: 'Feche a lista de widgets e toque em OK.',
    },
    tip: 'Dica: durante a personalização, arraste o widget para cima para deixá-lo logo abaixo do relógio, ou toque nele para mudar quanto do versículo aparece.',
  },
  speak: {
    body: 'Nas rodadas de Recitar, você diz o versículo em voz alta e o Meno confere. Sua voz é processada neste iPhone e nunca sai dele. Você sempre pode digitar.',
    turnOn: 'Ative Microfone e Reconhecimento de Fala.',
    readyTip: 'Tudo pronto: toque no microfone em qualquer rodada de Recitar.',
    askTip:
      'Seu iPhone vai perguntar sobre o microfone e o reconhecimento de fala: toque em Permitir nos dois.',
  },
  lock: {
    body: 'Opcional. Escolha os apps que distraem você; antes de um deles abrir, o Meno pede que você recite seu versículo. Ignorar está sempre a um toque, e você pode desativar quando quiser.',
    unavailable:
      'Recitar para desbloquear depende do Tempo de Uso da Apple, que não está disponível neste dispositivo.',
    readyTip:
      'Está ativado. Para desativar por completo, vá a Ajustes → Desativar e remover todos os bloqueios agora.',
    steps: {
      tapSetUp: 'Toque em Configurar Recitar para desbloquear, abaixo.',
      allowScreenTime:
        'Quando o iPhone perguntar sobre o Tempo de Uso, permita (talvez seja preciso usar o Face ID ou o código).',
      pickApps: 'Escolha os apps que devem pedir um versículo antes.',
      chooseWhen: 'Escolha quando o Meno deve pedir e conclua a configuração.',
    },
  },
  faqHeading: 'Perguntas frequentes',
  faq: {
    multiple: {
      q: 'Posso aprender mais de uma passagem ao mesmo tempo?',
      a: 'Sim. Toque em “Adicionar passagem” em Hoje (ou na Biblioteca). Cada passagem guarda seu próprio progresso, e Hoje mostra todas, com a que está nos seus widgets no topo.',
    },
    widgetVerse: {
      q: 'Como escolho o versículo que meus widgets mostram?',
      a: 'Em Hoje ou na Biblioteca, toque em “Tornar meu foco” abaixo da passagem que você quer. Todos os widgets do Meno mudam para ela em instantes, e Recitar para desbloquear também passa a pedir esse versículo.',
    },
    oldVerse: {
      q: 'Meu widget mostra um versículo antigo.',
      a: 'Os widgets se atualizam quando você sai do Meno. Abra o Meno e volte para a Tela de Início. Seu iPhone pode levar alguns minutos para atualizá-lo.',
    },
    referenceOnly: {
      q: 'Meu widget só mostra a referência, não as palavras.',
      a: 'É de propósito, quando você já conhece bem um versículo: tente recitá-lo de memória! Para mostrar mais, mantenha o widget pressionado, toque em Editar Widget e mude “Mostrar versículo como”.',
    },
    noReminders: {
      q: 'Não estou recebendo nenhum lembrete.',
      a: 'Abra Ajustes → Lembretes. Cada tipo de lembrete diz quando chega o próximo, ou por que ainda não vai chegar nenhum. O lembrete diário chega no horário que você definiu e pula os dias em que você já praticou. Os testes surpresa começam quando um versículo está memorizado e só chegam entre 9h e 21h. Se tudo ali parecer certo, verifique seu iPhone: um Foco como Sono ou Não Perturbe segura as notificações até terminar, e o Resumo Programado as guarda para horários definidos do dia. O Meno não consegue ver nenhum dos dois.',
    },
    shielded: {
      q: 'Um app está bloqueado e preciso dele agora.',
      a: 'Toque em Ignorar no bloqueio: sempre funciona. Para desativar Recitar para desbloquear por completo, abra os Ajustes do Meno e toque em “Desativar e remover todos os bloqueios agora”.',
    },
    voice: {
      q: 'O Meno grava a minha voz?',
      a: 'Não. Quando você recita um versículo, seu iPhone o transforma em texto no próprio dispositivo. O áudio nunca é salvo nem enviado para lugar nenhum.',
    },
    deleteApp: {
      q: 'O que acontece se eu apagar o Meno?',
      a: 'Seu iPhone remove todos os bloqueios que o Meno criou. O Meno não usa conta (seus versículos e seu progresso ficam neste iPhone); por isso, apagar o app também os apaga.',
    },
  },
} satisfies Catalog<typeof en>;
