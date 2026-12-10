import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/onboarding';

export default {
  // The native bar: the way out on every step, and the page dots' spoken label.
  skip: 'Pular',
  progress: 'Passo {{current}} de {{total}}',
  welcome: {
    title: 'Que a Palavra permaneça em você.',
    body: 'O Meno ajuda você a guardar a Escritura no coração: escolha uma passagem, vá de ler a recitar e mantenha-a fresca, com alguns minutos por dia.',
    dissolve: 'À medida que um versículo se firma na memória, o texto se desvanece da tela.',
  },
  notifications: {
    title: 'Ativar os lembretes?',
    body: 'Um lembrete diário para praticar, além de testes surpresa sobre versículos que você já memorizou. Nunca mais de dois por dia, com uns 30 segundos cada.',
    optIn: 'Ativar lembretes',
    later: 'Agora não',
  },
  notificationsBlocked: {
    title: 'Os lembretes ainda não chegam até você',
    body: 'Seu iPhone não está permitindo notificações do Meno; por isso, os lembretes não chegam. Para recebê-los, abra os Ajustes do iPhone, toque em Notificações e ative Permitir Notificações.',
    hint: 'Deixar para depois também está bem. No Meno, Ajustes → Lembretes sempre mostra se eles estão chegando.',
    openSettings: 'Abrir Ajustes do iPhone',
  },
  widget: {
    title: 'Mantenha sempre à vista',
    previewLabel:
      'Prévia: o widget do Meno na Tela de Início mostrando {{ref}} com metade das palavras ocultas, e o widget da Tela Bloqueada abaixo do relógio',
    body: 'Os widgets do Meno mantêm seu versículo atual na Tela de Início e na Tela Bloqueada, e ele se desvanece à medida que você o aprende.',
    howTo:
      'Tela de Início: mantenha pressionado → Editar → Adicionar Widget → Meno.\nTela Bloqueada: mantenha o relógio pressionado → Personalizar → adicione o Meno.',
  },
  lock: {
    title: 'Abra seus apps de cor',
    previewLabel:
      'Prévia: um app bloqueado pedindo que você recite seu versículo antes de abrir, com um botão Ignorar que sempre funciona',
    body: 'Opcional: bloqueie os apps que distraem você e recite de memória seu versículo atual para abrir um deles. Ignorar está sempre ali: você nunca fica sem acesso ao seu próprio telefone.',
    unavailableHint: 'Recitar para desbloquear não está disponível neste dispositivo.',
    chooseOwn: 'Escolher minha própria passagem',
    setUpLock: 'Configurar Recitar para desbloquear',
    exploreFirst: 'Explorar primeiro',
  },
  shieldMock: {
    app: 'Este app está bloqueado',
    verse: '{{ref}}, de memória',
    recite: 'Recitar para desbloquear',
    override: 'Ignorar',
  },
} satisfies Catalog<typeof en>;
