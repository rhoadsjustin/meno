import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stitch';

export default {
  title: 'Relier',
  closeLabel: 'Fermer (une récitation en cours n’est pas conservée)',
  nothingYet: 'Rien à relier pour l’instant',
  nothingYetBody: 'Tu pourras relier dès que deux fragments de ce passage seront en cours.',
  intro: 'Relie le tout — récite tout ce que tu as appris jusqu’ici comme un seul passage.',
  goalCompleted: 'Tout le passage est gardé dans ton cœur.',
  passed: 'Relié — l’ensemble tient.',
  failed: 'Quelques mots t’ont échappé — ils sont marqués ci-dessous.',
  later: 'Plus tard',
} satisfies Catalog<typeof en>;
