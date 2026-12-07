import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/practice';

export default {
  title: 'Üben',
  closeLabel: 'Üben schließen (dein Fortschritt ist gesichert)',
  tiers: {
    read: 'Lesen',
    firstLetters: 'Anfangsbuchstaben',
    blanks25: 'Lücken 25',
    blanks50: 'Lücken 50/75',
    arrange: 'Ordnen',
    type: 'Schreiben',
    speak: 'Aufsagen',
  },
  chunkProgress: 'Abschnitt {{index}} von {{total}} · {{tier}}',
  errors: {
    allMemorized: 'Jeder Abschnitt dieser Passage ist auswendig gelernt. Gut gemacht.',
  },
  plan: {
    start: 'Beginnen',
    startButton: '{{reference}} beginnen',
    startSubline: 'Neuer Vers · beginnt mit {{tier}}',
    startSpoken: '{{reference}} beginnen, ein neuer Vers. Beginnt mit {{tier}}.',
    continueButton: 'Weiter mit {{reference}}',
    continueSubline: 'Nächster Schritt · {{tier}}',
    continueSublineSeals:
      'Nächster Schritt · {{tier}} · fehlerfrei, und er ist auswendig gelernt',
    continueSpoken: 'Weiter mit {{reference}}. Der nächste Schritt ist {{tier}}.',
    continueSpokenSeals:
      'Weiter mit {{reference}}. Der nächste Schritt ist {{tier}}; nach einem fehlerfreien Durchgang ist er auswendig gelernt.',
    seal: 'Besiegeln',
    sealButton: '{{reference}} besiegeln',
    sealSubline: 'Einmal aufsagen, und er ist auswendig gelernt',
    sealSublineThen: 'Einmal aufsagen · dann weiter mit {{then}}',
    sealSpoken:
      '{{reference}} besiegeln. Nach einem fehlerfreien Aufsagen ist er auswendig gelernt.',
    sealSpokenThen:
      '{{reference}} besiegeln. Nach einem fehlerfreien Aufsagen ist er auswendig gelernt, dann weiter mit {{then}}.',
    rest: 'Wird morgen besiegelt',
    restButton: '{{reference}} wird morgen besiegelt',
    restSubline: 'Heute nichts mehr · einmal aufsagen morgen, und er ist auswendig gelernt',
    restSpoken:
      '{{reference}} ist für heute fertig. Nach einem fehlerfreien Aufsagen morgen ist er auswendig gelernt.',
  },
  progress: {
    step: 'Schritt {{step}} von {{total}}',
    stepPass: 'Schritt {{step}} von {{total}} · Durchgang {{index}} von {{of}}',
    done: '{{done}} von {{total}} Schritten geschafft',
  },
  ladder: {
    label: 'Leiter: {{summary}}',
    cleared: '{{tier}} geschafft',
    inProgress: '{{tier}} in Arbeit',
    ahead: '{{tier}} steht noch aus',
  },
  round: {
    header: '{{reference}} · {{tier}}',
    sealingNote:
      '{{reference}} besiegeln · ein fehlerfreier Durchgang, und er ist auswendig gelernt',
  },
  leave: {
    title: 'Diese Runde verlassen?',
    message: 'Was du in dieser Runde geschrieben oder aufgesagt hast, bleibt nicht erhalten.',
    stay: 'Bleiben',
    leave: 'Verlassen',
  },
  restingTitle: '{{reference}} ist einen Tag vom Besiegeln entfernt',
  restingBody:
    'Du hast {{tier}} heute geschafft. Auswendig gelernt heißt: ein fehlerfreier Durchgang an zwei verschiedenen Tagen. Deshalb ruht dieser Abschnitt bis morgen.',
  feedback: {
    accuracyLabel: 'Genauigkeit {{value}} Prozent',
    slipForgiven: 'ein Patzer verziehen',
    slipsForgiven_one: 'ein Patzer verziehen',
    slipsForgiven_other: '{{count}} Patzer verziehen',
    memorized: 'Auswendig gelernt',
    almostNotClean: 'Fast – noch kein fehlerfreier Durchgang',
    almostMarked: 'Fast – die entfallenen Wörter sind unten markiert',
    almostMoveOn: 'Fast – nah genug, um weiterzugehen',
    tierCleared: '{{tier}} geschafft',
    tierClearedForgiven: '{{tier}} geschafft, {{forgiven}}',
    passedForgiven: 'Bestanden, {{forgiven}}',
    roundPassed: 'Runde bestanden',
    notQuiteMarked: 'Noch nicht ganz – die entfallenen Wörter sind unten markiert',
    notQuiteRetry: 'Noch nicht ganz – versuch diese Runde noch einmal',
    sealsTomorrowAlmost:
      'Dein fehlerfreier Durchgang von heute zählt weiterhin. Komm morgen wieder, um zu besiegeln.',
    sealsTomorrowPass:
      'Der fehlerfreie Durchgang von heute zählt. Komm morgen wieder, um zu besiegeln.',
    needsCleanPass:
      'Knapp, aber das zählt nicht fürs Auswendiglernen: Um {{reference}} zu besiegeln, braucht es ein fehlerfreies Aufsagen. Versuch es jetzt noch einmal, oder hör für heute auf.',
    almostAtType:
      'Nah genug, um mit {{tier}} weiterzumachen, aber es zählt nicht fürs Auswendiglernen.',
    restPoint:
      'Hier ist ein guter Punkt, um für heute aufzuhören. {{first}}, {{second}} und {{third}} warten auf dich – oder mach weiter, wenn du Zeit hast.',
    suggestDrop:
      'Eine Stufe zurückzugehen kann helfen – ohne Nachteil, und {{tier}} wartet, wenn du wieder aufsteigst.',
    doneForToday: 'Fertig für heute',
    keepGoing: 'Weitermachen',
    keepGoingHint: 'Geht weiter mit {{tier}}',
    stopForToday: 'Für heute aufhören',
    stopForTodayHint: 'Beendet die Sitzung; {{tier}} wartet beim nächsten Mal',
    rebuildAt: 'Neu aufbauen mit {{tier}}',
    rebuildHint: 'Baut diesen Abschnitt eine Stufe tiefer neu auf; dein Fortschritt bleibt erhalten',
  },
  summary: {
    stepsDone_one: 'Schritt geschafft',
    stepsDone_other: 'Schritte geschafft',
    accuracy: 'Genauigkeit',
    dayStreak: 'Tage in Serie',
    memorized: '{{reference}} ist auswendig gelernt',
    sealsTomorrow:
      'Als Nächstes: Ein fehlerfreies Aufsagen morgen besiegelt es als auswendig gelernt.',
    needsCleanPass:
      'Jeder Schritt ist geschafft, aber {{reference}} ist noch nicht besiegelt: Das letzte Aufsagen war nah dran, aber nicht fehlerfrei. Beim nächsten Mal machst du mit {{tier}} weiter.',
    pickUp: 'Beim nächsten Mal machst du mit {{tier}} weiter.',
  },
  wordFeedback: {
    label: 'Rückmeldung Wort für Wort. {{summary}}',
    extraLegend: '+ markiert ein Wort, das du hinzugefügt hast und das nicht im Vers steht.',
  },
  dissolution: {
    memorizedLabel: '{{reference}} ist auswendig gelernt – der Text lebt jetzt in dir.',
    dissolvingLabel: 'Der Vers löst sich auf, während er ins Gedächtnis übergeht.',
    skipHint: 'Überspringt die Animation.',
    sealNote: 'In deinem Herzen bewahrt.',
  },
  read: {
    hint: 'Lies ihn laut, langsam, zweimal. Lass die Worte ankommen.',
    done: 'Zweimal gelesen',
  },
  firstLetters: {
    spoken: 'Anfangsbuchstaben der Passage: {{letters}}',
    hint: 'Sag ihn anhand der Buchstaben auf – laut oder im Kopf – und prüf dich dann selbst.',
    reveal: 'Aufdecken',
    howDidItGo: 'Wie lief es?',
    notYet: 'Noch nicht',
    mostly: 'Größtenteils',
  },
  blanks: {
    correct: '{{word}}, richtig',
    wrong: '{{word}}, falsch',
    missed: '{{word}}, nicht gewusst',
    active: 'Lücke, antworte mit den Auswahlmöglichkeiten unten',
    blank: 'Lücke',
    revealHint: 'Lange drücken, um das Wort aufzudecken – es zählt als nicht gewusst',
    choice: 'Auswahl: {{choice}}',
    choiceHint: 'Doppeltippen, um die aktuelle Lücke zu füllen',
    answerWith: 'Antwort: {{choice}}',
    reveal: 'Wort aufdecken (zählt als nicht gewusst)',
    saidCorrect: 'Richtig.',
    saidWrong: 'Falsch. Das Wort war {{word}}.',
    saidMissed: 'Aufgedeckt. Das Wort war {{word}}.',
    nextBlank: 'Lücke {{index}} von {{total}}.',
    nextBlankAfter: 'Lücke {{index}} von {{total}}, nach „{{words}}“.',
  },
  arrange: {
    placeholder: 'Tippe die Satzteile der Reihe nach an',
    placed: 'Position {{position}}: {{phrase}}',
    placedHint: 'Doppeltippen, um diesen Satzteil zu entfernen',
    phrase: 'Satzteil: {{phrase}}',
    phraseHint: 'Doppeltippen, um diesen Satzteil als Nächstes zu setzen',
    phraseHintOpen: 'Doppeltippen, um diesen Satzteil an die freie Position zu setzen',
    openSlot: 'Position {{position}}: leer',
    removed: 'Entfernt: {{phrase}}',
    allPlaced: 'Alle Satzteile gesetzt. „Reihenfolge prüfen“ steht am Ende.',
    check: 'Reihenfolge prüfen',
  },
  type: {
    watermark: '{{reference}} · beginnt mit „{{word}} …“',
    placeholder: 'Schreib die Passage aus dem Gedächtnis',
    check: 'Prüfen',
  },
  speak: {
    error: 'Das war nicht zu verstehen. Versuch es noch einmal, oder schreib stattdessen.',
    micBusy:
      'Eine andere App verwendet das Mikrofon. Schließe sie und versuch es noch einmal, oder schreib stattdessen.',
    packMissing:
      'Zum Aufsagen braucht dieses Telefon das Offline-Sprachpaket für die Sprache des Verses, damit deine Stimme das Gerät nie verlässt. Lade es und versuch es dann noch einmal – oder schreib stattdessen.',
    packDownload: 'Sprachpaket laden',
    packDownloading:
      'Das Sprachpaket wird geladen. Versuch es in einer Minute noch einmal, oder schreib vorerst.',
    unavailableLanguage:
      'Dieses iPhone kann gesprochene Sprache in der Sprache dieser Übersetzung nicht erkennen, deshalb wird diese Runde geschrieben.',
    unavailableOffline:
      'Dieses iPhone kann diese Sprache nicht offline erkennen, und Meno lässt deine Stimme auf dem Telefon, deshalb wird diese Runde geschrieben.',
    offlineUnsupported:
      'Dieses Telefon kann gesprochene Sprache nicht offline erkennen, und Meno lässt deine Stimme auf dem Gerät. Schreib stattdessen, was du aufsagen würdest.',
    pausedAnnouncement: 'Pausiert. Deine Worte bleiben erhalten – bearbeite sie oder mach weiter.',
    listeningAnnouncement: 'Meno hört zu. Sag auf und tippe dann noch einmal zum Pausieren.',
    speakInstead: 'Lieber sprechen',
    typeInstead: 'Lieber schreiben',
    permissionOff:
      'Meno kann dich nicht hören: Das Mikrofon oder die Spracherkennung ist für Meno ausgeschaltet. Schalte es in den Einstellungen ein, oder schreib diese Runde stattdessen.',
    openSettings: 'Einstellungen öffnen',
    liveTranscript: 'Live-Mitschrift',
    editLabel: 'Was du aufgesagt hast – zum Bearbeiten tippen',
    editHint: 'Tippe die Wörter an, um sie zu korrigieren, oder sag weiter auf.',
    placeholder: 'Sag aus dem Gedächtnis auf – deine Worte erscheinen hier.',
    check: 'Aufsagen prüfen',
    pause: 'Aufsagen pausieren',
    start: 'Aufsagen starten',
    pauseHint: 'Deine Worte bleiben beim Pausieren erhalten',
    startHint: 'Ergänzt, was du bisher gesagt hast',
    micListening: 'Meno hört zu – zum Pausieren tippen',
    micProcessing: 'Wird abgeschlossen …',
    micMore: 'Zum Weitermachen tippen',
    micStart: 'Zum Aufsagen tippen',
  },
  spokenFeedback: {
    missed: 'Ausgelassen: {{words}}.',
    wrong: 'Falsch: {{words}}.',
    wrongSaid: '{{word}}, du hattest {{said}}',
    close: 'Fast: {{words}}.',
    added: 'Hinzugefügt, steht nicht im Vers: {{words}}.',
    allCorrect: 'Jedes Wort richtig.',
  },
} satisfies Catalog<typeof en>;
