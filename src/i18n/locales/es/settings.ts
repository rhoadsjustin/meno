import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/settings';

export default {
  guide: {
    title: 'Cómo configurar Meno',
    hintWide: 'Muestra la guía junto a esta lista',
    hint: 'Abre una guía paso a paso',
  },
  reminders: {
    title: 'Recordatorios',
    body: 'Un recordatorio diario para practicar, y pruebas sorpresa sobre los versículos que ya memorizaste. Nunca más de dos al día.',
    hintWide: 'Muestra cómo funcionan los recordatorios junto a esta lista',
    remindAt: 'Recordarme a las',
    timeLabel: 'Hora del recordatorio diario',
    focusNote:
      'Un modo de concentración o el resumen programado de tu iPhone aún pueden retenerlos. Meno no puede ver ninguno de los dos.',
    askNote: 'Tu iPhone te preguntará si Meno puede enviarte notificaciones. Toca Permitir.',
    allow: 'Permitir notificaciones',
    blockedNote: 'Activa Permitir notificaciones para Meno y empezarán por sí solas.',
    openSettings: 'Abrir Ajustes del iPhone',
  },
  lock: {
    title: 'Recitar para desbloquear',
    hintWide: 'Muestra los pasos de configuración junto a esta lista',
    on: 'Activado',
    off: 'Desactivado',
    usage: '{{recitations}}, {{overrides}}.',
    offBody: 'Pide un versículo antes de que se abran tus apps que más te distraen.',
    unavailable: 'No disponible en este dispositivo.',
    killSwitch: 'Desactivar y quitar todos los bloqueos ahora',
    killSwitchDone: 'Recitar para desbloquear está desactivado. Se quitaron todos los bloqueos.',
  },
  update: {
    title: 'Actualización lista',
    body: 'Se instala la próxima vez que abras Meno. Tus versículos y tu progreso se quedan tal como están.',
    restart: 'Reiniciar Meno ahora',
    hint: 'Reinicia Meno con la nueva versión',
  },
  about: {
    title: 'Acerca de',
    version: 'Versión',
    whatsNew: 'Novedades',
    whatsNewHint: 'Muestra lo que agregaron las últimas actualizaciones',
    updatedVersion: '{{version}}, actualizada el {{date}}',
    privacy: 'Política de privacidad',
    support: 'Soporte',
    linkHint: 'Se abre en tu navegador',
    credits:
      'Escrituras: {{translations}}, de dominio público. El audio de tus recitaciones nunca sale de este dispositivo.',
  },
  catalogCredit:
    'Las demás traducciones se muestran con licencia de sus editoriales, cada una con su propia línea de derechos de autor, y no se guardan en este dispositivo.',
} satisfies Catalog<typeof en>;
