import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/common';

export default {
  cancel: 'Cancelar',
  close: 'Fechar',
  continue: 'Continuar',
  done: 'Concluir',
  back: 'Voltar',
  next: 'Seguinte',
  save: 'Salvar',
  delete: 'Apagar',
  edit: 'Editar',
  ok: 'OK',
  retry: 'Tentar de novo',
  loading: 'Carregando…',
  passageUnavailable: 'Não foi possível carregar esta passagem',
  passageGone: 'Esta passagem não está mais neste dispositivo.',
  tryAgainSoon: 'Tente de novo daqui a pouco.',
  notNow: 'Agora não',
  verseCount_one: '{{count}} versículo',
  verseCount_other: '{{count}} versículos',
  dayCount_one: '{{count}} dia',
  dayCount_other: '{{count}} dias',
  percent: '{{value}}%',
} satisfies Catalog<typeof en>;
