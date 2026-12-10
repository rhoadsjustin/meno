import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/settings';

export default {
  guide: {
    title: 'Como configurar o Meno',
    hintWide: 'Mostra o guia ao lado desta lista',
    hint: 'Abre um guia passo a passo',
  },
  reminders: {
    title: 'Lembretes',
    body: 'Um lembrete diário para praticar, além de testes surpresa sobre versículos que você já memorizou. Nunca mais de dois por dia.',
    hintWide: 'Mostra como os lembretes funcionam ao lado desta lista',
    remindAt: 'Lembrar às',
    timeLabel: 'Horário do lembrete diário',
    focusNote:
      'Um Foco ou o Resumo Programado do seu iPhone ainda pode segurar os lembretes. O Meno não consegue ver nenhum dos dois.',
    askNote: 'Seu iPhone vai perguntar se o Meno pode enviar notificações. Toque em Permitir.',
    allow: 'Permitir notificações',
    blockedNote: 'Ative Permitir Notificações para o Meno e eles começam sozinhos.',
    openSettings: 'Abrir Ajustes do iPhone',
  },
  lock: {
    title: 'Recitar para desbloquear',
    hintWide: 'Mostra os passos de configuração ao lado desta lista',
    on: 'Ativado',
    off: 'Desativado',
    usage: '{{recitations}}, {{overrides}}.',
    offBody: 'Peça um versículo antes que os apps que mais distraem você se abram.',
    unavailable: 'Não disponível neste dispositivo.',
    killSwitch: 'Desativar e remover todos os bloqueios agora',
    killSwitchDone: 'Recitar para desbloquear está desativado. Todos os bloqueios foram removidos.',
  },
  update: {
    title: 'Atualização pronta',
    body: 'Ela é instalada na próxima vez que o Meno abrir. Seus versículos e seu progresso ficam exatamente onde estão.',
    restart: 'Reiniciar o Meno agora',
    hint: 'Reinicia o Meno na nova versão',
  },
  about: {
    title: 'Sobre',
    version: 'Versão',
    whatsNew: 'Novidades',
    whatsNewHint: 'Mostra o que as últimas atualizações trouxeram',
    updatedVersion: '{{version}}, atualizada em {{date}}',
    privacy: 'Política de privacidade',
    support: 'Suporte',
    linkHint: 'Abre no seu navegador',
    credits:
      'Escrituras: {{translations}}, de domínio público. O áudio das suas recitações nunca sai deste dispositivo.',
  },
  catalogCredit:
    'As demais traduções são exibidas sob licença de suas editoras, cada uma com sua própria linha de direitos autorais, e não ficam guardadas neste dispositivo.',
} satisfies Catalog<typeof en>;
