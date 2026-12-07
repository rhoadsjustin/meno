import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/lock';

export default {
  setup: {
    unavailableTitle: 'Recitar para desbloquear não está disponível neste dispositivo',
    unavailableBody:
      'O recurso depende do Tempo de Uso da Apple, que este dispositivo não oferece. Todo o resto do Meno funciona aqui normalmente.',
    explainerTitle: 'Recitar para desbloquear',
    explainerBody:
      'Escolha os apps que costumam puxar sua atenção. Quando você abrir um deles, o Meno pede que você recite seu versículo atual antes, e depois sai do caminho.',
    explainerPrivacy:
      'Em seguida, o iOS vai pedir permissão para o Tempo de Uso. A Apple nunca conta ao Meno quais apps você escolhe, e você pode ignorar o bloqueio ou desativar tudo a qualquer momento.',
    authTitle: 'Permissão do Tempo de Uso',
    authDenied:
      'A permissão foi recusada. Tente de novo, ou permita o acesso do Meno ao Tempo de Uso nos Ajustes do iPhone.',
    openSettings: 'Abrir Ajustes do iPhone',
    pickTitle: 'Escolha os apps a bloquear',
    pickBody: 'Escolha os apps ou as categorias que devem pedir um versículo antes.',
    pickApps: 'Escolher apps',
    changeApps: 'Alterar apps',
    configureTitle: 'Quando o Meno deve pedir?',
    modeFirstPickup: 'Na primeira vez do dia',
    modeFirstPickupDetail: 'Uma recitação remove os bloqueios até amanhã.',
    modeEveryPickup: 'Todas as vezes',
    modeEveryPickupDetail_one: 'Os bloqueios voltam {{count}} minuto depois de cada desbloqueio.',
    modeEveryPickupDetail_other:
      'Os bloqueios voltam {{count}} minutos depois de cada desbloqueio.',
    modeSchedule: 'À noite (21h–23h)',
    modeScheduleDetail: 'Os bloqueios ficam ativos durante esse período da noite.',
    relockLabel: 'Os bloqueios voltam depois de',
    relockOption: '{{count}} min',
    notificationNote:
      'Em um bloqueio, “Recitar para desbloquear” envia uma notificação que leva você ao seu versículo; por isso, seu iPhone pode pedir para permitir notificações.',
    turnOn: 'Ativar',
    turnOnFailed: 'Não foi possível ativar Recitar para desbloquear. Tente de novo.',
    doneTitle: 'Tudo pronto',
    doneFirstPickup:
      'Seus apps bloqueados pedem seu versículo na primeira vez que você abre um deles a cada dia.',
    doneEveryPickup_one:
      'Seus apps bloqueados pedem seu versículo agora, e de novo {{count}} minuto depois de cada desbloqueio.',
    doneEveryPickup_other:
      'Seus apps bloqueados pedem seu versículo agora, e de novo {{count}} minutos depois de cada desbloqueio.',
    doneSchedule: 'Seus apps bloqueados pedem seu versículo entre 21h e 23h.',
    doneNotification:
      'No bloqueio, toque em “Recitar para desbloquear” e depois na notificação do Meno.',
    doneNoNotification:
      'As notificações do Meno estão desativadas; por isso, o bloqueio não consegue trazer você até aqui. Quando vir um bloqueio, abra o Meno para recitar, ou permita as notificações nos Ajustes do iPhone.',
    doneEscape:
      'Ignorar está sempre a um toque, e “Desativar e remover todos os bloqueios agora”, em Ajustes, remove tudo.',
  },
  unlock: {
    errorNoGoal: 'Não há nenhuma passagem em andamento para recitar agora.',
    errorNothingToRecite: 'Ainda não há nada para recitar',
    errorClear:
      'O Meno não conseguiu remover os bloqueios. Toque em Ignorar, ou use “Desativar e remover todos os bloqueios agora” em Ajustes.',
    missedRetry: 'Foi perto: algumas palavras escaparam. Mais uma vez?',
    missedFinal: 'Foi perto: algumas palavras escaparam.',
    keepTrying: 'Continuar tentando',
    success: 'A Palavra permanece em você. Pode seguir.',
    override: 'Ignorar',
  },
  shield: {
    subtitleFallback: 'Recite seu versículo para continuar.',
    primaryButton: 'Recitar para desbloquear',
    secondaryButton: 'Ignorar',
    notificationTitle: 'Recitar para desbloquear',
    notificationBody: 'Toque aqui para recitar e continuar.',
  },
} satisfies Catalog<typeof en>;
