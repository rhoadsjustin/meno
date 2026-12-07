import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/advent';

/** The Advent plan (docs/11 §3): Today's card and the Sunday notices. */
export default {
  kicker: 'Advento',
  title: 'Memorize a história do Natal até o Natal',
  body: '{{passage}}, alguns versículos a cada semana do Advento.',
  start: 'Começar {{passage}}',
  startShort: 'Ou um mais curto: {{passage}}',
  dismiss: 'Este ano não',
  dismissed: 'Plano do Advento oculto',
  dismissedSpoken: 'Plano do Advento oculto. É possível desfazer.',
  undo: 'Desfazer',
  restored: 'Plano do Advento restaurado',
  goalTitle: 'Advento: {{passage}}',
  progress: {
    before: 'O Advento começa no domingo',
    week: 'Advento, semana {{week}} de 4',
    christmas: 'Dia de Natal',
    thisWeek: 'Esta semana: {{passage}}',
    byChristmas: '{{passage}} até o Natal',
    fromMemory: 'Diga {{passage}} de memória',
    hint: 'Abre sua passagem do Advento',
  },
  notification: {
    inviteTitle: 'O Advento começa hoje',
    inviteBody: 'Memorize a história do Natal, {{passage}}, até o Natal.',
    weekTitle: 'Advento, semana {{week}} de 4',
    weekBody: 'Esta semana: {{passage}}.',
  },
} satisfies Catalog<typeof en>;
