import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stitch';

export default {
  title: 'Zusammenfügen',
  closeLabel: 'Schließen (ein laufendes Aufsagen bleibt nicht erhalten)',
  nothingYet: 'Noch nichts zum Zusammenfügen',
  nothingYetBody: 'Zusammenfügen kannst du, sobald zwei Abschnitte dieser Passage begonnen sind.',
  intro: 'Füg es zusammen – sag alles, was du bisher gelernt hast, als eine Passage auf.',
  goalCompleted: 'Die ganze Passage ist in deinem Herzen bewahrt.',
  passed: 'Zusammengefügt – es hält.',
  failed: 'Ein paar Wörter sind dir entfallen – sie sind unten markiert.',
  later: 'Später',
} satisfies Catalog<typeof en>;
