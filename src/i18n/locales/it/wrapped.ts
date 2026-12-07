import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/wrapped';

/** Year in the Word recap (docs/10). Persona names are a draft, not owner-approved. */
export default {
  title: 'Un anno nella Parola',
  cover: 'Il tuo {{year}} nella Parola',
  coverHint: 'Tocca per iniziare',
  span: {
    year: 'Nel {{year}}',
    firstSeason: 'Da quando hai iniziato, in {{month}}',
  },
  cards: {
    words: {
      heading: 'Parole riposte nel tuo cuore',
      words_one: 'parola',
      words_other: 'parole',
      verses_one: 'versetto',
      verses_other: 'versetti',
      across_one: 'in {{value}} versetto',
      across_other: 'in {{value}} versetti',
      // Psalm 119:11, Riveduta (Luzzi) 1927.
      echo: '“Io ho riposto la tua parola nel mio cuore.”',
      echoRef: 'Salmo 119:11',
    },
    passage: {
      heading: 'Il tuo brano dell’anno',
      minutes_one: '{{value}} minuto insieme',
      minutes_other: '{{value}} minuti insieme',
    },
    days: {
      heading: 'Giorni con la Parola',
      days_one: 'giorno',
      days_other: 'giorni',
      longest_one: 'Serie più lunga: {{value}} giorno',
      longest_other: 'Serie più lunga: {{value}} giorni',
      grace_one: 'La grazia ha coperto {{value}} giorno saltato',
      grace_other: 'La grazia ha coperto {{value}} giorni saltati',
    },
    minutes: {
      heading: 'Tempo con la Scrittura',
      minutes_one: 'minuto',
      minutes_other: 'minuti',
    },
    spoken: {
      heading: 'Recitato a memoria',
      times_one: 'volta ad alta voce',
      times_other: 'volte ad alta voce',
    },
    unlocks: {
      heading: 'La Scrittura ha aperto il tuo telefono',
      times_one: 'volta',
      times_other: 'volte',
    },
    persona: {
      heading: 'Il tuo ritmo',
      also: 'Anche: {{names}}',
    },
    badges: {
      heading: 'Medaglioni ottenuti',
      count_one: 'medaglione',
      count_other: 'medaglioni',
    },
    summary: {
      heading: 'Il mio {{year}} nella Parola',
      invite: 'Inizia il {{next}} con me',
    },
  },
  persona: {
    morningWatch: {
      name: 'La veglia del mattino',
      line: 'Hai incontrato la Parola prima che iniziasse il giorno.',
    },
    nightMeditator: {
      name: 'La meditazione della notte',
      line: 'Hai custodito la Parola nelle ore di quiete.',
    },
    middayPause: {
      name: 'La pausa di mezzogiorno',
      line: 'Hai fatto spazio alla Parola nel mezzo della giornata.',
    },
    voiceInTheRoom: {
      name: 'La voce nella stanza',
      line: 'Hai detto la Parola ad alta voce, ancora e ancora.',
    },
    faithfulKeeper: {
      name: 'Custode fedele',
      line: 'Giorno dopo giorno, hai continuato a tornare.',
    },
    steadyWalker: {
      name: 'Passo costante',
      line: 'Ogni volta che hai potuto, hai fatto ritorno alla Parola.',
    },
  },
  screen: {
    close: 'Chiudi',
    share: 'Condividi',
    shareLabel: 'Condividi questa scheda come immagine',
    shareHeading: 'Condividi questa scheda',
    storyFormat: 'Per le storie',
    postFormat: 'Per un post',
    position: 'Scheda {{index}} di {{total}}',
    next: 'Scheda successiva',
    previous: 'Scheda precedente',
    shareFailed: 'Impossibile trasformare questa scheda in immagine. Riprova.',
    notYetTitle: 'Non ancora',
    practiceToday: 'Esercitati oggi',
    loadFailedTitle: 'Impossibile caricare il tuo anno nella Parola',
    shareFailedTitle: 'Impossibile condividere questa scheda',
    sharing: 'Preparazione dell’immagine…',
  },
  notYet: 'Il tuo anno nella Parola si apre dopo 3 giorni di esercizio.',
  todayCard: 'Il tuo {{year}} nella Parola è pronto',
  todayCardHint: 'Uno sguardo alla Scrittura che hai portato con te',
  todayCardDismiss: 'Nascondi questa scheda',
  todayCardDismissed: 'Nascosta. Il tuo anno nella Parola resta nel pannello Statistiche.',
  notYetDismissed: 'Nascosta',
  statsRow: 'Il {{year}} nella Parola',
  pastYears: 'Un anno nella Parola',
  notification: {
    title: 'Il tuo {{year}} nella Parola',
    body: 'Uno sguardo alla Scrittura che hai portato con te quest’anno.',
  },
  share: {
    footer: 'meno-scripture.org',
    dialogTitle: 'Condividi il tuo anno nella Parola',
    text: 'Il mio {{year}} nella Parola, con Meno: {{link}}',
  },
} satisfies Catalog<typeof en>;
