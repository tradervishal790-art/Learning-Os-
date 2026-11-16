// ============================================================
// TRANSLATIONS — Learning OS
// Single source of truth for every user-facing string in the app,
// grouped by screen/namespace (landing, demo, onboarding, ...).
// Add a new namespace here whenever a new screen is wired for i18n —
// see LanguageContext.tsx for how `t()` resolves keys against this.
// ============================================================

export type Locale = 'en' | 'hi' | 'hinglish';

export const LOCALES: Locale[] = ['en', 'hi', 'hinglish'];

export interface DemoStep {
  icon: string;
  title: string;
  description: string;
}

export interface DashboardTourStep {
  title: string;
  content: string;
}

export interface TranslationShape {
  landing: {
    getStarted: string;
    dashboard: string;
    demo: string;
    tagline: string;
    /** Four hero words rendered as separate animated spans, in order. */
    heroWords: [string, string, string, string];
  };
  demo: {
    title: string;
    subtitle: string;
    startCta: string;
    dashboardCta: string;
    steps: DemoStep[];
  };
  onboarding: {
    stepTitles: { title: string; subtitle: string }[];
    roles: Record<string, string>;
    goals: Record<string, string>;
    languages: Record<string, string>;
    namePlaceholder: string;
    subjectPlaceholder: string;
    hoursLabel: string;
    hoursHint: string;
    validationMessage: string;
    back: string;
    continue: string;
    start: string;
    stepOf: string; // e.g., "Step {0} of {1}"
  };
  dashboard: {
    sidebar: {
      home: string;
      roadmap: string;
      revision: string;
      notes: string;
      videos: string;
      mentor: string;
      progress: string;
      research: string;
      dictionary: string;
      test: string;
      currentAffairs: string;
    };
    greeting: {
      morning: string;
      afternoon: string;
      evening: string;
      night: string;
    };
    /** DASHBOARD_TOUR's two Onborda tours: dashboard-intro (4 steps) then
     *  video-picker-intro (2 steps) — order matches DASHBOARD_TOUR exactly. */
    tour: {
      dashboardIntro: [DashboardTourStep, DashboardTourStep, DashboardTourStep, DashboardTourStep];
      videoPickerIntro: [DashboardTourStep, DashboardTourStep];
    };
    checklist: {
      heading: string;
      subheading: string;
      steps: [
        { title: string; subtitle: string; cta: string },
        { title: string; subtitle: string; cta: string },
        { title: string; subtitle: string; cta: string },
      ];
    };
    home: {
      /** Home screen ("learning map") copy. Placeholders: {0}, {1}. */
      hub: {
        eyebrow: string; mapTitle: string; noGoal: string; streakChip: string;
        continueEyebrow: string; continueTitle: string; continueWithGoal: string; continueEmpty: string;
        resumeVideo: string; resumeRevision: string; resumeTest: string; resumeCta: string; stoppedAt: string; resumeRevisionDetail: string; resumeTestDetail: string; resumeNote: string; resumeNoteDetail: string;
        progressLabel: string; topicsProgress: string;
        consistencyTitle: string; consistencyRange: string; dayStreakLabel: string; less: string; more: string;
        actions: { revision: string; tests: string; mentor: string; review: string; practice: string; ask: string; dueCount: string };
        nextStep: { label: string; setupProfile: string; chooseGoal: string; overdue: string; due: string; openRoadmap: string };
        space: { eyebrow: string; hint: string; show: string; hide: string; emptyTitle: string; emptyBody: string; restore: string; coreStages: string; nextStep: string; yourNextStep: string; coreStage: string };
        student: string; youAreHere: string; learningGoal: string; startsWithCuriosity: string;
        legend: { student: string; engines: string; actions: string };
        moreMenu: { button: string; searchPlaceholder: string; noMatch: string };
        customize: { button: string; title: string; body: string; close: string; onMap: string; add: string; reset: string; done: string };
        footer: { goalOne: string; goalMany: string; profileReady: string; profileMissing: string };
        engines: Record<'know' | 'plan' | 'learn' | 'retain' | 'prove' | 'research' | 'dictionary' | 'currentAffairs', { title: string; subtitle: string }>;
        tools: Record<'profile' | 'roadmap' | 'videos' | 'notes' | 'mentor' | 'revision' | 'test' | 'progress' | 'research' | 'dictionary' | 'currentAffairs', { label: string; detail: string }>;
      };
      revisionBanner: { overdueTitle: string; dueTitle: string; subtitle: string }; // overdueTitle: "{0} ... {1}", dueTitle: "{0}"
      learnerFallback: string;
      statsCards: {
        goal: string;
        pickTopic: string;
        openRoadmap: string;
        revision: string;
        dueSuffix: string; // "{0} due"
        overdueSuffix: string; // "{0} overdue"
        caughtUp: string;
        streak: string;
        day: string;
        days: string;
        keepGoing: string;
        startToday: string;
      };
      suggestion: { label: string; customCta: string; watchCta: string };
      learningStyleCard: {
        titleReady: string;
        titleNotReady: string;
        subtitleReady: string;
        subtitleNotReady: string;
        detailReady: string;
        retakeCta: string;
        startCta: string;
        analyzeVideosCta: string;
      };
    };
  };
  settingsModal: {
    title: string;
    theme: string;
    nameLabel: string;
    roleLabel: string;
    topicLabel: string;
    topicPlaceholder: string;
    languageLabel: string;
    roadmapSection: {
      label: string;
      hint: string;
      regenerateCta: string;
      regeneratingCta: string;
      successMsg: string;
      errorMsg: string;
    };
    learningProfileSection: {
      label: string;
      hint: string;
      viewCta: string;
      hideCta: string;
      dims: {
        pace: string;
        practical: string;
        structure: string;
        depth: string;
        language: string;
        storytelling: string;
        repetition: string;
        reliability: string;
      };
    };
    saveCta: string;
    deadlineNone: string;
    accountSection: {
      label: string;
      signedInAs: string; // "Signed in as {0}"
      signOutCta: string;
    };
  };
  customPlaylistModal: {
    title: string;
    topicLabel: string;
    topicPlaceholder: string;
    hoursLabel: string;
    deadlineLabel: string;
    quickLabel: string;
    loadingCta: string;
    noProfileHint: string;
    generateCta: string;
    generatingCta: string;
  };
  learningQuiz: {
    assessmentLabel: string;
    quickCheckBadge: string;
    lastOneBadge: string;
    hintText: string;
    honestNote: string;
    questions: { id: string; prompt: string; options: { key: string; text: string }[] }[];
    honestyQuestion: { prompt: string; options: { value: string; label: string }[] };
  };
  blueprintInterview: {
    headerTitle: string;
    progress: { complete: string; analyzing: string; questionOf: string }; // "{0}/{1}"
    backCta: string;
    analyzingText: string;
    resultSection: { mindMapTitle: string; mindScoreLabel: string; reportTitle: string };
    errorRetryCta: string;
    genericError: string;
    doneCta: string;
    dimensionLabels: {
      pace: string;
      practical: string;
      structure: string;
      depth: string;
      language: string;
      storytelling: string;
      repetition: string;
      priorKnowledge: string;
    };
    /** SAFETY: this text IS bundled into the Gemini grading prompt (see
     *  api/blueprint-interview.ts) — translate for exact meaning, never
     *  word-for-word, since Gemini reads the selected option's semantic
     *  intent to score 8 learning dimensions. */
    questions: { id: string; text: string; options: { key: string; text: string }[] }[];
  };
  blueprintVerdicts: {
    pace: { high: string; mid: string; low: string };
    theoryVsPractical: { high: string; mid: string; low: string };
    structureNeed: { high: string; mid: string; low: string };
    depth: { high: string; mid: string; low: string };
    languageComplexity: { high: string; mid: string; low: string };
    storytelling: { high: string; mid: string; low: string };
    repetitionNeed: { high: string; mid: string; low: string };
    priorKnowledgeComfort: { high: string; mid: string; low: string };
  };
  authErrors: {
    sessionExpired: string;
    emailAlreadyInUse: string;
    weakPassword: string;
    invalidEmail: string;
    wrongPassword: string;
    userNotFound: string;
    operationNotAllowed: string;
    unauthorizedDomain: string;
    popupBlocked: string;
    popupClosedByUser: string;
    genericAuthError: string;
  };
  authScreen: {
    signOutBtn: string; // "Sign out ({0})"
    subtitleCreate: string;
    subtitleSignin: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    createAccountCta: string;
    signInCta: string;
    orDivider: string;
    googleCta: string;
    switchToSignin: string;
    switchToCreate: string;
    validationEmailPassword: string;
    validationName: string;
  };
  /** Guest -> account prompt (sign-in modal, locked-page card, header button). */
  authPrompt: {
    signInButton: string;
    guestTitle: string;
    featureTitle: string; // "Sign in to use {0}"
    subtitle: string;
    notNow: string;
    lockedTitle: string;
    lockedBody: string; // "{0} needs a free account..."
    lockedCta: string;
    roadmapPending: string;
    guestBadge: string;
    guestAccountNote: string;
  };
  loadingScreen: { loading: string; slow: string; retry: string };
  caChip: { doneTitle: string; pendingTitle: string; streak: string; cta: string };
  errorBoundary: { title: string; body: string; reloadCta: string; clearDataCta: string; clearWarn: string; saveCopyCta: string; clearConfirmCta: string; cancelCta: string };
  deepDiveChat: {
    badge: string;
    questionOf: string; // "{0} / {1}"
    answerPlaceholder: string;
    submitCta: string;
    nextCta: string;
    processingText: string;
    closeCta: string;
    errors: { noResponse: string; noProfile: string; generic: string };
  };
  /** SAFETY: bundled into the deep-dive Gemini extraction prompt (see
   *  deepDiveScoring.ts buildExtractionPrompt) — the user answers freely
   *  in whatever language they type, so only the question wording needs
   *  faithful translation here. */
  deepDiveQuestions: [string, string, string];
  tasteOnboarding: {
    badge: string;
    formTitle: string;
    formSubtitle: string; // "{0}" = min videos, "{1}" = min duration
    urlPlaceholder: string;
    watchedCheckbox: string;
    linkNotRecognized: string;
    addAnotherCta: string;
    analyzeCta: string; // "Analyze {0} Videos"
    validationHint: string;
    analyzingText: string;
    videoFallbackLabel: string; // "Video {0}"
    doneTitle: string;
    doneSubtitle: string; // "{0}" = count, "{1}" = "" or "s"
    doneCta: string;
    retryCta: string;
    errors: { noneAnalyzed: string };
  };
  revisionTasks: { day1: string; day3: string; day7: string; day15: string; day30: string; day60: string; fallback: string };
  testScreen: {
    title: string;
    subtitle: string;
    list: {
      dailyTitle: string;
      dailyEmpty: string;
      dailyPending: string;
      dailyReady: string;
      dailyDone: string;
      open: string;
      officialTests: string;
      myTests: string;
      createNew: string;
      noTestsYet: string;
      questionsOne: string;
      questionsMany: string;
      minutes: string;
      noTimer: string;
      live: string;
      runLive: string;
      takeTest: string;
      editTest: string;
      deleteTest: string;
      pastAttempts: string;
    };
    instructions: {
      duration: string;
      noLimit: string;
      totalMarks: string;
      mcq: string;
      subjective: string;
      legendTitle: string;
      notVisited: string;
      notAnswered: string;
      answered: string;
      marked: string;
      answeredMarked: string;
      start: string;
      back: string;
    };
    taking: {
      questionOf: string;
      submit: string;
      multipleChoice: string;
      shortAnswer: string;
      marksPlain: string;
      marksNegative: string;
      answerPlaceholder: string;
      clear: string;
      markNext: string;
      saveNext: string;
      previous: string;
      palette: string;
      answeredCount: string;
      statQuestions: string;
      statAnswered: string;
      statMarked: string;
      statSkipped: string;
      paletteAria: string;
      statusAria: {
        notVisited: string;
        notAnswered: string;
        answered: string;
        marked: string;
        answeredMarked: string;
      };
    };
    results: {
      summary: string;
      pendingOne: string;
      pendingMany: string;
      downloadPdf: string;
      backToTests: string;
      questionPrefix: string;
      correctTag: string;
      yourAnswerTag: string;
      yourAnswer: string;
      leftBlank: string;
      modelAnswer: string;
      gotRight: string;
      gotWrong: string;
      why: string;
    };
    confirm: {
      unanswered: string;
      submitNow: string;
      submit: string;
      keepWorking: string;
      deleteMessage: string;
      delete: string;
      cancel: string;
    };
  };
  roadmap: {
    header: { title: string; subtitle: string };
    goalTabs: {
      newGoal: string;
      addGoal: string;
      maxGoalsNote: string; // "{0}" = MAX_ACTIVE_GOALS
      endGoal: string;
    };
    endGoalModal: {
      title: string;
      body: string; // "{0}" = roadmap title
      cancel: string;
      confirm: string;
    };
    stats: { progress: string; done: string; inProgress: string; estTime: string };
    noActiveGoal: string;
    generateForm: {
      label: string;
      placeholder: string;
      generateCta: string;
      generatingCta: string;
      examLabel: string;
      examOptional: string;
      examPlaceholder: string;
      examHint: string;
      weeklyTimeLabel: string;
      weeklyTimeHint: string;
      timeLimitLabel: string;
      deadlineLabel: string;
      generateFailed: string;
      customizeSummary: string;
      customizeOptional: string;
      hoursPerWeek: string; // "{0}" = hours
      hoursMin: string; // "{0}" = hours
      hoursMax: string; // "{0}" = hours
      unitDay: string;
      unitWeek: string;
      unitMonth: string;
    };
    dismissLabel: string;
    examWeightageTitle: string;
    statusLabels: { mastered: string; completed: string; learning: string; locked: string };
    examWeightage: Record<'high' | 'medium' | 'low', string>;
    step: string; // "{0}" = step number
    journey: {
      nextUp: string;
      openStep: string;
      journeyTitle: string;
      completedTitle: string;
      nextUnlocked: string; // "{0}" = next topic title
      allComplete: string;
      showAll: string; // "{0}" = total step count
      showLess: string;
    };
    topicModal: {
      overviewTab: string;
      whyTab: string;
      whatYoullLearn: string;
      bridgeHint: string;
      deepDiveCta: string;
      watchVideosCta: string;
      searchingCta: string;
      savedVideoCta: string;
      markCompleteCta: string;
      challengeTitle: string;
      challengeCta: string;
      whyItems: { learn: string; connect: string; system: string; risk: string };
    };
  };
  revision: {
    header: { title: string; subtitle: string };
    stats: { dueToday: string; overdue: string; mastered: string; retention: string };
    recall: { accuracy: string; trendTitle: string; trendHint: string; noRatings: string; trendTooltip: string; prompt: string; forgot: string; partial: string; remembered: string };
    filters: { all: string; needsReview: string; dueToday: string; overdue: string; upcoming: string; mastered: string };
    difficultyLabels: { easy: string; medium: string; hard: string };
    card: {
      day: string;
      reviewingNow: string;
      retentionLabel: string; // "{0}" = percent
      doneLabel: string;
      doneCta: string;
      reviewNowCta: string;
      reviewingCta: string;
    };
    emptyState: {
      noRevisionTitle: string;
      noRevisionBody: string;
      allCaughtUpTitle: string;
      allCaughtUpBody: string;
      earnedBreakTitle: string;
      earnedBreakBody: string;
      earnedBreakCta: string;
    };
  };
  notebook: {
    loading: string;
    tabNotebook: string;
    tabAi: string;
    ai: Record<string, string>;
    attach: Record<string, string>;
    video: Record<string, string>;
    rsheet: Record<string, string>;
    polish: Record<string, string>;
    safety: Record<string, string>;
    searchPlaceholder: string;
    newNote: string;
    newFolder: string;
    untitled: string;
    folders: string;
    viewAll: string;
    viewFavorites: string;
    viewArchive: string;
    viewTrash: string;
    sortRecent: string;
    sortCreated: string;
    sortTitle: string;
    allTags: string;
    emptyTitle: string;
    emptySubtitle: string;
    emptySearch: string;
    emptyTrash: string;
    emptyArchive: string;
    emptyFavorites: string;
    emptyFolder: string;
    pages: string;
    edited: string;
    rename: string;
    duplicate: string;
    move: string;
    pin: string;
    unpin: string;
    favorite: string;
    unfavorite: string;
    archive: string;
    unarchive: string;
    editTags: string;
    moveToTrash: string;
    restore: string;
    deleteForever: string;
    emptyTrashBtn: string;
    select: string;
    selected: string;
    cancel: string;
    moveHere: string;
    rootFolder: string;
    moveTitle: string;
    newSubfolder: string;
    renameFolder: string;
    deleteFolder: string;
    folderNamePrompt: string;
    renameFolderPrompt: string;
    renamePrompt: string;
    tagsPrompt: string;
    confirmDeleteForever: string;
    confirmEmptyTrash: string;
    confirmDeleteFolderWithNotes: string;
    confirmDeleteFolder: string;
    trashInfo: string;
    undo: string;
    toastTrashed: string;
    toastMoved: string;
    toastArchived: string;
    toastUnarchived: string;
    toastRestored: string;
    toastDuplicated: string;
    toastFolderDeleted: string;
    saving: string;
    saved: string;
    savedLocal: string;
    offline: string;
    saveError: string;
    syncNow: string;
    study: {
      statusNotStarted: string;
      statusLearning: string;
      statusNeedsRevision: string;
      statusMastered: string;
      statusLabel: string;
      confidenceLabel: string;
      confidenceNone: string;
      examDateLabel: string;
      clearDate: string;
      details: string;
      save: string;
      filterAll: string;
      filterExamSoon: string;
      sortExam: string;
      examToday: string;
      examTomorrow: string;
      examInDays: string;
      examPast: string;
      confidenceShort: string;
    };
    pageOps: {
      deleteConfirm: string;
      deleteBtn: string;
      needOnePage: string;
      toastDeleted: string;
      moveUp: string;
      moveDown: string;
      bookmark: string;
      removeBookmark: string;
      pageOf: string;
      duplicatePage: string;
      addPageAfter: string;
      panelTitle: string;
      panelAdd: string;
      template: string;
      paper: string;
      collapsePanel: string;
      expandPanel: string;
      tplBlank: string;
      tplRuled: string;
      tplDotted: string;
      tplGrid: string;
      tplCornell: string;
      tplRuledNarrow: string;
      tplRuledWide: string;
      tplNotebook: string;
      tplGraph: string;
      tplIsometric: string;
      tplMusic: string;
      tplTodo: string;
      newPageTitle: string;
      zoomIn: string;
      zoomOut: string;
      zoomFit: string;
      pagesButton: string;
      closePanel: string;
    };
    ink: {
      modeType: string;
      modePen: string;
      modeHighlighter: string;
      modeLaser: string;
      dockMove: string;
      eyedropper: string;
      editColors: string;
      basicColors: string;
      customColors: string;
      addCustom: string;
      colorOk: string;
      colorCancel: string;
      chRed: string;
      chGreen: string;
      chBlue: string;
      chHue: string;
      chSat: string;
      chVal: string;
      savedColors: string;
      saveColor: string;
      laserPointer: string;
      laserInk: string;
      laserDelay: string;
      laserInkHint: string;
      ocrSolve: string;
      laserHint: string;
      modeEraser: string;
      penBallpoint: string;
      penFountain: string;
      penFelt: string;
      penPencil: string;
      penBrush: string;
      penCalligraphy: string;
      penCalligraphyBrush: string;
      penAirbrush: string;
      penOil: string;
      penCrayon: string;
      penNatural: string;
      penWatercolor: string;
      penFineliner: string;
      penMarker: string;
      penDotted: string;
      penType: string;
      color: string;
      colorAuto: string;
      customColor: string;
      recentColors: string;
      thickness: string;
      smoothing: string;
      favorites: string;
      saveFavorite: string;
      removeFavorite: string;
      fingerDraw: string;
      fingerDrawOn: string;
      fingerDrawOff: string;
      palmRejectOn: string;
      palmRejectOff: string;
      more: string;
      resetPen: string;
      eraserStroke: string;
      eraserArea: string;
      targetAll: string;
      targetInk: string;
      targetHl: string;
      eraserSize: string;
      eraseAll: string;
      eraseAllConfirm: string;
      quickStyles: string;
      snapShapes: string;
      undo: string;
      redo: string;
      modeSelect: string;
      selLasso: string;
      selRect: string;
      selAll: string;
      selHint: string;
      selCount: string;
      selDelete: string;
      selCopy: string;
      selCut: string;
      selPaste: string;
      selDuplicate: string;
      selColor: string;
      selWidth: string;
      selFront: string;
      selBack: string;
      selNeaten: string;
      selNeatNone: string;
      selToText: string;
      shapeSnap: string;
      ocrConsent: string;
      ocrTitle: string;
      ocrLoading: string;
      ocrError: string;
      ocrEmpty: string;
      ocrLowConf: string;
      ocrEdit: string;
      ocrInsert: string;
      ocrInsertDelete: string;
      ocrCancel: string;
    };
    editor: {
      back: string;
      titlePlaceholder: string;
      bodyPlaceholder: string;
      addPage: string;
      pdfOnlyHint: string;
      pageLabel: string;
      loadError: string;
      undo: string;
      redo: string;
      normalText: string;
      heading1: string;
      heading2: string;
      heading3: string;
      bold: string;
      italic: string;
      underline: string;
      strike: string;
      textColor: string;
      resetColor: string;
      highlight: string;
      removeHighlight: string;
      superscript: string;
      subscript: string;
      bulletList: string;
      numberedList: string;
      checklist: string;
      quote: string;
      codeBlock: string;
      inlineCode: string;
      link: string;
      linkPrompt: string;
      fontDefault: string;
      removeLink: string;
      table: string;
      addRow: string;
      addColumn: string;
      deleteRow: string;
      deleteColumn: string;
      deleteTable: string;
      divider: string;
      alignLeft: string;
      alignCenter: string;
      alignRight: string;
      clearFormat: string;
      fontSize: string;
      sizeSmall: string;
      sizeNormal: string;
      sizeLarge: string;
      sizeHuge: string;
      fontFamily: string;
      increaseSize: string;
      decreaseSize: string;
      alignJustify: string;
      find: string;
      findPlaceholder: string;
      replacePlaceholder: string;
      replace: string;
      replaceAll: string;
      noMatches: string;
      matchCount: string;
      next: string;
      prev: string;
      close: string;
      words: string;
      chars: string;
      readTime: string;
      focusMode: string;
      exitFocus: string;
      presentMode: string;
      exitPresent: string;
      readAloud: string;
      stopReading: string;
      shortcuts: string;
      shortcutsTitle: string;
      pageHint: string;
    };
  };
  notes: {
    header: { title: string; subtitle: string };
    topicPlaceholder: string;
    deepDiveCta: string;
    linkPlaceholder: string;
    fromVideoCta: string;
    invalidUrlError: string;
    genericGenerateError: string;
    genericVideoGenerateError: string;
    sections: {
      summary: string;
      myNotes: string;
      coreConcept: string;
      workedExamples: string;
      misconceptions: string;
      realWorldApp: string;
      advanced: string;
      practice: string;
      insights: string;
    };
    sectionUnavailable: string;
    sourceVideoLink: string;
    transcriptSourceNote: string;
    metadataSourceNote: string;
    emptyState: { title: string; subtitle: string };
  };
  videos: {
    header: { title: string; subtitle: string };
    searchPlaceholder: string;
    searchCta: string;
    noResultsYet: string;
    backToVideo: string;
    score: string; // "{0}" = score number
    helpfulCta: string;
    notForMeCta: string;
    nextCta: string;
    loadingNextCta: string;
    watchProgress: { title: string; watched: string; pauses: string; rewinds: string; speed: string; complete: string };
    deepNotesCta: string;
    researchCta: string;
    selectVideoPrompt: string;
    verifiedBadge: string;
    dismissAria: string;
    errors: {
      noMoreVideos: string; // "{0}" = search query
      searchSomethingFirst: string;
      noVideosFound: string;
      searchFailed: string;
    };
  };
  mentor: {
    header: { title: string; subtitle: string };
    welcomeMessage: string;
    suggestedPrompts: [
      { icon: string; label: string; prompt: string },
      { icon: string; label: string; prompt: string },
      { icon: string; label: string; prompt: string },
      { icon: string; label: string; prompt: string },
      { icon: string; label: string; prompt: string },
      { icon: string; label: string; prompt: string },
    ];
    youLabel: string;
    mentorLabel: string;
    inputPlaceholder: string;
    sendCta: string;
    newChat: string;
    history: string;
    historyEmpty: string;
    deleteChat: string;
    deleteConfirm: string;
    deleteCta: string;
    cancelCta: string;
    closeCta: string;
    errors: {
      generic: string; // "{0}" = HTTP status
      noResponse: string;
      truncatedSuffix: string;
      network: string;
    };
  };
  progress: {
    header: { title: string; subtitle: string };
    stats: { completion: string; streak: string; totalStudyTime: string; retention: string };
    completionBar: { topicsDone: string; inProgress: string }; // "{0}/{1}" and "{0}"
    emptyState: { title: string; body: string };
    timeTracking: { title: string; last7Days: string; minutesTitle: string }; // "{0}" = minutes
    masteryHeatmap: { title: string; legendWeak: string; legendOk: string; legendStrong: string; aria: string; estimated: string; observed: string; testAcc: string }; // aria "{0}: {1}%"; observed "{0}" ratings; testAcc "{0}%", "{1}" tests
    retentionDetail: { title: string; dueToday: string; overdue: string; mastered: string };
    weakAreas: { title: string; noneFound: string; progressEstimate: string; recallCount: string }; // recallCount "{0}"
  };
  dictionary: {
    subtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    loading: string;
    loadError: string;
    retry: string;
    recent: string;
    searching: string;
    noEntry: string;
    hindi: string;
    sanskrit: string;
    discoveryTitle: string;
    discoverySubtitle: string;
    surpriseMe: string;
    pronunciation: string;
    explore: string;
    searchError: string;
    meanings: string;
    forms: string;
    suggestionsAria: string;
    noSanskrit: string;
    sanskritSourceApte: string;
    sanskritSourceMonier: string;
    sanskritSourceApprox: string;
  };
  research: {
    header: { title: string; subtitle: string };
    searchPlaceholder: string;
    searchCta: string;
    notGroundedNote: string;
    genericError: string;
    noResults: string;
    mapAria: string;
    embedded: { title: string; hint: string };
    closeAria: string;
    emptyState: { title: string; subtitle: string };
  };
  currentAffairs: {
    title: string;
    subtitle: string;
    today: string;
    loading: string;
    retry: string;
    dayNotAvailable: string;
    tabs: { all: string; national: string; international: string; economy: string; sports: string; scitech: string };
    sourceLabel: string;
    aiNote: string;
    reader: { articleView: string; fallback: string; openOriginal: string; unavailable: string; kicker: string; close: string };
    savedLabel: string;
    noSaved: string;
    genericError: string;
    openingDigest: string;
    read: string;
    readInApp: string;
    save: string;
    removeSaved: string;
  };
  channelDigest: {
    switchNews: string;
    switchChannels: string;
    subtitle: string;
    addPlaceholder: string;
    addButton: string;
    adding: string;
    limitReached: string; // "You can add up to {0} channels."
    noChannels: string;
    removeAria: string; // "Remove {0}"
    dayLabel: string; // "Yesterday ({0}) — every video, 12 AM to 12 AM"
    loading: string;
    retry: string;
    noVideos: string;
    progress: string; // "Covered {0} of {1} videos"
    summarising: string;
    videoFailed: string;
    retryFailed: string; // "Retry {0} failed"
    videosTitle: string;
    noTranscript: string;
    watch: string;
    tabs: { all: string; national: string; international: string; economy: string; sports: string; scitech: string; other: string };
    aiNote: string;
  };
  recallCheck: {
    title: string;
    hint: string;
    placeholder: string;
    doneNext: string;
    skip: string;
  };
  dailyHabit: {
    title: string;
    niceOne: string;
    done: string;
    notToday: string;
  };
  welcomeBack: {
    title: string;
    nextTopic: string;
    noTopic: string;
    startRevision: string;
    openRoadmap: string;
    notNow: string;
  };
  pagePlaceholder: {
    comingSoon: string;
    beta: string;
    active: string;
    underConstruction: string;
    underConstructionBody: string;
  };
  growthEdgesCard: {
    title: string;
    needPersonality: string;
    none: string;
    intro: string;
    evidenceActivity: string;
    evidenceTests: string;
    tryLabel: string;
  };
  reviewSession: {
    inputPlaceholder: string;
    send: string;
    howWell: string;
    tryLater: string;
    done: string;
    quizFailed: string;
    errorPrefix: string;
  };
  shortsBank: {
    title: string;
    back: string;
    inBank: string;
    earnedToday: string;
    skipsToday: string;
    minutes: string;
    totalSkips: string;
    savedTitle: string;
    savedHint: string;
    nothingSaved: string;
    shortFallback: string;
    watch: string;
    remove: string;
    bankEmpty: string;
    paidFromBank: string;
    done: string;
  };
  breakFeed: {
    title: string;
    backToVideo: string;
    loading: string;
    noShorts: string;
    previous: string;
    next: string;
    timeline: string;
    timeUp: string;
    waiting: string;
    spend: string;
    earnMore: string;
  };
  dailyTest: {
    queueHintBefore: string;
    saveBank: string;
    queueHintAfter: string;
    bankFull: string;
    bankSaved: string;
    bankSavedQueued: string;
    processedErr: string;
    processedPartial: string;
    needAnswers: string;
    noneReady: string;
    prepareFailed: string;
    restored: string;
    badBackup: string;
    confirmReset: string;
    backToTests: string;
    title: string;
    intro: string;
    startTitle: string;
    startBody: string;
    addQuestions: string;
    doneTitle: string;
    doneBody: string;
    statusMissed: string;
    statusReady: string;
    statusPrepare: string;
    statusToday: string;
    pendingLine: string;
    minutesSuffix: string;
    noTimer: string;
    sameQuestions: string;
    readyLine: string;
    upTo: string;
    preparing: string;
    startToday: string;
    settings: string;
    perDay: string;
    minPerQ: string;
    settingsNote: string;
    progress: string;
    progressLine1: string;
    progressLine2: string;
    wrongLine: string;
    editBank: string;
    backup: string;
    restore: string;
    reset: string;
    footerBefore: string;
    footerMid: string;
    footerAfter: string;
  };
  testBuilder: {
    errTitle: string;
    errTopic: string;
    errNoQuestions: string;
    errEmpty: string;
    errOptions: string;
    errCorrect: string;
    errModel: string;
    titleLabel: string;
    titlePlaceholder: string;
    durationLabel: string;
    topicLabel: string;
    topicPlaceholder: string;
    addMcq: string;
    addSubjective: string;
    bulkImport: string;
    saveBank: string;
    saveChanges: string;
    saveTest: string;
    cancel: string;
    closeBulk: string;
    bulkHintBefore: string;
    bulkHintAfter: string;
    hideExample: string;
    showExample: string;
    bulkPlaceholder: string;
    importQuestions: string;
    mcq: string;
    subjective: string;
    moveUp: string;
    moveDown: string;
    removeQuestion: string;
    questionPlaceholder: string;
    optionsHint: string;
    setCorrectAria: string;
    correct: string;
    setCorrect: string;
    optionAria: string;
    optionPlaceholder: string;
    removeOptionAria: string;
    addOption: string;
    radioHint: string;
    modelAnswerPlaceholder: string;
    explanationPlaceholder: string;
    marks: string;
    negativeMarks: string;
  };
  liveJoin: {
    errNotAllowed: string;
    errOtherDevice: string;
    errJoin: string;
    errName: string;
    errPhone: string;
    errStart: string;
    unanswered: string;
    submitNow: string;
    loading: string;
    notFound: string;
    checkCode: string;
    noCode: string;
    submitted: string;
    alreadyRecorded: string;
    recorded: string;
    rankingNote: string;
    makeOwn: string;
    alreadyEnded: string;
    liveTest: string;
    questionsCount: string;
    questionsMinutes: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    joining: string;
    joinTest: string;
    hostClosed: string;
    ready: string;
    timerStarts: string;
    noTimer: string;
    onlyOnce: string;
    keepOpen: string;
    starting: string;
    startTest: string;
    hostEnded: string;
    loadingTest: string;
    sending: string;
    sendFailed: string;
    retry: string;
    submit: string;
    keepWorking: string;
  };
  liveHost: {
    errKey: string;
    errCreate: string;
    errEnd: string;
    confirmTaking: string;
    confirmNotTaken: string;
    confirmEnd: string;
    back: string;
    title: string;
    intro: string;
    loading: string;
    loadingSession: string;
    willUse: string;
    timerAll: string;
    noTimerEnd: string;
    leftOut: string;
    creating: string;
    create: string;
    noGradable: string;
    live: string;
    joinCode: string;
    copyCode: string;
    joinLink: string;
    copyLink: string;
    timerEach: string;
    noTimerEach: string;
    onList: string;
    takingNow: string;
    submitted: string;
    endShow: string;
    calculating: string;
    enrolled: string;
    topScore: string;
    downloadPdf: string;
    rank: string;
    name: string;
    phone: string;
    marks: string;
    time: string;
    notSubmitted: string;
    newSession: string;
    noValid: string;
    typeFirst: string;
    added: string;
    addedInvalid: string;
    errSaveNumbers: string;
    allowedTitle: string;
    allowedHint: string;
    numbersPlaceholder: string;
    adding: string;
    addNumbers: string;
    statusSubmitted: string;
    statusJoined: string;
    statusNotJoined: string;
    unlockTitle: string;
    removeTitle: string;
  };
  focusPlayer: {
    errLoad: string;
    errNone: string;
    errGeneric: string;
    skippedEarn: string;
    skippedFull: string;
    breakTitle: string;
    breakBody: string;
    startShorts: string;
    skip: string;
    approaching: string;
    back: string;
    timelineLoading: string;
    timelineNone: string;
    reason: string;
    nowTeaching: string;
    addNote: string;
    hideConcepts: string;
    allConcepts: string;
    addAll: string;
    myNotes: string;
    addTime: string;
    notesPlaceholder: string;
    savedAuto: string;
    title: string;
    subtitle: string;
    close: string;
    topicPlaceholder: string;
    langAny: string;
    langHi: string;
    langEn: string;
    finding: string;
    showMe: string;
    yourBank: string;
    minutes: string;
    skippedToday: string;
    savedOpen: string;
    locked: string;
    lockedNote: string;
    breakEvery: string;
    noBreaks: string;
    minOfFocus: string;
    eachBreak: string;
    chooseOnce: string;
    pickAtLeast: string;
    pickUpTo: string;
    pickN: string;
  };
}

export const translations: Record<Locale, TranslationShape> = {
  en: {
    landing: {
      getStarted: 'Get Started',
      dashboard: 'Dashboard',
      demo: 'Demo',
      tagline: 'A learning system that adapts to your mind — not the other way around.',
      heroWords: ['Learn', 'How', 'You', 'Think'],
    },
    demo: {
      title: 'How It Works',
      subtitle: 'Everything Learning OS does, in one walkthrough',
      startCta: 'Start →',
      dashboardCta: 'Dashboard →',
      steps: [
        {
          icon: '',
          title: '1. Tell us who you are',
          description:
            'A short onboarding captures your role, goal, preferred language, and your name.',
        },
        {
          icon: '',
          title: '2. Get a personalized roadmap',
          description:
            'Instead of a generic course list, you get a topic sequence built around your goal — with a "WHY layer" explaining why each topic matters, and exam-weightage badges when you\'re prepping for something specific like JEE or board exams.',
        },
        {
          icon: '',
          title: '3. Video Intel',
          description:
            'Pick from curated videos per topic or lock in your own. Deep Notes analyzes the transcript into a structured, section-by-section breakdown so you don\'t have to re-watch to remember what mattered.',
        },
        {
          icon: '',
          title: '4. Notes',
          description:
            'Auto-generated notes from what you actually watched — human-style writing, not a wall of AI bullet points.',
        },
        {
          icon: '',
          title: '5. Revision Engine',
          description:
            'Spaced repetition on a proven schedule (Day 1, 3, 7, 15, 30, 60) so what you learn actually sticks instead of fading in a week.',
        },
        {
          icon: '',
          title: '6. AI Mentor',
          description:
            'Stuck on something? Chat with a mentor that explains in a respectful, patient tone and adapts to how you talk.',
        },
        {
          icon: '',
          title: '7. Research',
          description:
            'Go deeper on any topic with an AI-assisted research and deep-dive tool when the roadmap isn\'t enough.',
        },
        {
          icon: '',
          title: '8. Progress',
          description:
            'Real numbers from your real activity — completion %, streak, study time, retention, and a mastery heatmap that shows exactly where you\'re weak.',
        },
        {
          icon: '',
          title: '9. Test',
          description:
            'NTA/JEE-style exam mode with a timer and question palette. Build tests by hand, bulk-paste questions, or import from photos/PDFs of your textbook — AI is used only to read the photos/PDFs.',
        },
        {
          icon: '',
          title: '10. Dictionary',
          description:
            'Instant word lookup with pronunciation, built right into the app so you never have to leave to check a meaning.',
        },
      ],
    },
    onboarding: {
      stepTitles: [
        { title: 'Who are you?', subtitle: 'Pick one' },
        { title: 'Your goal?', subtitle: 'Pick one' },
        { title: 'Language', subtitle: 'Pick one' },
        { title: 'What do you want to learn?', subtitle: 'Enter a subject or skill' },
        { title: 'Your weekly study time', subtitle: 'Choose a realistic number of hours' },
        { title: 'Your name', subtitle: 'Type it' },
      ],
      roles: {
        student: 'Student',
        developer: 'Developer',
        researcher: 'Researcher',
        business: 'Business',
        exam: 'Competitive Exam',
        creator: 'Creator',
      },
      goals: {
        job: 'Get a Job',
        skill: 'Learn a Skill',
        research: 'Research',
        startup: 'Build a Startup',
        curiosity: 'Curiosity',
        mastery: 'Mastery',
        teaching: 'Teaching',
      },
      languages: {
        hindi: 'Hindi',
        english: 'English',
        hinglish: 'Hinglish',
        any: 'No Preference',
      },
      namePlaceholder: 'Type your name',
      subjectPlaceholder: 'e.g. Excel, React, spoken English, Physics',
      hoursLabel: 'Hours per week',
      hoursHint: 'You can change this later in your roadmap.',
      validationMessage: 'Please complete this step before continuing.',
      back: '← Back',
      continue: 'Continue →',
      start: 'Start →',
      stepOf: 'Step {0} of {1}',
    },
    dashboard: {
      sidebar: {
        home: 'Home',
        roadmap: 'Roadmap',
        revision: 'Revision',
        notes: 'Notes',
        videos: 'Videos',
        mentor: 'Mentor',
        progress: 'Progress',
        research: 'Research',
        dictionary: 'Dictionary',
        test: 'Test',
        currentAffairs: 'Current Affairs',
      },
      greeting: {
        morning: 'Good Morning',
        afternoon: 'Good Afternoon',
        evening: 'Good Evening',
        night: 'Good Night',
      },
      tour: {
        dashboardIntro: [
          {
            title: 'Roadmap',
            content: 'Your topics are ordered here — foundation-first. Following this order works best.',
          },
          {
            title: 'Revision',
            content: 'Topics that are due for revision show up here.',
          },
          {
            title: 'Progress',
            content: 'Track your streak and overall progress here.',
          },
          {
            title: 'Settings',
            content: 'Change your profile and preferences from here.',
          },
        ],
        videoPickerIntro: [
          {
            title: 'These 3 videos — same topic',
            content:
              'All three videos teach the same concept, just in a different teaching style (pace, examples, structure). Pick whichever one suits you best — you don\u2019t need to watch all three.',
          },
          {
            title: 'Different style, same concept',
            content: 'This is the second option — try it if the first one didn\u2019t suit you. Same content, different presentation.',
          },
        ],
      },
      checklist: {
        heading: 'Get Started',
        subheading: 'Follow these 3 steps in order for the best result',
        steps: [
          {
            title: 'Set your learning style',
            subtitle: 'A short AI interview — you\u2019ll get better video matches',
            cta: 'Start',
          },
          {
            title: 'Build your roadmap',
            subtitle: 'The right order for topics — what to learn first',
            cta: 'Generate',
          },
          {
            title: 'Watch your first video',
            subtitle: 'Start with the first topic on your roadmap',
            cta: 'Watch',
          },
        ],
      },
      home: {
        revisionBanner: {
          overdueTitle: '{0} topics need revision — {1} overdue!',
          dueTitle: '{0} topics to revise today',
          subtitle: "Don't forget — do it now",
        },
        hub: {
          eyebrow: 'Personal learning network',
          mapTitle: 'Your learning map',
          noGoal: 'Choose a learning goal',
          streakChip: '{0} day streak',
          continueEyebrow: 'Pick up where you left off',
          continueTitle: 'Continue learning',
          continueWithGoal: 'Continue with {0}',
          continueEmpty: 'Choose a goal and build your first learning path',
          resumeVideo: 'Resume video',
          resumeRevision: 'Resume revision',
          resumeTest: 'Resume test',
          resumeCta: 'Resume',
          stoppedAt: 'Stopped at {0}',
          resumeRevisionDetail: 'Same card, right where you left',
          resumeTestDetail: 'Your answers are saved',
          resumeNote: 'Resume note',
          resumeNoteDetail: 'Same note, right where you left',
          progressLabel: 'Roadmap progress',
          topicsProgress: '{0} of {1} topics',
          consistencyTitle: 'Consistency',
          consistencyRange: 'Last {0} weeks',
          dayStreakLabel: 'day streak',
          less: 'Less',
          more: 'More',
          actions: { revision: 'Revision', tests: 'Tests', mentor: 'AI Mentor', review: 'Review', practice: 'Practice', ask: 'Ask', dueCount: '{0} due' },
          nextStep: { label: 'Suggested next step', setupProfile: 'Set up your learning profile', chooseGoal: 'Choose a learning goal', overdue: '{0} overdue topics to revise', due: '{0} topics ready for revision', openRoadmap: 'Open your learning roadmap' },
          space: { eyebrow: 'Your learning space', hint: 'Your complete learning journey', show: 'Explore learning map', hide: 'Hide learning map', emptyTitle: 'Your map is empty', emptyBody: 'Restore the learning engines to continue.', restore: 'Restore learning engines', coreStages: '5 core stages', nextStep: 'Next step', yourNextStep: 'Your next step', coreStage: 'Core stage' },
          student: 'Student',
          youAreHere: 'You are here',
          learningGoal: 'Learning {0}',
          startsWithCuriosity: 'Starts with curiosity',
          legend: { student: 'Student', engines: 'Learning engines', actions: 'Actions' },
          moreMenu: { button: 'More', searchPlaceholder: 'Search personal tools...', noMatch: 'No matching personal tools found.' },
          customize: { button: 'Customize map', title: 'Customize your learning map', body: 'Keep the engines you use most. Your map saves locally and syncs when available.', close: 'Close', onMap: 'On map', add: 'Add', reset: 'Reset default', done: 'Done' },
          footer: { goalOne: '{0} active goal', goalMany: '{0} active goals', profileReady: 'Profile ready', profileMissing: 'Profile not set up' },
          engines: {
            know: { title: 'Know Me', subtitle: 'Understand how you learn' },
            plan: { title: 'Plan', subtitle: 'Build a clear direction' },
            learn: { title: 'Learn', subtitle: 'Turn plans into progress' },
            retain: { title: 'Retain', subtitle: 'Make learning last' },
            prove: { title: 'Prove', subtitle: 'See what you can do' },
            research: { title: 'Research', subtitle: 'Explore new ideas' },
            dictionary: { title: 'Dictionary', subtitle: 'Look up concepts' },
            currentAffairs: { title: 'Current Affairs', subtitle: 'Stay informed' },
          },
          tools: {
            profile: { label: 'Mind blueprint', detail: 'Learning profile' },
            roadmap: { label: 'Learning roadmap', detail: 'Your next topics' },
            videos: { label: 'Video intelligence', detail: 'Learn with focus' },
            notes: { label: 'Notes workspace', detail: 'Capture your thinking' },
            mentor: { label: 'AI Mentor', detail: 'Ask and explore' },
            revision: { label: 'Revision room', detail: 'Recall and review' },
            test: { label: 'Tests and practice', detail: 'Check understanding' },
            progress: { label: 'Growth and progress', detail: 'See your progress' },
            research: { label: 'Research workspace', detail: 'Explore ideas and sources' },
            dictionary: { label: 'Open dictionary', detail: 'Find meanings and concepts' },
            currentAffairs: { label: 'Current affairs', detail: 'Read latest updates' },
          },
        },
        learnerFallback: 'Learner',
        statsCards: {
          goal: 'Goal',
          pickTopic: 'Pick a topic',
          openRoadmap: 'Open roadmap',
          revision: 'Revision',
          dueSuffix: '{0} due',
          overdueSuffix: '{0} overdue',
          caughtUp: 'Caught up',
          streak: 'Streak',
          day: 'day',
          days: 'days',
          keepGoing: 'Keep going',
          startToday: 'Start today',
        },
        suggestion: { label: 'Suggestion', customCta: 'Custom', watchCta: 'Watch' },
        learningStyleCard: {
          titleReady: 'Learning Style',
          titleNotReady: 'Find Your Style',
          subtitleReady: 'Profile ready — full report is in Settings',
          subtitleNotReady: 'Short quiz for better matches',
          detailReady:
            '8 learning dimensions set — pace, depth, structure and more. See the full breakdown in Settings → "Learning Profile Report".',
          retakeCta: 'Retake Blueprint Interview',
          startCta: 'Start Blueprint Interview',
          analyzeVideosCta: "Analyze Videos I've Watched",
        },
      },
    },
    settingsModal: {
      title: 'Settings',
      theme: 'Theme',
      nameLabel: 'Name',
      roleLabel: 'Role',
      topicLabel: 'Subject / Topic',
      topicPlaceholder: 'What do you want to learn?',
      languageLabel: 'Language',
      roadmapSection: {
        label: 'Roadmap',
        hint: "The roadmap is generated once. If topics feel too broad or you've changed your learning style, regenerate it.",
        regenerateCta: 'Regenerate Roadmap',
        regeneratingCta: 'Regenerating...',
        successMsg: 'New roadmap generated.',
        errorMsg: 'Something went wrong, try again.',
      },
      learningProfileSection: {
        label: 'Learning Profile Report',
        hint: 'This only shows when requested — the home page just has a short summary.',
        viewCta: 'View Full Report',
        hideCta: 'Hide Report',
        dims: {
          pace: 'Pace',
          practical: 'Practical',
          structure: 'Structure',
          depth: 'Depth',
          language: 'Language',
          storytelling: 'Storytelling',
          repetition: 'Repetition',
          reliability: 'Reliability',
        },
      },
      saveCta: 'Save',
      deadlineNone: 'None',
      accountSection: {
        label: 'Account',
        signedInAs: 'Signed in as {0}',
        signOutCta: 'Sign Out',
      },
    },
    customPlaylistModal: {
      title: 'Custom Playlist',
      topicLabel: 'Topic',
      topicPlaceholder: 'e.g., Django basics',
      hoursLabel: 'Hours / week',
      deadlineLabel: 'Deadline',
      quickLabel: 'Quick:',
      loadingCta: 'Finding videos...',
      noProfileHint: 'Complete the quiz first for better matches',
      generateCta: 'Generate',
      generatingCta: 'Generating...',
    },
    learningQuiz: {
      assessmentLabel: 'Learning Style Assessment',
      quickCheckBadge: 'Quick check',
      lastOneBadge: 'Last one',
      hintText: 'Answer honestly — this shapes which videos we pick for you.',
      honestNote: 'No answer is wrong — just be honest.',
      questions: [
        {
          id: 'q1_pace',
          prompt: 'You need to learn a new topic in one hour for an exam. Which video would you pick?',
          options: [
            { key: 'A', text: 'A medium-length video that gives some context, then the core points' },
            { key: 'B', text: "A detailed 45-min video — explains everything, but you might not get time to finish it" },
            { key: 'C', text: "A fast 15-min video — straight to the core points, but no clarity if a doubt comes up" },
            { key: 'D', text: 'A short written summary instead of a video — quick to finish' },
          ],
        },
        {
          id: 'q2_theory_practical',
          prompt: 'Which teacher would you pick to learn a new concept?',
          options: [
            { key: 'A', text: 'A bit of theory, then straight into an example — a mix of both' },
            { key: 'B', text: 'Gives you the formula/method directly — you start working right away, figure out the "why" yourself' },
            { key: 'C', text: 'Explains the full "why" first — you\u2019ll feel confident, but it\u2019ll take longer to start' },
            { key: 'D', text: 'Only gives practice problems, no explanation — learn by trial and error' },
          ],
        },
        {
          id: 'q3_structure',
          prompt: 'You need to pick content for a group study session.',
          options: [
            { key: 'A', text: 'A fixed-order playlist — everyone follows the same sequence, no flexibility' },
            { key: 'B', text: 'A loose roadmap — the topic order is somewhat flexible' },
            { key: 'C', text: 'Just a playlist — watch whatever looks interesting first, no fixed order' },
            { key: 'D', text: 'Nothing organized at all — wherever curiosity takes you' },
          ],
        },
        {
          id: 'q4_language',
          prompt: 'Two teachers are available for the same topic.',
          options: [
            { key: 'A', text: 'Completely simple, everyday language — no technical terms' },
            { key: 'B', text: 'Technical/precise language — exact, but takes extra effort to follow' },
            { key: 'C', text: 'Simple language, but occasionally a technical term comes up (explained)' },
            { key: 'D', text: 'Jargon-heavy, professional/industry language, with less explanation' },
          ],
        },
        {
          id: 'q5_repetition',
          prompt: 'Choose a revision strategy before an exam.',
          options: [
            { key: 'A', text: "Never touch a topic again once you've seen it, unless there's a specific doubt" },
            { key: 'B', text: "Fewer new topics — revise what you've seen 2-3 times to lock it in" },
            { key: 'C', text: "Cover more new topics — don't repeat what you've already seen once" },
            { key: 'D', text: 'Revise every topic many times, even if it means missing new topics' },
          ],
        },
        {
          id: 'q6_depth',
          prompt: 'You\u2019ve understood "what" to do for a concept. The teacher asks — move on, or go into the "why" part first?',
          options: [
            { key: 'A', text: 'See a bit of the "why", then move on' },
            { key: 'B', text: 'Move on — it\u2019s working, look at "why" later' },
            { key: 'C', text: "Don't want to move on until the root cause is understood" },
            { key: 'D', text: 'Not interested in "why", just want the result quickly' },
          ],
        },
        {
          id: 'q7_storytelling',
          prompt: 'A concept can be explained in two ways.',
          options: [
            { key: 'A', text: 'Through a story/case-study — the concept reveals itself gradually' },
            { key: 'B', text: 'With a short real-life example, straight to the point' },
            { key: 'C', text: 'With an analogy/story that also has an emotional connection' },
            { key: 'D', text: 'Straight to the definition and formula — direct, no extra talk' },
          ],
        },
        {
          id: 'q8_prior_knowledge',
          prompt: 'You\u2019re starting a completely new subject you know nothing about.',
          options: [
            { key: 'A', text: 'I need a bit of basic background first — not completely from zero' },
            { key: 'B', text: 'I usually already know something related that I can connect it to' },
            { key: 'C', text: 'Starting from zero feels comfortable — no rush' },
            { key: 'D', text: 'There\u2019s usually some overlap with prior knowledge, even in new subjects' },
          ],
        },
        {
          id: 'q9_pace_check',
          prompt: 'Two online courses are available for the same topic — both give the same result.',
          options: [
            { key: 'A', text: 'Course B — 2 months, thorough — being thorough matters more' },
            { key: 'B', text: 'Course A — 2 weeks, fast — need to finish it quickly' },
            { key: 'C', text: 'Want something in between — not too fast, not too slow' },
            { key: 'D', text: 'Either works, as long as the content is good' },
          ],
        },
        {
          id: 'q10_repetition_check',
          prompt: 'You got a quiz question wrong on a concept you thought you had "understood".',
          options: [
            { key: 'A', text: 'Need to stop and go through the whole concept again' },
            { key: 'B', text: 'It was just one mistake, moving on' },
            { key: 'C', text: 'Will only revisit that specific part, not the whole thing' },
            { key: 'D', text: "Will ask someone, won't go back and review it myself" },
          ],
        },
        {
          id: 'q11_language_check',
          prompt: 'While reading an article, a new technical term comes up whose meaning can be guessed from context.',
          options: [
            { key: 'A', text: 'Think a bit and guess, then try to confirm it' },
            { key: 'B', text: 'Guess and move on — flow matters' },
            { key: 'C', text: 'Stop and look up the exact meaning first' },
            { key: 'D', text: 'Skip that article, look for another source' },
          ],
        },
      ],
      honestyQuestion: {
        prompt: 'While filling out this quiz, did you think about "which answer will make me look like a more serious/advanced learner"?',
        options: [
          { value: 'A', label: 'No, I chose whatever I actually felt' },
          { value: 'B', label: 'Thought about it a little, but was mostly honest' },
          { value: 'C', label: 'Yes, it was somewhat on my mind' },
          { value: 'D', label: "Don't want to answer" },
        ],
      },
    },
    blueprintInterview: {
      headerTitle: 'AI Blueprint Interview',
      progress: { complete: 'Complete!', analyzing: 'Analyzing your answers...', questionOf: 'Question {0} / {1}' },
      backCta: '← Previous question',
      analyzingText: 'Deeply analyzing your answers...',
      resultSection: {
        mindMapTitle: 'Your Mind Map',
        mindScoreLabel: 'Mind Score',
        reportTitle: 'Your Learning Blueprint',
      },
      errorRetryCta: 'Try again',
      genericError: 'Analysis failed.',
      doneCta: 'Done',
      dimensionLabels: {
        pace: 'Pace',
        practical: 'Practical',
        structure: 'Structure',
        depth: 'Depth',
        language: 'Language',
        storytelling: 'Storytelling',
        repetition: 'Repetition',
        priorKnowledge: 'Prior Knowledge',
      },
      questions: [
        {
          id: 'q1',
          text: 'You need to learn a completely new skill — what do you naturally do first?',
          options: [
            { key: 'A', text: 'I look for the best video or resource — a visual explanation makes it click right away' },
            { key: 'B', text: 'I dive straight into a small task — things become clear as I do it' },
            { key: 'C', text: 'I understand the full structure first — moving systematically feels better' },
            { key: 'D', text: "I talk to someone experienced — what you learn from real experience isn't in books" },
          ],
        },
        {
          id: 'q2',
          text: "Despite a lot of effort, the result wasn't what you expected — what do you do?",
          options: [
            { key: 'A', text: 'I analyze deeply — I look for the exact point where something was missed' },
            { key: 'B', text: 'I take a bit of space — coming back with a clear mind is more effective' },
            { key: 'C', text: 'I immediately try a different approach — keeping momentum matters' },
            { key: 'D', text: 'I talk to someone I trust — an outside perspective helps' },
          ],
        },
        {
          id: 'q3',
          text: "While studying a topic, you come across something that won't be directly useful — what do you do?",
          options: [
            { key: 'A', text: "I stop and understand it — moving ahead with incomplete understanding doesn't suit me" },
            { key: 'B', text: "I note it down — I'll come back to it when it's relevant" },
            { key: 'C', text: 'I start exploring it more deeply — curiosity takes me there' },
            { key: 'D', text: "I keep the focus on the goal — whatever's directly useful comes first" },
          ],
        },
        {
          id: 'q4',
          text: 'You need to make an important decision and the information is incomplete — you?',
          options: [
            { key: 'A', text: 'I gather more data first — an informed decision is better' },
            { key: 'B', text: 'I look at past patterns — what similar situations suggested' },
            { key: 'C', text: 'I decide with the best available information — the perfect moment never comes' },
            { key: 'D', text: "I get a trusted person's perspective — it covers my blind spots" },
          ],
        },
        {
          id: 'q5',
          text: "You can't understand a complex concept — which approach works for you?",
          options: [
            { key: 'A', text: 'I connect it to real life — "it\u2019s just like..." makes things click' },
            { key: 'B', text: 'I make a visual flow — seeing it as a diagram makes it clear' },
            { key: 'C', text: 'I experiment myself — the theory settles in after being hands-on' },
            { key: 'D', text: 'I read it multiple times — repetition brings deep clarity' },
          ],
        },
        {
          id: 'q6',
          text: "You're studying a deep topic for 2 hours — what naturally happens after 45 minutes?",
          options: [
            { key: 'A', text: "I'm in the flow — staying focused comes naturally, I lose track of time" },
            { key: 'B', text: 'I take a short mental break — I come back recharged, productivity stays better' },
            { key: 'C', text: 'I switch topics — variety keeps my energy up' },
            { key: 'D', text: "I've already made good progress — I work at an efficient pace" },
          ],
        },
        {
          id: 'q7',
          text: "What's the ideal format for learning something new, for you?",
          options: [
            { key: 'A', text: 'Focused short videos — concise, to the point, respects my time' },
            { key: 'B', text: 'A detailed, comprehensive video — getting the full picture in one place feels better' },
            { key: 'C', text: 'Written content — reading at my own pace is more effective for me' },
            { key: 'D', text: 'Project-based learning — learning by building directly feels natural' },
          ],
        },
        {
          id: 'q8',
          text: 'A teacher in a video uses technical jargon without explaining it — what do you do?',
          options: [
            {
              key: 'A',
              text: "I immediately pause and look up the word's meaning — moving ahead without understanding doesn't feel right",
            },
            { key: 'B', text: "I figure out the meaning from context and keep going — jargon isn't a problem" },
            { key: 'C', text: 'I find a simpler resource that explains it in easy language' },
            { key: 'D', text: 'I note down those words and clarify all of them together later' },
          ],
        },
        {
          id: 'q9',
          text: 'Someone explained a new concept to you through a real-life story or analogy — how does that feel?',
          options: [
            { key: 'A', text: 'Very helpful — the story makes the concept stick forever' },
            { key: 'B', text: 'Somewhat helpful, but I prefer a direct technical/clear definition' },
            { key: 'C', text: "Depends — it only helps if the story is genuinely relevant, otherwise it feels like a waste of time" },
            { key: 'D', text: 'The story stays in memory but not the actual concept — so I avoid these' },
          ],
        },
        {
          id: 'q10',
          text: 'A week after learning a difficult concept, how often do you naturally revise it?',
          options: [
            { key: 'A', text: "Once I've understood it well, I don't need to revisit it" },
            { key: 'B', text: 'I definitely revise 2-3 times, only then confidence comes' },
            { key: 'C', text: 'I only revise when I actually need to use it, otherwise not' },
            { key: 'D', text: 'I make notes and glance at them from time to time' },
          ],
        },
        {
          id: 'q11',
          text: "When starting a new topic, if it's related to something you already know — what do you do?",
          options: [
            { key: 'A', text: 'I connect it right away — "this is just like that" — makes the new thing easier to learn' },
            { key: 'B', text: 'I set aside the old knowledge and start completely fresh, to avoid confusion' },
            { key: 'C', text: "I connect a little but don't depend on it too much — case by case" },
            { key: 'D', text: "I need to revise the old concept first, otherwise the new one doesn't make sense" },
          ],
        },
      ],
    },
    blueprintVerdicts: {
      pace: {
        high: "You're a fast-paced learner — you skim long content and grasp the essence quickly.",
        mid: 'Your pace is balanced — not too slow, not too fast.',
        low: 'You need thorough, slow-paced content — things get missed when rushed.',
      },
      theoryVsPractical: {
        high: 'You learn hands-on — doing first, then understanding, is your style.',
        mid: 'A mix of theory and practical works for you.',
        low: 'You need solid theory first — confidence in practice comes only after that.',
      },
      structureNeed: {
        high: 'You need clear, step-by-step structure — flexible/random content confuses you.',
        mid: "A bit of structure helps, but full rigidity isn't necessary.",
        low: "You're a flexible learner — you don't need much structure.",
      },
      depth: {
        high: "You like getting to the root cause — surface-level explanations don't satisfy you.",
        mid: 'You go into depth when needed, not always.',
        low: 'Surface-level understanding is enough for you — deep-diving slows your pace.',
      },
      languageComplexity: {
        high: "Technical jargon isn't a problem for you — you're comfortable with complex vocabulary.",
        mid: 'Some jargon is fine, but too much technical language can confuse you.',
        low: 'You need things explained in simple, everyday language — you keep your distance from jargon.',
      },
      storytelling: {
        high: 'Real-life stories and analogies make concepts stick permanently in your mind.',
        mid: "Stories help, but aren't necessary everywhere.",
        low: 'You prefer direct, to-the-point explanations — stories can distract you.',
      },
      repetitionNeed: {
        high: "You need multiple revisions for deep clarity — reading once isn't enough.",
        mid: "A bit of revision helps, but you don't need much.",
        low: 'Once you understand something, you rarely need to revise it again.',
      },
      priorKnowledgeComfort: {
        high: 'You learn quickly by connecting new topics to what you already know.',
        mid: 'You sometimes connect to prior knowledge, not always.',
        low: "You prefer a fresh start — connecting to prior knowledge doesn't feel necessary to you.",
      },
    },
    authErrors: {
      sessionExpired: "Couldn't find your session, please sign in again.",
      emailAlreadyInUse: 'This email is already registered — please sign in.',
      weakPassword: 'Password must be at least 6 characters.',
      invalidEmail: "That email isn't in a valid format.",
      wrongPassword: 'Incorrect password.',
      userNotFound: "This email isn't registered.",
      operationNotAllowed: "Email/Password sign-in isn't enabled in the Firebase Console.",
      unauthorizedDomain: "This website domain isn't authorized in the Firebase Console.",
      popupBlocked: 'Your browser blocked the popup — allow popups and try again.',
      popupClosedByUser: 'The Google popup was closed before sign-in completed.',
      genericAuthError: 'Something went wrong, please try again.',
    },
    authScreen: {
      signOutBtn: 'Sign out ({0})',
      subtitleCreate: 'Create a new account',
      subtitleSignin: 'Sign in to your account',
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
      passwordPlaceholder: 'Password',
      createAccountCta: 'Create Account',
      signInCta: 'Sign In',
      orDivider: 'OR',
      googleCta: 'Continue with Google',
      switchToSignin: 'Already have an account? Sign in',
      switchToCreate: 'New user? Create an account',
      validationEmailPassword: 'Enter a valid email and a password of at least 6 characters.',
      validationName: 'Enter your name.',
    },
    authPrompt: {
      signInButton: 'Sign in',
      guestTitle: 'Create your free account',
      featureTitle: 'Sign in to use {0}',
      subtitle: 'It takes a few seconds. Everything you did as a guest is kept.',
      notNow: 'Not now',
      lockedTitle: 'Sign in to continue',
      lockedBody: '{0} needs a free account. Your Mind Blueprint, video searches and everything else you did as a guest will be kept.',
      lockedCta: 'Sign in or create account',
      roadmapPending: 'Your roadmap will be created as soon as you sign in.',
      guestBadge: 'Guest',
      guestAccountNote: "You're using Learning OS as a guest. Sign in to unlock roadmap, notes, tests, mentor and more.",
    },
    loadingScreen: {
      loading: 'Loading...',
      slow: 'This is taking longer than usual. Please check your internet connection.',
      retry: 'Try again',
    },
    caChip: {
      doneTitle: "Today's Current Affairs done — {0}/{1}",
      pendingTitle: "Today's Current Affairs is ready",
      streak: '{0}-day streak',
      cta: 'Start',
    },
    errorBoundary: {
      title: 'Something went wrong',
      body: "The app ran into an error. Try reloading — if the problem persists, clear local data and reload (your progress/roadmap won't come back, so try just reloading first).",
      reloadCta: 'Reload',
      clearDataCta: 'Clear local data and reload',
      clearWarn: "This erases everything saved on this device: your notes list, daily-test question bank, revision progress and settings. Data from a signed-in account may come back from the cloud, but not everything. Save a copy first if you are unsure.",
      saveCopyCta: 'Save a copy of my data (file)',
      clearConfirmCta: 'Yes, erase and reload',
      cancelCta: 'Cancel',
    },
    deepDiveChat: {
      badge: 'Deep Dive · Optional',
      questionOf: '{0} / {1}',
      answerPlaceholder: 'Type your answer here...',
      submitCta: 'Submit',
      nextCta: 'Next',
      processingText: 'Updating your profile...',
      closeCta: 'Close',
      errors: {
        noResponse: "Couldn't understand the response, try again or skip.",
        noProfile: 'Complete the quiz first.',
        generic: 'Something went wrong.',
      },
    },
    deepDiveQuestions: [
      'Tell us about a recent topic that was hard to understand — what exactly was the problem?',
      'When a concept "clicks" well for you, what does that moment feel like? Give an example.',
      "If you had to start a completely new subject tomorrow that you know nothing about — what would your very first step be?",
    ],
    tasteOnboarding: {
      badge: 'Video Taste · Alternative to quiz',
      formTitle: "Give us videos you've already watched in full",
      formSubtitle:
        'At least {0} videos, each {1}+ min long — on any topic. This way your learning style is understood from real videos, not a quiz.',
      urlPlaceholder: 'https://youtube.com/watch?v=...',
      watchedCheckbox: "I've watched this video in full",
      linkNotRecognized: "(couldn't recognize this link)",
      addAnotherCta: '+ Add another video',
      analyzeCta: 'Analyze {0} Videos',
      validationHint: 'Each video needs a valid link and "watched in full" checked.',
      analyzingText: 'Analyzing videos — this will take a moment...',
      videoFallbackLabel: 'Video {0}',
      doneTitle: 'Profile updated',
      doneSubtitle: 'Built from analyzing {0} video{1}',
      doneCta: 'Done',
      retryCta: 'Try Again',
      errors: { noneAnalyzed: "Couldn't analyze any videos. Check the links and try again." },
    },
    revisionTasks: {
      day1: 'Deep read it — understand WHY, not just WHAT',
      day3: 'Apply it to 3-4 different real examples',
      day7: 'Teach it to someone — without looking at notes',
      day15: 'Find advanced applications and edge cases',
      day30: 'Connect it to related concepts, spot the pattern',
      day60: 'Final recall check — explain it fully without looking',
      fallback: 'Revise this topic',
    },
    testScreen: {
      title: 'Tests',
      subtitle: 'Take official tests, or build your own for practice.',
      list: {
        dailyTitle: 'Daily Test',
        dailyEmpty: 'Set up once — a new test every day',
        dailyPending: 'Today\'s test is waiting',
        dailyReady: 'Today\'s test is ready',
        dailyDone: 'Done for today',
        open: 'Open',
        officialTests: 'Official tests',
        myTests: 'My tests',
        createNew: 'Create New Test',
        noTestsYet: 'You haven\'t created any tests yet — add your own questions above.',
        questionsOne: '{0} question',
        questionsMany: '{0} questions',
        minutes: '{0} min',
        noTimer: 'no timer',
        live: 'Live',
        runLive: 'Run live',
        takeTest: 'Take Test',
        editTest: 'Edit test',
        deleteTest: 'Delete test',
        pastAttempts: 'Past attempts',
      },
      instructions: {
        duration: 'Duration',
        noLimit: 'No limit',
        totalMarks: 'Total marks',
        mcq: 'MCQ questions',
        subjective: 'Subjective questions',
        legendTitle: 'Question palette legend',
        notVisited: 'Not visited yet',
        notAnswered: 'Visited, not answered',
        answered: 'Answered',
        marked: 'Marked for review (not scored)',
        answeredMarked: 'Answered & marked for review (scored)',
        start: 'Start Test',
        back: 'Back',
      },
      taking: {
        questionOf: 'Question {0} of {1}',
        submit: 'Submit Test',
        multipleChoice: 'Multiple Choice',
        shortAnswer: 'Short Answer',
        marksPlain: '+{0} marks',
        marksNegative: '+{0} / -{1} marks',
        answerPlaceholder: 'Type your answer here...',
        clear: 'Clear Response',
        markNext: 'Mark for Review & Next',
        saveNext: 'Save & Next',
        previous: 'Previous',
        palette: 'Question Palette',
        answeredCount: '{0}/{1} answered',
        statQuestions: 'Questions',
        statAnswered: 'Answered',
        statMarked: 'Marked',
        statSkipped: 'Skipped',
        paletteAria: 'Question {0}: {1}',
        statusAria: {
          notVisited: 'Not visited',
          notAnswered: 'Visited, not answered',
          answered: 'Answered',
          marked: 'Marked for review, not answered',
          answeredMarked: 'Answered and marked for review',
        },
      },
      results: {
        summary: '{0}% · {1} correct',
        pendingOne: '{0} subjective answer awaiting grading',
        pendingMany: '{0} subjective answers awaiting grading',
        downloadPdf: 'Download PDF',
        backToTests: 'Back to Tests',
        questionPrefix: 'Q{0}.',
        correctTag: '(correct)',
        yourAnswerTag: '(your answer)',
        yourAnswer: 'Your answer: ',
        leftBlank: 'left blank',
        modelAnswer: 'Model answer: ',
        gotRight: 'I got this right',
        gotWrong: 'I got this wrong',
        why: 'Why: ',
      },
      confirm: {
        unanswered: '{0} question(s) unanswered. Submit anyway?',
        submitNow: 'Submit the test now?',
        submit: 'Submit',
        keepWorking: 'Keep working',
        deleteMessage: 'Delete this test? This cannot be undone.',
        delete: 'Delete',
        cancel: 'Cancel',
      },
    },
    roadmap: {
      header: { title: 'Your Roadmap', subtitle: 'Foundation-first order — follow it for best results' },
      goalTabs: {
        newGoal: 'New Goal',
        addGoal: '+ Add Goal',
        maxGoalsNote: 'Max {0} goals at once — end one to start a new one.',
        endGoal: 'End this goal',
      },
      endGoalModal: {
        title: 'End this goal?',
        body: '"{0}" will end — progress stays safe, and a slot frees up for a new goal.',
        cancel: 'Cancel',
        confirm: 'End Goal',
      },
      stats: { progress: 'Progress', done: 'Done', inProgress: 'In Progress', estTime: 'Est. Time' },
      noActiveGoal: 'No active goal. Tap "+ Add Goal" above to start a new one.',
      generateForm: {
        label: 'What do you want to learn?',
        placeholder: 'What do you want to learn?',
        generateCta: 'Generate Roadmap',
        generatingCta: 'Generating roadmap...',
        examLabel: 'For a specific exam/board?',
        examOptional: '(optional)',
        examPlaceholder: 'e.g. CBSE Class 10, JEE, NEET — leave blank for general learning',
        examHint: "If you tell us, the roadmap will follow that exam's syllabus order and marks-weightage.",
        weeklyTimeLabel: 'Weekly time available',
        weeklyTimeHint: "This makes the roadmap's topics and depth accurate to your available time.",
        timeLimitLabel: 'Time limit',
        deadlineLabel: 'Deadline',
        generateFailed: "Couldn't generate the roadmap — try again.",
        customizeSummary: 'Customize time and exam',
        customizeOptional: '(optional)',
        hoursPerWeek: '{0} hrs/week',
        hoursMin: '{0} hr',
        hoursMax: '{0} hrs',
        unitDay: 'Day',
        unitWeek: 'Week',
        unitMonth: 'Month',
      },
      dismissLabel: 'Dismiss completion message',
      examWeightageTitle: 'Exam weightage',
      statusLabels: { mastered: 'Mastered', completed: 'Done', learning: 'In Progress', locked: 'Locked' },
      examWeightage: { high: 'High weightage', medium: 'Medium weightage', low: 'Low weightage' },
      step: 'STEP {0}',
      journey: {
        nextUp: 'YOUR NEXT STEP',
        openStep: 'Open this step',
        journeyTitle: 'Your learning journey',
        completedTitle: 'Step completed',
        nextUnlocked: 'Next up: {0}',
        allComplete: 'You have completed this learning journey.',
        showAll: 'View all {0} steps',
        showLess: 'Show only the current step',
      },
      topicModal: {
        overviewTab: 'Overview',
        whyTab: 'Why',
        whatYoullLearn: "What you'll learn",
        bridgeHint: 'This shows how the last topic connects to this one.',
        deepDiveCta: '2 quick questions? Get better matched videos (optional)',
        watchVideosCta: 'Watch videos',
        searchingCta: 'Searching...',
        savedVideoCta: 'Saved video',
        markCompleteCta: 'I already know this — mark as complete',
        challengeTitle: 'Try a small applied challenge first, then mark the topic complete.',
        challengeCta: 'Tried it — mark complete',
        whyItems: {
          learn: 'Why learn this?',
          connect: 'How does it connect?',
          system: 'What system does it belong to?',
          risk: "What if you don't learn it?",
        },
      },
    },
    revision: {
      header: { title: 'Revision', subtitle: 'Comes back to you on a schedule — 1, 3, 7, 15, 30, 60 days' },
      stats: { dueToday: 'Due Today', overdue: 'Overdue', mastered: 'Mastered', retention: 'Retention' },
      recall: { accuracy: 'Recall accuracy', trendTitle: '7-day recall trend', trendHint: 'Based on your ratings', noRatings: 'No ratings', trendTooltip: '{0}% recall accuracy · {1} rating(s)', prompt: 'How well did you remember it?', forgot: 'Forgot', partial: 'Some of it', remembered: 'Remembered' },
      filters: { all: 'All', needsReview: 'Needs review', dueToday: 'Due Today', overdue: 'Overdue', upcoming: 'Upcoming', mastered: 'Mastered' },
      difficultyLabels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
      card: {
        day: 'Day',
        reviewingNow: 'Reviewing now',
        retentionLabel: 'Retention: {0}%',
        doneLabel: 'Done',
        doneCta: 'Done',
        reviewNowCta: 'Review Now',
        reviewingCta: 'Reviewing…',
      },
      emptyState: {
        noRevisionTitle: 'No revisions yet',
        noRevisionBody: 'Start a topic on your roadmap or watch a video — a revision schedule will build itself here.',
        allCaughtUpTitle: 'All caught up!',
        allCaughtUpBody: 'No items in this category right now.',
        earnedBreakTitle: 'Revision done. You earned a break.',
        earnedBreakBody: 'Take 2 minutes of Shorts from your chosen interests, then back to learning.',
        earnedBreakCta: 'Start 2-minute break',
      },
    },
    notebook: {
      loading: "Opening your learning workspace…",
      tabNotebook: "My notebook",
      tabAi: "AI notes",
      ai: {
        openButton: "AI",
        closePanel: "Close",
        panelTitle: "AI tools",
        scopeLabel: "Use",
        scopeSelection: "Selected text",
        scopePage: "This page",
        scopeNote: "Whole note",
        scopeArea: "Circled area",
        circleStart: "Circle an area",
        circleHint: "Circle what the AI should use. Press Esc to cancel.",
        circleReading: "Reading the circled area...",
        circleEmpty: "Nothing readable was found inside the circle. Try again.",
        circleConsent: "To read the circled area, pictures of any handwriting or photos inside it are sent to an AI service. Your note is not changed. Continue?",
        circleFailed: "Part of the circled area could not be read.",
        answerScopeHint: "Answers come only from your notes.",
        currentNote: "This note",
        untitledNote: "Untitled note",
        toolsLabel: "Tool",
        op_summarize: "Summarize",
        op_explain: "Explain",
        op_rewrite: "Rewrite",
        op_grammar: "Fix grammar",
        op_bullets: "Bullet points",
        op_extract: "Extract",
        op_examples: "Examples",
        op_flashcards: "Flashcards",
        op_quiz: "Quiz",
        op_questions: "Questions",
        op_contradictions: "Contradictions",
        op_gaps: "Gaps",
        op_conceptMap: "Concept map",
        op_answer: "Ask notes",
        op_translate: "Translate",
        optionsLabel: "Options",
        levelLabel: "Level",
        level_beginner: "Beginner",
        level_intermediate: "Intermediate",
        level_advanced: "Advanced",
        outLangLabel: "Reply language",
        lang_same: "Same as notes",
        lang_en: "English",
        lang_hi: "Hindi",
        lang_hinglish: "Hinglish",
        targetLangLabel: "Translate into",
        difficultyLabel: "Difficulty",
        difficulty_mixed: "Mixed",
        difficulty_easy: "Easy",
        difficulty_medium: "Medium",
        difficulty_hard: "Hard",
        countLabel: "How many",
        countLess: "Fewer",
        countMore: "More",
        questionLabel: "Your question",
        questionPlaceholder: "Ask something your notes should answer…",
        run: "Run",
        noTextHint: "Select or write some text first.",
        tooLongHint: "This is over 12,000 characters. Choose a smaller part.",
        privacyTitle: "Send this text to AI?",
        privacyBody: "The text you choose is sent to an AI service to do this. Nothing else from your notebook is sent. You can say no.",
        privacyConfirm: "Send",
        privacyDecline: "Cancel",
        loading: "Working…",
        cancel: "Cancel",
        retry: "Try again",
        "err_too-large": "That is too much text. Choose a smaller part.",
        "err_rate-limited": "Too many requests. Wait a minute and try again.",
        "err_account-required": "Sign in to use AI tools.",
        err_unavailable: "AI is not available right now. Try again later.",
        "err_bad-reply": "The AI reply could not be used. Try again or choose a smaller part.",
        err_network: "No connection. Check your internet and try again.",
        err_aborted: "Cancelled.",
        "err_bad-request": "That request could not be sent. Check the text and options.",
        aiBadge: "AI generated",
        aiNotice: "AI can make mistakes. Check important facts against your own notes.",
        regenerate: "Regenerate",
        copy: "Copy",
        copied: "Copied",
        insert: "Insert",
        inserted: "Added",
        replace: "Replace",
        replacePreviewTitle: "Replace the selected text?",
        replaceOld: "Before",
        replaceNew: "After",
        replaceApply: "Replace",
        replaceCancel: "Keep original",
        replaced: "Replaced",
        undo: "Undo",
        undone: "Change undone",
        definitions: "Definitions",
        formulas: "Formulas",
        dates: "Dates",
        facts: "Key facts",
        nothingFound: "Nothing found.",
        cardFront: "Front",
        cardBack: "Back",
        createFlashcards: "Save flashcards",
        createQuiz: "Save quiz",
        created: "Saved",
        showAnswer: "Show answer",
        hideAnswer: "Hide answer",
        correct: "Correct answer",
        explanation: "Why",
        modelAnswer: "Model answer",
        showModelAnswer: "Show model answer",
        hideModelAnswer: "Hide model answer",
        quote: "In your notes",
        problem: "Problem",
        suggestion: "Suggestion",
        noIssues: "No issues found.",
        answerHeading: "Answer",
        sourcesHeading: "From your notes",
        notEnoughInfo: "Your notes do not have enough information to answer this.",
        mapHint: "Ideas and how they connect.",
        mapRepeat: "(shown above)",
      },
      attach: {
        addPhoto: "Add photo",
        takePhoto: "Take photo",
        screenCrop: "Capture from screen",
        dropHere: "Drop photos here",
        cropTitle: "Capture from screen",
        cropHint: "Drag a box over the part you want to keep.",
        cropUse: "Add to page",
        cropWhole: "Whole screen",
        cropCancel: "Cancel",
        cropError: "Could not capture the screen.",
        record: "Record audio",
        addPdf: "Add PDF",
        rotate: "Rotate",
        scanBw: "Black & white",
        scanGray: "Gray",
        scanBoost: "Brighten",
        remove: "Remove",
        removeConfirm: "Remove this attachment?",
        notHere: "This file is not on this device. Attachments are stored on the device where they were added.",
        errTooLarge: "That file is too large.",
        errNotImage: "That is not an image.",
        errDecode: "This image could not be read.",
        errUnsupported: "This image format is not supported on this browser.",
        errStorage: "Could not save on this device. Free some space and try again.",
        imageAlt: "Attached photo",
        audioName: "Recording",
        pdfOpening: "Opening PDF…",
        pdfErrPassword: "This PDF is password protected. Remove the password first.",
        pdfErrInvalid: "This file is not a valid PDF.",
        pdfErrTooLarge: "This PDF is larger than 60 MB.",
        pdfErrUnknown: "Could not open this PDF.",
        pdfAdded: "PDF added: {0} pages",
        pdfTooMany: "This PDF has {0} pages. Only the first {1} were added.",
        pdfExport: "Export PDF",
        pdfExporting: "Preparing PDF…",
        pdfExportDone: "PDF saved",
        pdfExportFail: "Could not export this PDF.",
        pdfMissing: "The PDF file is not on this device, so this page cannot be shown here.",
        pdfPage: "{0} · page {1}",
        record_: "Record",
        pause: "Pause",
        resume: "Resume",
        stop: "Stop",
        bookmark: "Bookmark",
        discard: "Discard",
        cancel: "Cancel",
        recording: "Recording",
        paused: "Paused",
        requesting: "Waiting for microphone…",
        denied: "Microphone access was denied. Allow it in your browser settings and try again.",
        unsupported: "Audio recording is not supported in this browser.",
        interrupted: "The recording was interrupted. You can save what was captured so far.",
        error: "Something went wrong while recording.",
        saveInterrupted: "Save recording",
        pdfRenderFail: "Could not render page {0}.",
        pdfRetry: "Retry",
        recInterruptedEmpty: "The recording was interrupted before any audio was captured.",
        recNothing: "Nothing was recorded.",
        recNoMic: "No microphone was found.",
        recMicAccess: "Could not access the microphone.",
        recMicUnsupported: "Recording is not supported with this microphone.",
        recFailed: "The recording failed.",
        recStart: "Could not start recording.",
        recTooLong: "The recording reached the 3-hour limit, so it was stopped and saved.",
        bookmarksCount: "Bookmarks",
        play: "Play",
        seek: "Seek",
        speed: "Speed",
        addBookmark: "Add bookmark here",
        removeBookmark: "Remove bookmark",
        bookmarks: "Bookmarks",
        loadError: "This audio could not be played.",
      },
      video: {
        linkVideo: "Link video",
        unlinkVideo: "Unlink video",
        linkPlaceholder: "Paste a YouTube link",
        linkConfirm: "Link",
        linkInvalid: "That is not a YouTube link.",
        linkCancel: "Cancel",
        unlinkConfirm: "Unlink this video? Your marked moments will be removed. Time chips in your text stay.",
        addTimestamp: "Timestamp",
        speed: "Speed",
        collapse: "Hide video",
        expand: "Show video",
        retry: "Try again",
        resizeHandle: "Resize video and notes",
        float: "Float",
        dock: "Dock",
        opacity: "Opacity",
        moveWindow: "Drag to move the video",
        errNotEmbeddable: "This video cannot be played inside the app. Open it on YouTube instead.",
        errNotFound: "This video was not found. It may be private or removed.",
        errNetwork: "Could not load the video. Check your internet and try again.",
        errUnknown: "The video could not be played.",
        markHint: "Mark this moment",
        momentsTitle: "Marked moments",
        momentsEmpty: "No marked moments yet. Mark a moment while the video plays.",
        momentsAll: "All",
        kindConfusing: "Confusing",
        kindImportant: "Important",
        kindRevisit: "Revisit",
        editNote: "Edit",
        saveNote: "Save",
        cancel: "Cancel",
        remove: "Remove",
        notePlaceholder: "Add a short note…",
      },
      rsheet: {
        menu: "Revision sheet",
        title: "Revision sheet",
        back: "Back",
        loadError: "This note could not be opened.",
        empty: "No highlights yet",
        emptyHint: "Highlight important lines in your note with the four colours. They will all come here.",
        all: "All",
        kindImportant: "Important",
        kindDoubt: "Doubts",
        kindExample: "Examples",
        kindUnderstood: "Understood",
        kindOther: "Other",
        copyAll: "Copy all",
        copied: "Copied",
        page: "Page",
        summary: "{0} highlights",
        recallOn: "Recall mode: highlights hidden",
        recallOff: "Recall mode off",
        tapReveal: "Tap a highlight to see it",
        recall: "Recall",
        tabHighlights: "Highlights",
        tabMistakes: "Mistakes",
        addMistake: "Add mistake",
        mistakeLabel: "What went wrong",
        fixLabel: "Correct answer / why",
        save: "Save",
        cancel: "Cancel",
        emptyMistakes: "No mistakes saved",
        emptyMistakesHint: "Save questions you got wrong here, with the right answer, and revise them again.",
        addFromDoubt: "Add to mistakes",
        added: "Added",
        tapFix: "Tap to see the correct answer",
        remove: "Remove",
        removeConfirm: "Remove this mistake?",
        needText: "Write what went wrong first.",
        dueTitle: "Notes to revise",
        dueHint: "Needs revision, or exam is close",
        open: "Open revision sheet",
      },
      safety: {
        conflictTitle: "Sync conflict",
        conflictIntro: "This note was changed on this device and on another device. Choose what to keep. Nothing is deleted until you decide.",
        thisDevice: "This device (mine)",
        otherDevice: "Other device (theirs)",
        untitled: "Untitled",
        updated: "Updated {0}",
        pages: "{0} pages",
        changedPages: "Changed pages",
        noChanges: "No page changes",
        pageN: "Page {0}",
        kindAdded: "added",
        kindRemoved: "removed",
        kindChanged: "edited",
        moreN: "+{0} more",
        conflictsHeading: "Edited on both devices: {0}",
        videoConflict: "The linked video or its moments were changed on both devices.",
        noBase: "No earlier shared version was found, so every page that differs counts as a conflict.",
        keepMine: "Keep mine",
        keepMineHint: "Use this device's version. The other version is saved to history first.",
        keepTheirs: "Keep theirs",
        keepTheirsHint: "Use the other device's version. Mine is saved to history first.",
        merge: "Merge",
        mergeHint: "Combine both. Pages changed on only one device are taken from that device.",
        mergeDisabled: "Merge is not available while something was edited on both devices.",
        keepBoth: "Keep both",
        keepBothHint: "Keep mine here and add the other version as a separate note.",
        decideLater: "Decide later",
        working: "Saving a safety copy…",
        backupWarn: "Could not save a safety copy to version history ({0}).",
        continueAnyway: "Continue without a copy",
        back: "Back",
        banner: "{0} note(s) were changed on two devices. Choose what to keep.",
        resolve: "Resolve",
        loadError: "Could not load the other device's version. Check your connection and try again.",
        resolved: "Conflict resolved",
        resolveFailed: "Could not save your choice. The note is still on hold. Try again.",
        backupTitle: "Backup all notes",
        importTitle: "Import a backup",
        backupDone: "Backup saved: {0} notes",
        backupSkipped: "{0} could not be read and were skipped.",
        backupEmpty: "There are no notes to back up yet.",
        backupFiles: "Photos, recordings and PDF files stay on the device that added them and are not in the backup.",
        importBad: "This is not a backup file from this app.",
        importNew: "This backup is from a newer version of the app. Update the app first.",
        importDone: "Import finished: {0} added, {1} updated, {2} skipped (already newer here).",
        importWarn: "{0} damaged item(s) in the file were left out.",
        importFailed: "Import stopped: {0}",
        importFiles: "Photos, recordings and PDF files are not in a backup file, so those pages show a missing file here.",
        backupWithFiles: "Saved with {0} photo / recording / PDF file(s) inside, so a restore brings them back too.",
        importFilesRestored: "{0} photo / recording / PDF file(s) were restored.",
      },
      polish: {
        more: "More",
        colorMore: "More colours",
        menuTitle: "Note menu",
        menuExport: "Export & share",
        menuVersions: "Version history",
        menuShortcuts: "Keyboard shortcuts",
        close: "Close",
        exportTitle: "Export & share",
        expMd: "Markdown (.md)",
        expMdHint: "Text with headings and lists",
        expTxt: "Plain text (.txt)",
        expTxtHint: "Only the words",
        expHtml: "Printable page",
        expHtmlHint: "Opens a page. Print it or save it as PDF.",
        expJson: "Backup file (.json)",
        expJsonHint: "Everything, including handwriting",
        share: "Share",
        shareHint: "Send the text to another app",
        copyText: "Copy text",
        copied: "Copied",
        exportDone: "File saved",
        exportFail: "Could not export this note.",
        exportInkNote: "Text files have typed text only. Handwriting is kept in the backup file.",
        expDocx: "Word (.docx)",
        expDocxHint: "Opens in Word and Google Docs",
        exportIncludeInk: "Include handwriting",
        exportIncludeInkHint: "Added as a picture below each page's text. Used for Word and the printable page.",
        exportWorking: "Preparing the file…",
        docxPdfPage: "PDF page {0} ({1})",
        docxPhoto: "Photo: {0}",
        docxRecording: "Recording: {0}",
        popupBlocked: "Allow pop-ups to print this note.",
        emptyNote: "This note has no text yet.",
        versionsTitle: "Version history",
        versionsEmpty: "No versions yet. They are saved automatically while you write.",
        versionsHint: "Kept on this device. The last 20 versions.",
        saveNow: "Save",
        versionSaved: "Version saved",
        restore: "Restore",
        restoreConfirm: "Go back to this version? Your current note is saved as a version first.",
        restored: "Version restored",
        versionMeta: "{0} pages · {1} characters",
        versionAuto: "Automatic",
        versionManual: "Saved by you",
        versionBefore: "Before a restore",
        versionError: "Versions could not be read on this device.",
        shortcutsTitle: "Keyboard shortcuts",
        scType: "Type",
        scPen: "Pen",
        scHl: "Highlighter",
        scEraser: "Eraser",
        scSelect: "Select",
        scLaser: "Laser pointer",
        scUndo: "Undo",
        scRedo: "Redo",
        scSave: "Save",
        scHelp: "Show this list",
        scCopy: "Copy, cut, paste (Select)",
        scDelete: "Delete selection",
        saved: "Saved",
        save: "Save",
        unsavedMsg: "You have unsaved changes in this note. Save them before leaving?",
        saveLeave: "Save",
        discardLeave: "Discard changes",
        keepEditing: "Keep editing",
        saveFailed: "Could not save. Please try again.",
      },
      searchPlaceholder: "Search title, tags or text...",
      newNote: "New note",
      newFolder: "New folder",
      untitled: "Untitled note",
      folders: "Folders",
      viewAll: "All notes",
      viewFavorites: "Favorites",
      viewArchive: "Archive",
      viewTrash: "Trash",
      sortRecent: "Recently edited",
      sortCreated: "Newest created",
      sortTitle: "Title A-Z",
      allTags: "All tags",
      emptyTitle: "Your notebook is empty",
      emptySubtitle: "Tap New note to write your first note. It saves by itself.",
      emptySearch: "No notes match your search.",
      emptyTrash: "Trash is empty.",
      emptyArchive: "No archived notes.",
      emptyFavorites: "No favorite notes yet.",
      emptyFolder: "This folder has no notes yet.",
      pages: "pages",
      edited: "Edited",
      rename: "Rename",
      duplicate: "Duplicate",
      move: "Move to folder",
      pin: "Pin",
      unpin: "Unpin",
      favorite: "Add to favorites",
      unfavorite: "Remove from favorites",
      archive: "Archive",
      unarchive: "Unarchive",
      editTags: "Edit tags",
      moveToTrash: "Move to trash",
      restore: "Restore",
      deleteForever: "Delete forever",
      emptyTrashBtn: "Empty trash",
      select: "Select",
      selected: "{0} selected",
      cancel: "Cancel",
      moveHere: "Move here",
      rootFolder: "No folder (top level)",
      moveTitle: "Move to...",
      newSubfolder: "New subfolder",
      renameFolder: "Rename folder",
      deleteFolder: "Delete folder",
      folderNamePrompt: "Folder name",
      renameFolderPrompt: "New folder name",
      renamePrompt: "Note title",
      tagsPrompt: "Tags, separated by commas",
      confirmDeleteForever: "Delete permanently? This cannot be undone.",
      confirmEmptyTrash: "Permanently delete everything in the trash? This cannot be undone.",
      confirmDeleteFolderWithNotes: "This folder has {0} note(s). They will not be deleted - they move up one level. Delete the folder?",
      confirmDeleteFolder: "Delete this folder?",
      trashInfo: "Notes in the trash are removed after 30 days.",
      undo: "Undo",
      toastTrashed: "Moved to trash",
      toastMoved: "Moved",
      toastArchived: "Archived",
      toastUnarchived: "Unarchived",
      toastRestored: "Restored",
      toastDuplicated: "Duplicated",
      toastFolderDeleted: "Folder deleted",
      saving: "Saving...",
      saved: "Saved",
      savedLocal: "Saved on this device - not synced yet",
      offline: "Offline - saved on this device",
      saveError: "Could not save - storage is full or blocked",
      syncNow: "Sync now",
      study: {
        statusNotStarted: "Not started",
        statusLearning: "Learning",
        statusNeedsRevision: "Needs revision",
        statusMastered: "Mastered",
        statusLabel: "Study status",
        confidenceLabel: "How confident are you?",
        confidenceNone: "Not rated",
        examDateLabel: "Exam date",
        clearDate: "Clear date",
        details: "Study details",
        save: "Save",
        filterAll: "All statuses",
        filterExamSoon: "Exam within 2 weeks",
        sortExam: "Exam date (soonest)",
        examToday: "Exam today",
        examTomorrow: "Exam tomorrow",
        examInDays: "Exam in {0} days",
        examPast: "Exam was {0} day(s) ago",
        confidenceShort: "Confidence {0}/5",
      },
      pageOps: {
        deleteConfirm: "Delete page {0}? Its text and handwriting will be removed. You can undo this right after.",
        deleteBtn: "Delete page",
        needOnePage: "A note needs at least one page.",
        toastDeleted: "Page deleted",
        moveUp: "Move page up",
        moveDown: "Move page down",
        bookmark: "Bookmark this page",
        removeBookmark: "Remove bookmark",
        pageOf: "Page {0} of {1}",
        duplicatePage: "Duplicate page",
        addPageAfter: "Add page after this",
        panelTitle: "Pages",
        panelAdd: "Add page",
        template: "Template",
        paper: "Paper",
        collapsePanel: "Hide pages panel",
        expandPanel: "Show pages panel",
        tplBlank: "Blank",
        tplRuled: "Ruled",
        tplDotted: "Dotted",
        tplGrid: "Grid",
        tplCornell: "Cornell",
        tplRuledNarrow: "Lined (narrow)",
        tplRuledWide: "Lined (wide)",
        tplNotebook: "Notebook",
        tplGraph: "Graph",
        tplIsometric: "Isometric",
        tplMusic: "Music staff",
        tplTodo: "To-do",
        newPageTitle: "New page",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        zoomFit: "Fit",
        pagesButton: "Pages",
        closePanel: "Close",
      },
      ink: {
        modeType: "Type",
        modePen: "Pen",
        modeHighlighter: "Highlighter",
        ocrSolve: "Solve maths ({0})",
        savedColors: "Saved colours",
        saveColor: "Save this colour",
        editColors: "Edit colors",
        basicColors: "Basic colors",
        customColors: "Custom colors",
        addCustom: "Add to custom colors",
        colorOk: "OK",
        colorCancel: "Cancel",
        chRed: "Red",
        chGreen: "Green",
        chBlue: "Blue",
        chHue: "Hue",
        chSat: "Saturation",
        chVal: "Brightness",
        eyedropper: "Eyedropper",
        laserPointer: "Pointer",
        laserInk: "Fading ink",
        laserDelay: "Fades after",
        laserInkHint: "Write on the page; your marks stay for a moment, then disappear by themselves. Nothing is saved.",
        modeLaser: "Laser",
        dockMove: "Move toolbar",
        laserHint: "Draw to point. Your marks stay for a few seconds, then fade away. Nothing is saved.",
        modeEraser: "Eraser",
        penBallpoint: "Ballpoint",
        penFountain: "Fountain pen",
        penFelt: "Felt tip",
        penPencil: "Pencil",
        penBrush: "Brush",
        penCalligraphy: "Calligraphy pen",
        penCalligraphyBrush: "Calligraphy brush",
        penAirbrush: "Airbrush",
        penOil: "Oil brush",
        penCrayon: "Crayon",
        penNatural: "Natural pencil",
        penWatercolor: "Watercolor brush",
        penFineliner: "Fine liner",
        penMarker: "Marker",
        penDotted: "Dotted line",
        penType: "Pen type",
        color: "Colour",
        colorAuto: "Black / white (follows theme)",
        customColor: "Custom colour",
        recentColors: "Recent colours",
        thickness: "Thickness",
        smoothing: "Smoothing",
        favorites: "Favourite pens",
        saveFavorite: "Save this pen as a favourite",
        removeFavorite: "Remove favourite",
        fingerDraw: "Draw with finger",
        fingerDrawOn: "Finger draws",
        fingerDrawOff: "Finger scrolls",
        palmRejectOn: "Palm rejection on",
        palmRejectOff: "Palm rejection off",
        more: "More",
        resetPen: "Reset pen settings",
        eraserStroke: "Whole stroke",
        eraserArea: "Part of stroke",
        targetAll: "Everything",
        targetInk: "Pen only",
        targetHl: "Highlights only",
        eraserSize: "Eraser size",
        eraseAll: "Erase whole page",
        eraseAllConfirm: "Erase all handwriting on this page? You can undo this.",
        quickStyles: "Quick styles",
        snapShapes: "Snap shapes",
        undo: "Undo drawing",
        redo: "Redo drawing",
        modeSelect: "Select",
        selLasso: "Lasso",
        selRect: "Rectangle",
        selAll: "Select all",
        selHint: "Draw around your handwriting to select it, or tap one stroke.",
        selCount: "{0} selected",
        selDelete: "Delete",
        selCopy: "Copy",
        selCut: "Cut",
        selPaste: "Paste",
        selDuplicate: "Duplicate",
        selColor: "Change colour",
        selWidth: "Change thickness",
        selFront: "Bring to front",
        selBack: "Send to back",
        selNeaten: "Make shapes neat",
        selNeatNone: "No lines or shapes found to neaten.",
        selToText: "Handwriting to text",
        shapeSnap: "Hold still to snap shapes",
        ocrConsent: "To read your handwriting, a picture of the selected strokes is sent to an AI service. Your handwriting is not changed. Continue?",
        ocrTitle: "Handwriting as text",
        ocrLoading: "Reading your handwriting...",
        ocrError: "Could not read the handwriting. Try again or select less.",
        ocrEmpty: "No writing was found in the selection.",
        ocrLowConf: "Some words may be wrong (shown as [?] when unreadable). Check the text before inserting.",
        ocrEdit: "You can edit the text before inserting.",
        ocrInsert: "Insert as text",
        ocrInsertDelete: "Insert and remove handwriting",
        ocrCancel: "Cancel",
      },
      editor: {
        back: "Back to notes",
        titlePlaceholder: "Title",
        bodyPlaceholder: "Start writing...",
        addPage: "Add page",
        pdfOnlyHint: "This note has only PDF pages. Add a page to type or attach photos.",
        pageLabel: "Page",
        loadError: "Could not open this note.",
        undo: "Undo",
        redo: "Redo",
        normalText: "Normal text",
        heading1: "Heading 1",
        heading2: "Heading 2",
        heading3: "Heading 3",
        bold: "Bold",
        italic: "Italic",
        underline: "Underline",
        strike: "Strikethrough",
        textColor: "Text colour",
        resetColor: "Default colour",
        highlight: "Highlight",
        removeHighlight: "Remove highlight",
        superscript: "Superscript",
        subscript: "Subscript",
        bulletList: "Bulleted list",
        numberedList: "Numbered list",
        checklist: "Checklist",
        quote: "Quote",
        codeBlock: "Code block",
        inlineCode: "Inline code",
        link: "Link",
        linkPrompt: "Link address (https://...)",
        fontDefault: "Default",
        removeLink: "Remove link",
        table: "Insert table",
        addRow: "Add row",
        addColumn: "Add column",
        deleteRow: "Delete row",
        deleteColumn: "Delete column",
        deleteTable: "Delete table",
        divider: "Divider",
        alignLeft: "Align left",
        alignCenter: "Align centre",
        alignRight: "Align right",
        clearFormat: "Clear formatting",
        fontSize: "Text size",
        sizeSmall: "Small",
        sizeNormal: "Normal",
        sizeLarge: "Large",
        sizeHuge: "Huge",
        fontFamily: "Font",
        increaseSize: "Increase font size",
        decreaseSize: "Decrease font size",
        alignJustify: "Justify",
        find: "Find and replace",
        findPlaceholder: "Find...",
        replacePlaceholder: "Replace with...",
        replace: "Replace",
        replaceAll: "Replace all",
        noMatches: "No matches",
        matchCount: "{0} of {1}",
        next: "Next",
        prev: "Previous",
        close: "Close",
        words: "{0} words",
        chars: "{0} characters",
        readTime: "{0} min read",
        focusMode: "Focus mode",
        exitFocus: "Exit focus mode",
        presentMode: "Presentation mode",
        exitPresent: "Exit presentation",
        readAloud: "Read aloud",
        stopReading: "Stop reading",
        shortcuts: "Keyboard shortcuts",
        shortcutsTitle: "Shortcuts",
        pageHint: "Page",
      },
    },
    notes: {
      header: { title: 'Deep Learning Notes', subtitle: "Auto-generated from the video — edit anything, they're yours" },
      topicPlaceholder: 'Topic for deep learning...',
      deepDiveCta: 'Deep Dive',
      linkPlaceholder: 'Link',
      fromVideoCta: 'From Video',
      invalidUrlError: 'Invalid YouTube URL',
      genericGenerateError: 'Error generating notes',
      genericVideoGenerateError: 'Error generating notes from video',
      sections: {
        summary: 'Summary',
        myNotes: 'My Notes',
        coreConcept: 'Core Concept',
        workedExamples: 'Worked Examples',
        misconceptions: 'Misconceptions',
        realWorldApp: 'Real World Application',
        advanced: 'Advanced',
        practice: 'Practice',
        insights: 'Key Insights',
      },
      sectionUnavailable: 'This section isn\u2019t available for this note yet — run "Deep Dive" or "From Video" again to generate fresh notes.',
      sourceVideoLink: 'Watch source video',
      transcriptSourceNote: 'Notes generated from the video transcript',
      metadataSourceNote: 'Transcript wasn\u2019t available — generated from title/description only',
      emptyState: {
        title: 'Enter a topic for comprehensive, deep learning notes',
        subtitle: 'Goes beyond basics - covers WHY, HOW, and WHERE',
      },
    },
    videos: {
      header: { title: 'Videos', subtitle: 'Search • Watch • Personalized recommendations' },
      searchPlaceholder: 'Search videos...',
      searchCta: 'Search',
      noResultsYet: 'Start with a search',
      backToVideo: '← Back to Video',
      score: 'Score: {0}/100',
      helpfulCta: 'Helpful',
      notForMeCta: 'Not for me',
      nextCta: 'Next',
      loadingNextCta: 'Finding new videos...',
      watchProgress: {
        title: 'Watch Progress',
        watched: 'Watched',
        pauses: 'Pauses:',
        rewinds: 'Rewinds:',
        speed: 'Speed:',
        complete: 'Complete:',
      },
      deepNotesCta: 'Deep Notes',
      researchCta: 'Research',
      selectVideoPrompt: 'Select a video to watch',
      verifiedBadge: 'verified',
      dismissAria: 'Dismiss',
      errors: {
        noMoreVideos: 'No more new videos for "{0}" — you\u2019ve seen them all.',
        searchSomethingFirst: 'Search for something first',
        noVideosFound: 'No videos found, try searching something else',
        searchFailed: 'Search failed, check console',
      },
    },
    mentor: {
      header: { title: 'AI Mentor', subtitle: "Stuck? Ask here — it knows what you're learning right now" },
      welcomeMessage:
        "Hello! I'm your AI Mentor.\n\nYou can ask me anything:\n• Explain concepts\n• Real-world analogies\n• Take a quiz\n• Project ideas\n• Common mistakes\n\nTry a suggestion below, or type your own question!",
      suggestedPrompts: [
        { icon: '', label: 'Explain simply', prompt: 'Explain this concept simply' },
        { icon: '', label: 'Deep dive', prompt: 'Explain this in depth with examples' },
        { icon: '', label: 'Real analogy', prompt: 'Give me a real-world analogy' },
        { icon: '', label: 'Quiz me', prompt: 'Generate a quiz on this topic' },
        { icon: '', label: 'Project idea', prompt: 'Suggest a mini project' },
        { icon: '', label: "I'm stuck", prompt: 'I am stuck. Find the smallest missing prerequisite, explain it simply, then ask me one quick check question.' },
      ],
      youLabel: 'You',
      mentorLabel: 'Mentor',
      inputPlaceholder: 'Ask anything...',
      sendCta: 'Send',
      newChat: 'New chat',
      history: 'History',
      historyEmpty: 'No earlier chats yet. A chat is saved here as soon as you ask something.',
      deleteChat: 'Delete chat',
      deleteConfirm: 'This chat will be deleted for good. Sure?',
      deleteCta: 'Delete',
      cancelCta: 'Cancel',
      closeCta: 'Close',
      errors: {
        generic: 'Something went wrong ({0}). Please try again in a bit.',
        noResponse: "Couldn't get a response, please try again.",
        truncatedSuffix:
          '\n\n*( The response was long and got cut off — try asking a shorter question instead of "Deep dive")*',
        network: 'A network error occurred. Please check your internet and try again.',
      },
    },
    progress: {
      header: { title: 'Progress', subtitle: 'Your real stats — streak, study time, weak spots' },
      stats: { completion: 'Completion', streak: 'Streak', totalStudyTime: 'Total Study Time', retention: 'Retention' },
      completionBar: { topicsDone: '{0}/{1} topics done', inProgress: '{0} in progress' },
      emptyState: {
        title: 'Nothing to track yet',
        body: 'Start a topic from your roadmap — progress will start showing up here automatically.',
      },
      timeTracking: { title: 'Time Tracking', last7Days: 'Last 7 days: {0} min', minutesTitle: '{0} min' },
      masteryHeatmap: { title: 'Mastery Heatmap', legendWeak: 'Weak', legendOk: 'OK', legendStrong: 'Strong', aria: '{0}: {1}% mastery', estimated: 'estimated from progress', observed: 'observed recall from {0} rating(s)', testAcc: 'test accuracy {0}% from {1} recent test(s)' },
      retentionDetail: { title: 'Retention', dueToday: 'Due Today', overdue: 'Overdue', mastered: 'Mastered' },
      weakAreas: { title: 'Weak Areas', noneFound: 'No weak topics found — everything is going well.', progressEstimate: 'Progress estimate', recallCount: 'Recall · {0}' },
    },
    dictionary: {
      subtitle: 'Find meanings, pronunciation and related language roots.',
      searchPlaceholder: 'Search an English word…',
      searchAria: 'Search dictionary',
      loading: 'Loading dictionary…',
      loadError: "Couldn't load the dictionary. Check your connection and try again.",
      retry: 'Retry',
      recent: 'Recent',
      searching: 'Searching…',
      noEntry: 'No entry found for "{0}". Try another spelling.',
      hindi: 'Hindi',
      sanskrit: 'Sanskrit',
      discoveryTitle: 'Discover a word',
      discoverySubtitle: 'A few words from the dictionary, ready to explore.',
      surpriseMe: 'Surprise me',
      pronunciation: 'Play pronunciation',
      explore: 'Explore',
      searchError: 'The word could not be loaded. Please try again.',
      meanings: 'Meanings',
      forms: 'Other forms',
      suggestionsAria: 'Word suggestions',
      noSanskrit: "No Sanskrit equivalent found — modern words often have none in classical Sanskrit.",
      sanskritSourceApte: "From Apte's Student's English–Sanskrit Dictionary (1920).",
      sanskritSourceMonier: "From Monier-Williams' English–Sanskrit Dictionary (1851) — older and less precise, verify before relying on it.",
      sanskritSourceApprox: 'Approximate: matched through the Hindi meaning, so a rare unrelated word is possible.',
    },
    research: {
      header: { title: 'Research', subtitle: 'Search any topic — from the internet, for deeper reading' },
      searchPlaceholder: 'What do you want to know?',
      searchCta: 'Search',
      notGroundedNote:
        "Couldn't find a live search source this time — the answer below is from general knowledge, double-check it for anything current",
      genericError: 'Research failed',
      noResults: "No results found. Try a different search phrase.",
      mapAria: "Map of the sources for this search",
      embedded: { title: 'Research (alongside the video)', hint: 'Search for anything — the video keeps playing.' },
      closeAria: 'Close research panel',
      emptyState: { title: 'Search any topic', subtitle: 'You can also open this alongside a video — from the Videos page' },
    },
    currentAffairs: {
      title: 'Current Affairs',
      subtitle: "Today's key news for competitive exams, in short points",
      today: 'Today',
      loading: "Preparing today's Current Affairs…",
      retry: 'Try again',
      dayNotAvailable: 'This day is not available.',
      tabs: { all: 'All', national: 'National', international: 'International', economy: 'Economy', sports: 'Sports', scitech: 'Sci & Tech' },
      sourceLabel: 'Source',
      aiNote: 'Summarised from public news by AI. For anything important, check the original source.',
      reader: { articleView: 'Article view', fallback: 'Some publishers block in-app viewing. If the article does not appear, open the original page.', openOriginal: 'Open original article', unavailable: 'Original article link is unavailable.', kicker: 'Learning OS · News reader', close: 'Close reader' },
      savedLabel: 'Saved',
      noSaved: 'No saved points yet',
      genericError: 'Something went wrong',
      openingDigest: 'Opening your channel digest…',
      read: 'Read',
      readInApp: 'Read in Learning OS',
      save: 'Save',
      removeSaved: 'Remove from saved',
    },
    channelDigest: {
      switchNews: 'Newspapers',
      switchChannels: 'YouTube channels',
      subtitle: "What your channels reported yesterday, video by video and topic by topic",
      addPlaceholder: 'Channel link, @handle or name',
      addButton: 'Add channel',
      adding: 'Adding…',
      limitReached: 'You can add up to {0} channels.',
      noChannels: "Add a YouTube channel to get a written summary of all its videos from yesterday.",
      removeAria: 'Remove {0}',
      dayLabel: 'Yesterday ({0}) — every video, 12 AM to 12 AM',
      loading: "Finding yesterday's videos…",
      retry: 'Try again',
      noVideos: 'This channel did not post any videos yesterday.',
      progress: 'Covered {0} of {1} videos',
      summarising: 'Summarising…',
      videoFailed: "Couldn't summarise this video.",
      retryFailed: 'Retry {0} failed',
      videosTitle: 'Videos',
      noTranscript: 'Summarised from title and description only — no transcript was available.',
      watch: 'Watch',
      tabs: { all: 'All', national: 'National', international: 'International', economy: 'Economy', sports: 'Sports', scitech: 'Sci & Tech', other: 'Other' },
      aiNote: 'Written by AI from the channel\'s own videos. It shows what the channel said, not verified facts — check the video for anything important.',
    },
    recallCheck: {
      title: 'Quick recall — before the next video',
      hint: 'Without scrolling back, write the 2–3 main things you remember. Even half-right is fine — this is what makes it stick.',
      placeholder: 'What I remember…',
      doneNext: 'Done — next video',
      skip: 'Skip',
    },
    dailyHabit: {
      title: 'Today\'s habit',
      niceOne: 'Nice one. See you tomorrow.',
      done: 'Done',
      notToday: 'Not today',
    },
    welcomeBack: {
      title: 'Welcome back',
      nextTopic: 'No pressure. Just one small thing: a quick revision of “{0}”. Five minutes is enough.',
      noTopic: 'No pressure. Pick one topic from your roadmap and do just a little today.',
      startRevision: 'Start 5-min revision',
      openRoadmap: 'Open roadmap',
      notNow: 'Not now',
    },
    pagePlaceholder: {
      comingSoon: 'Coming Soon',
      beta: 'Beta',
      active: 'Active',
      underConstruction: 'Under Construction',
      underConstructionBody: 'Part of the Learning OS roadmap — UI ready, connecting it to data and engines next.',
    },
    growthEdgesCard: {
      title: 'Your growth edges',
      needPersonality: 'Take the Personality Check in Settings to see which of your habits show up in your tests.',
      none: 'Nothing in your tests points to a growth edge yet. This updates as you take more tests.',
      intro: 'Habits from your personality that your tests also show. Small things to try next.',
      evidenceActivity: 'In your Learning OS activity',
      evidenceTests: 'In your Learning OS tests',
      tryLabel: 'Try:',
    },
    reviewSession: {
      inputPlaceholder: 'Type your answer here...',
      send: 'Send',
      howWell: 'Honestly, how well did you recall it?',
      tryLater: 'Try Again Later',
      done: 'Done',
      quizFailed: 'Quiz failed to load: {0}',
      errorPrefix: 'Error: {0}',
    },
    shortsBank: {
      title: 'Shorts bank',
      back: 'Back',
      inBank: 'In your bank',
      earnedToday: 'Earned today',
      skipsToday: 'Skips today',
      minutes: '{0} min',
      totalSkips: 'Total skips so far: {0}',
      savedTitle: 'Saved Shorts',
      savedHint: 'Skip a break and a few Shorts get saved here. Watching one costs 1 min from your bank.',
      nothingSaved: 'Nothing saved yet. Skip your next break to earn some.',
      shortFallback: 'Short',
      watch: 'Watch · 1 min',
      remove: 'Remove',
      bankEmpty: 'Your bank is empty. Skip a break to earn more.',
      paidFromBank: 'Paid from your bank',
      done: 'Done',
    },
    breakFeed: {
      title: 'Break',
      backToVideo: 'Back to video',
      loading: 'Loading your break…',
      noShorts: 'No shorts right now. Back to your video?',
      previous: 'Previous',
      next: 'Next',
      timeline: 'Break timeline',
      timeUp: 'Break time is up',
      waiting: 'Your video is waiting where you left it.',
      spend: 'Spend 2 min from your bank 💰',
      earnMore: 'Skip a break to earn more Shorts time 💰',
    },
    dailyTest: {
      queueHintBefore: 'Queue photos/PDFs without AI analysis, or paste/type questions. Questions need answers before they can appear in a test. Press ',
      saveBank: 'Save Question Bank',
      queueHintAfter: ' when finished.',
      bankFull: 'Could not save — your browser storage is full. Remove some questions or clear old data, then try again.',
      bankSaved: 'Question bank saved: {0} question(s).',
      bankSavedQueued: 'Question bank saved. Queued photos will be analyzed only when a test needs more questions.',
      processedErr: 'Processed {0} page(s). {1} Remaining pages/files are saved for retry.',
      processedPartial: 'Processed only {0} page(s) needed for this test. {1} source file(s) remain queued for later tests.',
      needAnswers: 'Questions were saved, but some need answers first. Open Edit question bank and complete their answers before starting a test.',
      noneReady: 'No questions are ready. Add photos/PDFs or type questions first.',
      prepareFailed: 'Could not prepare the Daily Test. Your queued files have been kept.',
      restored: 'Backup restored.',
      badBackup: 'That file is not a valid Daily Test backup.',
      confirmReset: 'Delete the whole question bank and all Daily Test progress? Your finished results stay in Past attempts.',
      backToTests: 'Back to tests',
      title: 'Daily Test',
      intro: 'Queue photos once. AI reads only as many files as needed when you request a test; unused files stay saved for later.',
      startTitle: 'Start by adding your questions',
      startBody: 'Add photos or PDFs of your question paper (or paste/type the questions). You do this only once.',
      addQuestions: 'Add questions',
      doneTitle: 'Today\'s test is done',
      doneBody: 'Your next test will be ready tomorrow. See your result in Past attempts.',
      statusMissed: 'Your missed test is waiting',
      statusReady: 'Today\'s test is ready',
      statusPrepare: 'Prepare a test from queued files',
      statusToday: 'Today\'s test',
      pendingLine: '{0} questions{1}{2}',
      minutesSuffix: ' · {0} min',
      noTimer: ' · no timer',
      sameQuestions: ' · same questions, not skipped',
      readyLine: '{0} ready question(s) · {1} file(s) waiting{2}',
      upTo: ' · up to {0} min',
      preparing: 'Preparing questions…',
      startToday: 'Start today\'s test',
      settings: 'Settings',
      perDay: 'Questions per day',
      minPerQ: 'Minutes per question (0 = no timer)',
      settingsNote: 'A changed number applies from the next test (a waiting test keeps its questions).',
      progress: 'Your progress',
      progressLine1: '{0} questions in your bank · {1} photo/PDF file(s) waiting · {2} daily test(s) finished · round {3}',
      progressLine2: '{0} questions not used yet in this round · about {1} days for the whole bank',
      wrongLine: '{0} questions you got wrong — they come first in the next round.',
      editBank: 'Edit question bank / add more photos',
      backup: 'Backup',
      restore: 'Restore',
      reset: 'Reset',
      footerBefore: 'Your question bank and daily tests are saved in this browser only. Clearing browser data erases them — use ',
      footerMid: ' now and then (and ',
      footerAfter: ' on another device).',
    },
    testBuilder: {
      errTitle: 'Give the test a title.',
      errTopic: 'Give the test a topic/subject.',
      errNoQuestions: 'Add at least one question.',
      errEmpty: 'Question {0} is empty.',
      errOptions: 'Question {0}: fill at least {1} options.',
      errCorrect: 'Question {0}: select the correct option (it must be one of the filled options), or add the answer sheet.',
      errModel: 'Question {0}: add a model answer.',
      titleLabel: 'Test title',
      titlePlaceholder: 'e.g. Unit 3 Mock Test',
      durationLabel: 'Duration (min, 0 = no timer)',
      topicLabel: 'Topic / Subject',
      topicPlaceholder: 'e.g. Organic Chemistry',
      addMcq: 'Add MCQ Question',
      addSubjective: 'Add Subjective Question',
      bulkImport: 'Bulk Import',
      saveBank: 'Save Question Bank',
      saveChanges: 'Save Changes',
      saveTest: 'Save Test',
      cancel: 'Cancel',
      closeBulk: 'Close bulk import',
      bulkHintBefore: 'Paste as many questions as you want, one after another, separated by a line with just ',
      bulkHintAfter: '.',
      hideExample: 'Hide format example',
      showExample: 'Show format example',
      bulkPlaceholder: 'Paste your questions here...',
      importQuestions: 'Import Questions',
      mcq: 'MCQ',
      subjective: 'Subjective',
      moveUp: 'Move up',
      moveDown: 'Move down',
      removeQuestion: 'Remove question',
      questionPlaceholder: 'Question text',
      optionsHint: 'Options · select the correct answer',
      setCorrectAria: 'Set option {0} as correct answer',
      correct: 'Correct',
      setCorrect: 'Set correct',
      optionAria: 'Option {0} text',
      optionPlaceholder: 'Enter option {0}',
      removeOptionAria: 'Remove option {0}',
      addOption: 'Add option',
      radioHint: 'Select the radio button next to the correct option. {0}–{1} options allowed; empty options are dropped when you save.',
      modelAnswerPlaceholder: 'Model answer (shown to you after you submit, for self-grading)',
      explanationPlaceholder: 'Explanation (optional, shown in results)',
      marks: 'Marks',
      negativeMarks: 'Negative marks',
    },
    liveJoin: {
      errNotAllowed: 'This number is not on the test list or is already linked to another device. Check it or ask your host for help.',
      errOtherDevice: 'This number is already in use on another device. Ask your host to unlock it.',
      errJoin: 'Could not join. Check your internet and try again.',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid 10-digit phone number.',
      errStart: 'Could not start. Check your internet and try again.',
      unanswered: '{0} question(s) unanswered. Submit anyway?',
      submitNow: 'Submit the test now?',
      loading: 'Loading...',
      notFound: 'Test not found',
      checkCode: 'Check the code or link ({0}) and try again.',
      noCode: 'no code',
      submitted: 'Submitted ✓',
      alreadyRecorded: 'Your answers are already recorded (or the test has closed). ',
      recorded: 'Your answers have been recorded. ',
      rankingNote: 'The ranking will be shared by your host. You can safely close this page now.',
      makeOwn: 'Make your own practice tests — free',
      alreadyEnded: 'This test has already ended.',
      liveTest: 'Live test',
      questionsCount: '{0} questions',
      questionsMinutes: '{0} questions · {1} min',
      namePlaceholder: 'Your full name',
      phonePlaceholder: 'Phone number (10 digits)',
      joining: 'Joining...',
      joinTest: 'Join test',
      hostClosed: 'The host has closed this test.',
      ready: 'Ready, {0}?',
      timerStarts: '{0} minutes — the timer starts when you press Start',
      noTimer: 'No timer',
      onlyOnce: 'You can take this test only once',
      keepOpen: 'Keep this page open until you submit',
      starting: 'Starting...',
      startTest: 'Start test',
      hostEnded: 'The host has ended this test.',
      loadingTest: 'Loading test...',
      sending: 'Sending your answers...',
      sendFailed: 'Could not send your answers. Check your internet.',
      retry: 'Retry',
      submit: 'Submit',
      keepWorking: 'Keep working',
    },
    liveHost: {
      errKey: 'Could not load the answer key.',
      errCreate: 'Could not create the session.',
      errEnd: 'Could not end the test. Check your internet and try again.',
      confirmTaking: '{0} student(s) are still taking the test right now. Their unsent answers will be lost if you end it. End anyway?',
      confirmNotTaken: '{0} student(s) on the list have not taken the test. Once you end it, nobody can join. End now?',
      confirmEnd: 'End the test and show the ranking?',
      back: 'Back to tests',
      title: 'Live Test · {0}',
      intro: 'One test, many people at the same time. Everyone is ranked by marks at the end.',
      loading: 'Loading...',
      loadingSession: 'Loading session...',
      willUse: '{0} question(s) will be used',
      timerAll: 'Timer: {0} min for everyone.',
      noTimerEnd: 'No timer — you end the test yourself.',
      leftOut: '{0} question(s) left out: they have no answer key, or are short-answer questions that need self-marking.',
      creating: 'Creating...',
      create: 'Create live session',
      noGradable: 'This test has no auto-gradable questions yet.',
      live: 'LIVE — students on the list can take the test any time until you end it',
      joinCode: 'Join code',
      copyCode: 'Copy code',
      joinLink: 'Join link (share on WhatsApp / screen)',
      copyLink: 'Copy link',
      timerEach: 'Each student gets {0} min from the moment THEY press Start.',
      noTimerEach: 'No timer — each student finishes when they submit.',
      onList: 'On list',
      takingNow: 'Taking now',
      submitted: 'Submitted',
      endShow: 'End test & show ranking',
      calculating: 'Calculating ranking...',
      enrolled: 'Enrolled',
      topScore: 'Top score',
      downloadPdf: 'Download ranking PDF',
      rank: 'Rank',
      name: 'Name',
      phone: 'Phone',
      marks: 'Marks',
      time: 'Time',
      notSubmitted: 'Not submitted',
      newSession: 'Start a new live session for this test',
      noValid: 'No valid 10-digit number found ({0} line(s) skipped).',
      typeFirst: 'Type or paste phone numbers first.',
      added: '{0} added.',
      addedInvalid: '{0} added, {1} invalid skipped.',
      errSaveNumbers: 'Could not save the numbers. Check your internet and try again.',
      allowedTitle: 'Allowed students · {0} added · {1} joined',
      allowedHint: 'Only these phone numbers can join, and each number can take the test only once.',
      numbersPlaceholder: 'One per line — number, or "Name, number"\n9876543210\nRavi Kumar, 98765 43211',
      adding: 'Adding...',
      addNumbers: 'Add numbers',
      statusSubmitted: 'Submitted',
      statusJoined: 'Joined',
      statusNotJoined: 'Not joined',
      unlockTitle: 'Unlock this number so the student can join again from another phone',
      removeTitle: 'Remove from the list',
    },
    focusPlayer: {
      errLoad: 'Could not load videos',
      errNone: 'No videos found. Try a simpler topic.',
      errGeneric: 'Something went wrong. Try again.',
      skippedEarn: 'Skipped! +{0} min and a few Shorts saved to your bank 💰',
      skippedFull: 'Skipped! Your Shorts bank is full 💰',
      breakTitle: 'Nice focus! Time for your shorts?',
      breakBody: '{0} min. Your video is paused and will resume right here.',
      startShorts: 'Start shorts',
      skip: 'Skip',
      approaching: 'Approaching your break',
      back: '← Back',
      timelineLoading: 'Finding the concepts in this video…',
      timelineNone: 'Concept timeline isn\'t available for this video.',
      reason: 'Reason: {0}',
      nowTeaching: 'Now teaching',
      addNote: '+ Note',
      hideConcepts: 'Hide concepts',
      allConcepts: 'All concepts ({0})',
      addAll: 'Add all concepts to my notes',
      myNotes: 'My notes',
      addTime: '+ Time',
      notesPlaceholder: 'Write what you learn here…',
      savedAuto: 'Saved automatically',
      title: 'Focus Player',
      subtitle: 'One topic. Three videos. No distractions.',
      close: 'Close',
      topicPlaceholder: 'What do you want to learn?',
      langAny: 'Any language',
      langHi: 'Hindi',
      langEn: 'English',
      finding: 'Finding…',
      showMe: 'Show me',
      yourBank: 'Your Shorts bank',
      minutes: '{0} min',
      skippedToday: 'Skipped today: ',
      savedOpen: '{0} Shorts saved · Open →',
      locked: 'Shorts break after every {0} min of focus, {1} min each.',
      lockedNote: 'You set this once, so it stays steady.',
      breakEvery: 'Shorts break after every',
      noBreaks: 'No breaks',
      minOfFocus: '{0} min of focus',
      eachBreak: 'Each break lasts',
      chooseOnce: 'You can choose this only once.',
      pickAtLeast: 'Pick at least 1 interest to turn breaks on (up to 3)',
      pickUpTo: 'Pick up to 3 interests for your break feed',
      pickN: 'Pick {0}',
    },
  },

  hi: {
    landing: {
      getStarted: 'शुरू करें',
      dashboard: 'डैशबोर्ड',
      demo: 'डेमो',
      tagline: 'एक लर्निंग सिस्टम जो आपके दिमाग के अनुसार ढलता है — इसके उलट नहीं।',
      heroWords: ['सीखें', 'जैसा', 'आप', 'सोचते हैं'],
    },
    demo: {
      title: 'यह कैसे काम करता है',
      subtitle: 'Learning OS जो कुछ भी करता है, एक ही जगह',
      startCta: 'शुरू करें →',
      dashboardCta: 'डैशबोर्ड →',
      steps: [
        {
          icon: '',
          title: '1. हमें बताएं आप कौन हैं',
          description:
            'एक छोटा ऑनबोर्डिंग आपकी भूमिका, लक्ष्य, पसंदीदा भाषा और नाम पूछता है।',
        },
        {
          icon: '',
          title: '2. अपने हिसाब से रोडमैप पाएं',
          description:
            'सामान्य कोर्स लिस्ट के बजाय, आपको अपने लक्ष्य के हिसाब से बना टॉपिक क्रम मिलता है — साथ में एक "WHY लेयर" जो बताती है हर टॉपिक क्यों ज़रूरी है, और JEE या बोर्ड जैसी परीक्षा की तैयारी में exam-weightage बैज भी।',
        },
        {
          icon: '',
          title: '3. Video Intel',
          description:
            'हर टॉपिक के लिए चुने हुए वीडियो में से पिक करें या अपना वीडियो लॉक करें। Deep Notes ट्रांसक्रिप्ट को सेक्शन-दर-सेक्शन ब्रेकडाउन में बदल देता है ताकि दोबारा देखने की ज़रूरत न पड़े।',
        },
        {
          icon: '',
          title: '4. नोट्स',
          description:
            'आपने जो असल में देखा उससे बने ऑटो-जेनरेटेड नोट्स — इंसान जैसी लेखनी, AI बुलेट पॉइंट्स की दीवार नहीं।',
        },
        {
          icon: '',
          title: '5. Revision Engine',
          description:
            'एक साबित शेड्यूल पर स्पेस्ड रिपिटिशन (दिन 1, 3, 7, 15, 30, 60) ताकि जो सीखा वो असल में याद रहे, एक हफ़्ते में भूले नहीं।',
        },
        {
          icon: '',
          title: '6. AI Mentor',
          description:
            'कहीं अटक गए? एक मेंटर से बात करें जो सम्मान और धैर्य के साथ समझाता है और आपके बात करने के तरीके के हिसाब से ढल जाता है।',
        },
        {
          icon: '',
          title: '7. Research',
          description:
            'जब रोडमैप काफ़ी न लगे, तो किसी भी टॉपिक में AI-सहायता से गहराई में जाकर रिसर्च करें।',
        },
        {
          icon: '',
          title: '8. Progress',
          description:
            'आपकी असल एक्टिविटी से असली आंकड़े — completion %, streak, study time, retention, और एक mastery heatmap जो बिल्कुल दिखाता है कि आप कहां कमज़ोर हैं।',
        },
        {
          icon: '',
          title: '9. Test',
          description:
            'टाइमर और question palette के साथ NTA/JEE-स्टाइल एग्ज़ाम मोड। हाथ से टेस्ट बनाएं, सवाल bulk-paste करें, या अपनी किताब की फ़ोटो/PDF से import करें — AI सिर्फ़ फ़ोटो/PDF पढ़ने के लिए इस्तेमाल होता है।',
        },
        {
          icon: '',
          title: '10. Dictionary',
          description:
            'उच्चारण के साथ तुरंत शब्द खोजें, ऐप के अंदर ही — मतलब देखने के लिए कहीं और जाने की ज़रूरत नहीं।',
        },
      ],
    },
    onboarding: {
      stepTitles: [
        { title: 'आप कौन हैं?', subtitle: 'एक चुनें' },
        { title: 'आपका लक्ष्य?', subtitle: 'एक चुनें' },
        { title: 'भाषा', subtitle: 'एक चुनें' },
        { title: 'आप क्या सीखना चाहते हैं?', subtitle: 'कोई विषय या स्किल लिखें' },
        { title: 'हर हफ्ते पढ़ाई का समय', subtitle: 'हर हफ्ते के घंटे चुनें' },
        { title: 'आपका नाम', subtitle: 'टाइप करें' },
      ],
      roles: {
        student: 'छात्र',
        developer: 'डेवलपर',
        researcher: 'शोधकर्ता',
        business: 'बिज़नेस',
        exam: 'प्रतियोगी परीक्षा',
        creator: 'क्रिएटर',
      },
      goals: {
        job: 'नौकरी पाना',
        skill: 'स्किल सीखना',
        research: 'रिसर्च',
        startup: 'स्टार्टअप बनाना',
        curiosity: 'जिज्ञासा',
        mastery: 'महारत',
        teaching: 'पढ़ाना',
      },
      languages: {
        hindi: 'हिंदी',
        english: 'अंग्रेज़ी',
        hinglish: 'हिंग्लिश',
        any: 'कोई प्राथमिकता नहीं',
      },
      namePlaceholder: 'अपना नाम लिखें',
      subjectPlaceholder: 'जैसे Excel, React, अंग्रेज़ी, Physics',
      hoursLabel: 'हर हफ्ते कितने घंटे',
      hoursHint: 'इसे बाद में रोडमैप में बदल सकते हैं।',
      validationMessage: 'आगे बढ़ने से पहले यह जानकारी पूरी करें।',
      back: '← पीछे',
      continue: 'जारी रखें →',
      start: 'शुरू करें →',
      stepOf: 'Step {0} का {1}',
    },
    dashboard: {
      sidebar: {
        home: 'होम',
        roadmap: 'रोडमैप',
        revision: 'रिवीज़न',
        notes: 'नोट्स',
        videos: 'वीडियो',
        mentor: 'मेंटर',
        progress: 'प्रगति',
        research: 'रिसर्च',
        dictionary: 'शब्दकोश',
        test: 'टेस्ट',
        currentAffairs: 'करंट अफेयर्स',
      },
      greeting: {
        morning: 'सुप्रभात',
        afternoon: 'शुभ दोपहर',
        evening: 'शुभ संध्या',
        night: 'शुभ रात्रि',
      },
      tour: {
        dashboardIntro: [
          {
            title: 'रोडमैप',
            content: 'यहां आपके टॉपिक सही क्रम में हैं — पहले बुनियादी बातें। इसी क्रम में सीखना सबसे बेहतर रहेगा।',
          },
          {
            title: 'रिवीज़न',
            content: 'जिन टॉपिक को रिवाइज़ करना है, वे यहां दिखते हैं।',
          },
          {
            title: 'प्रगति',
            content: 'अपनी स्ट्रीक और कुल प्रगति यहां देख सकते हैं।',
          },
          {
            title: 'सेटिंग्स',
            content: 'यहां से अपनी प्रोफ़ाइल और प्राथमिकताएं बदल सकते हैं।',
          },
        ],
        videoPickerIntro: [
          {
            title: 'ये 3 वीडियो — एक ही टॉपिक',
            content:
              'तीनों वीडियो एक ही कॉन्सेप्ट सिखाते हैं, बस अलग तरीके से (गति, उदाहरण, संरचना)। जो आपको सबसे सही लगे, बस वही चुनकर देखें — तीनों देखने की ज़रूरत नहीं।',
          },
          {
            title: 'अलग तरीका, वही कॉन्सेप्ट',
            content: 'यह दूसरा विकल्प है — अगर पहला वाला सही न लगे, तो इसे आज़मा सकते हैं। बात वही है, बस पेश करने का तरीका अलग है।',
          },
        ],
      },
      checklist: {
        heading: 'शुरू करें',
        subheading: 'सबसे अच्छे नतीजे के लिए इन 3 चरणों को इसी क्रम में पूरा करें',
        steps: [
          {
            title: 'अपनी लर्निंग स्टाइल सेट करें',
            subtitle: 'एक छोटा AI इंटरव्यू — बेहतर वीडियो मैच मिलेंगे',
            cta: 'शुरू करें',
          },
          {
            title: 'अपना रोडमैप बनाएं',
            subtitle: 'टॉपिक का सही क्रम — पहले क्या सीखना है',
            cta: 'बनाएं',
          },
          {
            title: 'पहला वीडियो देखें',
            subtitle: 'रोडमैप के पहले टॉपिक से शुरू करें',
            cta: 'देखें',
          },
        ],
      },
      home: {
        revisionBanner: {
          overdueTitle: '{0} टॉपिक का रिवीजन बाकी है — {1} ओवरड्यू!',
          dueTitle: 'आज {0} टॉपिक रिवाइज करने हैं',
          subtitle: 'भूलिए मत — अभी कर लीजिए',
        },
        hub: {
          eyebrow: 'आपका सीखने का नेटवर्क',
          mapTitle: 'आपका लर्निंग मैप',
          noGoal: 'सीखने का लक्ष्य चुनें',
          streakChip: '{0} दिन की स्ट्रीक',
          continueEyebrow: 'जहाँ छोड़ा था वहीं से शुरू करें',
          continueTitle: 'सीखना जारी रखें',
          continueWithGoal: '{0} के साथ आगे बढ़ें',
          continueEmpty: 'एक लक्ष्य चुनें और अपना पहला लर्निंग पाथ बनाएँ',
          resumeVideo: 'वीडियो जारी रखें',
          resumeRevision: 'रिवीज़न जारी रखें',
          resumeTest: 'टेस्ट जारी रखें',
          resumeCta: 'जारी रखें',
          stoppedAt: '{0} पर रुके थे',
          resumeRevisionDetail: 'वही कार्ड, जहाँ छोड़ा था',
          resumeTestDetail: 'आपके उत्तर सेव हैं',
          resumeNote: 'नोट जारी रखें',
          resumeNoteDetail: 'वही नोट, जहाँ छोड़ा था',
          progressLabel: 'रोडमैप प्रगति',
          topicsProgress: '{1} में से {0} टॉपिक',
          consistencyTitle: 'निरंतरता',
          consistencyRange: 'पिछले {0} सप्ताह',
          dayStreakLabel: 'दिन की स्ट्रीक',
          less: 'कम',
          more: 'ज़्यादा',
          actions: { revision: 'रिवीज़न', tests: 'टेस्ट', mentor: 'AI मेंटर', review: 'दोहराएँ', practice: 'अभ्यास', ask: 'पूछें', dueCount: '{0} बाकी' },
          nextStep: { label: 'सुझाया गया अगला कदम', setupProfile: 'अपनी लर्निंग प्रोफ़ाइल बनाएँ', chooseGoal: 'सीखने का लक्ष्य चुनें', overdue: '{0} टॉपिक की रिवीज़न बाकी है', due: '{0} टॉपिक रिवीज़न के लिए तैयार हैं', openRoadmap: 'अपना लर्निंग रोडमैप खोलें' },
          space: { eyebrow: 'आपकी सीखने की जगह', hint: 'आपकी पूरी सीखने की यात्रा', show: 'लर्निंग मैप देखें', hide: 'लर्निंग मैप छिपाएँ', emptyTitle: 'आपका मैप खाली है', emptyBody: 'आगे बढ़ने के लिए लर्निंग इंजन वापस लाएँ।', restore: 'लर्निंग इंजन वापस लाएँ', coreStages: '5 मुख्य चरण', nextStep: 'अगला कदम', yourNextStep: 'आपका अगला कदम', coreStage: 'मुख्य चरण' },
          student: 'विद्यार्थी',
          youAreHere: 'आप यहाँ हैं',
          learningGoal: '{0} सीख रहे हैं',
          startsWithCuriosity: 'जिज्ञासा से शुरुआत',
          legend: { student: 'विद्यार्थी', engines: 'लर्निंग इंजन', actions: 'क्रियाएँ' },
          moreMenu: { button: 'और', searchPlaceholder: 'अपने टूल खोजें...', noMatch: 'कोई मिलता-जुलता टूल नहीं मिला।' },
          customize: { button: 'मैप बदलें', title: 'अपना लर्निंग मैप बदलें', body: 'वही इंजन रखें जो आप सबसे ज़्यादा इस्तेमाल करते हैं। मैप आपके डिवाइस पर सेव होता है और उपलब्ध होने पर सिंक होता है।', close: 'बंद करें', onMap: 'मैप पर', add: 'जोड़ें', reset: 'डिफ़ॉल्ट पर लौटें', done: 'हो गया' },
          footer: { goalOne: '{0} सक्रिय लक्ष्य', goalMany: '{0} सक्रिय लक्ष्य', profileReady: 'प्रोफ़ाइल तैयार', profileMissing: 'प्रोफ़ाइल नहीं बनी' },
          engines: {
            know: { title: 'मुझे जानें', subtitle: 'समझें कि आप कैसे सीखते हैं' },
            plan: { title: 'योजना', subtitle: 'साफ़ दिशा बनाएँ' },
            learn: { title: 'सीखें', subtitle: 'योजना को प्रगति में बदलें' },
            retain: { title: 'याद रखें', subtitle: 'सीखा हुआ टिकाएँ' },
            prove: { title: 'परखें', subtitle: 'देखें आप क्या कर सकते हैं' },
            research: { title: 'रिसर्च', subtitle: 'नए विचार खोजें' },
            dictionary: { title: 'शब्दकोश', subtitle: 'अवधारणाएँ खोजें' },
            currentAffairs: { title: 'करंट अफेयर्स', subtitle: 'जानकारी में रहें' },
          },
          tools: {
            profile: { label: 'माइंड ब्लूप्रिंट', detail: 'लर्निंग प्रोफ़ाइल' },
            roadmap: { label: 'लर्निंग रोडमैप', detail: 'आपके अगले टॉपिक' },
            videos: { label: 'वीडियो इंटेलिजेंस', detail: 'फ़ोकस के साथ सीखें' },
            notes: { label: 'नोट्स वर्कस्पेस', detail: 'अपनी सोच दर्ज करें' },
            mentor: { label: 'AI मेंटर', detail: 'पूछें और खोजें' },
            revision: { label: 'रिवीज़न रूम', detail: 'याद करें और दोहराएँ' },
            test: { label: 'टेस्ट और अभ्यास', detail: 'समझ जाँचें' },
            progress: { label: 'ग्रोथ और प्रगति', detail: 'अपनी प्रगति देखें' },
            research: { label: 'रिसर्च वर्कस्पेस', detail: 'विचार और स्रोत खोजें' },
            dictionary: { label: 'शब्दकोश खोलें', detail: 'अर्थ और अवधारणाएँ खोजें' },
            currentAffairs: { label: 'करंट अफेयर्स', detail: 'ताज़ा अपडेट पढ़ें' },
          },
        },
        learnerFallback: 'लर्नर',
        statsCards: {
          goal: 'लक्ष्य',
          pickTopic: 'टॉपिक चुनें',
          openRoadmap: 'रोडमैप खोलें',
          revision: 'रिवीज़न',
          dueSuffix: '{0} देय',
          overdueSuffix: '{0} बकाया',
          caughtUp: 'सब पूरा',
          streak: 'स्ट्रीक',
          day: 'दिन',
          days: 'दिन',
          keepGoing: 'चलते रहें',
          startToday: 'आज शुरू करें',
        },
        suggestion: { label: 'सुझाव', customCta: 'कस्टम', watchCta: 'देखें' },
        learningStyleCard: {
          titleReady: 'लर्निंग स्टाइल',
          titleNotReady: 'अपनी स्टाइल जानें',
          subtitleReady: 'प्रोफ़ाइल तैयार है — पूरी रिपोर्ट Settings में है',
          subtitleNotReady: 'बेहतर मैच के लिए छोटा क्विज़',
          detailReady:
            '8 लर्निंग डाइमेंशन सेट हैं — पेस, गहराई, संरचना और बाकी। पूरा ब्रेकडाउन Settings → "Learning Profile Report" में देखें।',
          retakeCta: 'ब्लूप्रिंट इंटरव्यू दोबारा लें',
          startCta: 'ब्लूप्रिंट इंटरव्यू शुरू करें',
          analyzeVideosCta: 'देखे गए वीडियो एनालाइज़ करें',
        },
      },
    },
    settingsModal: {
      title: 'सेटिंग्स',
      theme: 'थीम',
      nameLabel: 'नाम',
      roleLabel: 'भूमिका',
      topicLabel: 'विषय / टॉपिक',
      topicPlaceholder: 'आप क्या सीखना चाहते हैं?',
      languageLabel: 'भाषा',
      roadmapSection: {
        label: 'रोडमैप',
        hint: 'रोडमैप सिर्फ एक बार बनता है। अगर टॉपिक बहुत broad लग रहे हैं या लर्निंग स्टाइल बदली है, तो दोबारा बनाएं।',
        regenerateCta: 'रोडमैप दोबारा बनाएं',
        regeneratingCta: 'बन रहा है...',
        successMsg: 'नया रोडमैप बन गया।',
        errorMsg: 'कुछ गड़बड़ हो गई, दोबारा कोशिश करें।',
      },
      learningProfileSection: {
        label: 'लर्निंग प्रोफ़ाइल रिपोर्ट',
        hint: 'यह सिर्फ मांगने पर दिखती है — होम पेज पर सिर्फ छोटा सारांश होता है।',
        viewCta: 'पूरी रिपोर्ट देखें',
        hideCta: 'रिपोर्ट छुपाएं',
        dims: {
          pace: 'गति',
          practical: 'व्यावहारिक',
          structure: 'संरचना',
          depth: 'गहराई',
          language: 'भाषा',
          storytelling: 'कहानी शैली',
          repetition: 'दोहराव',
          reliability: 'विश्वसनीयता',
        },
      },
      saveCta: 'सेव करें',
      deadlineNone: 'कोई नहीं',
      accountSection: {
        label: 'अकाउंट',
        signedInAs: '{0} के रूप में साइन इन है',
        signOutCta: 'साइन आउट',
      },
    },
    customPlaylistModal: {
      title: 'कस्टम प्लेलिस्ट',
      topicLabel: 'टॉपिक',
      topicPlaceholder: 'जैसे, Django basics',
      hoursLabel: 'घंटे / सप्ताह',
      deadlineLabel: 'डेडलाइन',
      quickLabel: 'क्विक:',
      loadingCta: 'वीडियो ढूंढ रहा हूं...',
      noProfileHint: 'बेहतर मैच के लिए पहले क्विज़ पूरा करें',
      generateCta: 'बनाएं',
      generatingCta: 'बन रहा है...',
    },
    learningQuiz: {
      assessmentLabel: 'लर्निंग स्टाइल असेसमेंट',
      quickCheckBadge: 'क्विक चेक',
      lastOneBadge: 'आखिरी सवाल',
      hintText: 'ईमानदारी से जवाब दो — यह तय करेगा कि आपके लिए कौन से वीडियो चुने जाएं।',
      honestNote: 'कोई भी जवाब गलत नहीं है — बस ईमानदार रहो।',
      questions: [
        {
          id: 'q1_pace',
          prompt: 'एक घंटे में एग्ज़ाम के लिए एक नया टॉपिक सीखना है। कौन सा वीडियो चुनोगे?',
          options: [
            { key: 'A', text: 'मीडियम लेंथ वीडियो जो थोड़ा कॉन्टेक्स्ट देता है, फिर मुख्य बातें' },
            { key: 'B', text: '45 मिनट का डिटेल्ड वीडियो — सब कुछ समझाता है, लेकिन पूरा देखने का समय न मिले' },
            { key: 'C', text: 'तेज़ 15 मिनट का वीडियो — सीधे मुख्य बातें, डाउट आया तो क्लैरिटी नहीं मिलेगी' },
            { key: 'D', text: 'वीडियो की जगह एक छोटा लिखित सारांश पढ़ना, जल्दी खत्म' },
          ],
        },
        {
          id: 'q2_theory_practical',
          prompt: 'नया कॉन्सेप्ट सीखने के लिए कौन सा टीचर चुनोगे?',
          options: [
            { key: 'A', text: 'थोड़ी थ्योरी, फिर सीधे एक उदाहरण — दोनों का मिक्स' },
            { key: 'B', text: 'सीधे फॉर्मूला/तरीका देता है — तुरंत काम शुरू, "क्यों" खुद पता लगाना होगा' },
            { key: 'C', text: 'पहले पूरा "क्यों" समझाता है — कॉन्फिडेंस मिलेगा, शुरू होने में देर लगेगी' },
            { key: 'D', text: 'सिर्फ प्रैक्टिस प्रॉब्लम देता है, कोई एक्सप्लेनेशन नहीं — करते-करते सीखो' },
          ],
        },
        {
          id: 'q3_structure',
          prompt: 'ग्रुप स्टडी के लिए कंटेंट चुनना है।',
          options: [
            { key: 'A', text: 'फिक्स्ड-ऑर्डर प्लेलिस्ट — सबको एक ही क्रम फॉलो करना होगा, कोई फ्लेक्सिबिलिटी नहीं' },
            { key: 'B', text: 'एक लूज़ रोडमैप है, टॉपिक का क्रम थोड़ा फ्लेक्सिबल' },
            { key: 'C', text: 'सिर्फ एक प्लेलिस्ट — जो इंटरेस्टिंग लगे वही पहले देखो, कोई फिक्स्ड ऑर्डर नहीं' },
            { key: 'D', text: 'कुछ भी ऑर्गनाइज़्ड नहीं है — जहां क्यूरियोसिटी ले जाए' },
          ],
        },
        {
          id: 'q4_language',
          prompt: 'एक ही टॉपिक के लिए दो टीचर उपलब्ध हैं।',
          options: [
            { key: 'A', text: 'बिल्कुल सिंपल रोज़मर्रा की भाषा — कोई टेक्निकल टर्म नहीं' },
            { key: 'B', text: 'टेक्निकल/सटीक भाषा — एग्ज़ैक्ट है, समझने में एक्स्ट्रा मेहनत लगती है' },
            { key: 'C', text: 'सिंपल भाषा, लेकिन कभी-कभी एक टेक्निकल टर्म आता है (समझाकर)' },
            { key: 'D', text: 'जार्गन-हैवी, प्रोफेशनल/इंडस्ट्री भाषा, कम एक्सप्लेनेशन के साथ' },
          ],
        },
        {
          id: 'q5_repetition',
          prompt: 'एग्ज़ाम से पहले रिवीज़न स्ट्रेटेजी चुननी है।',
          options: [
            { key: 'A', text: 'एक बार देखा हुआ टॉपिक दोबारा नहीं छूना, जब तक कोई खास डाउट न हो' },
            { key: 'B', text: 'कम नए टॉपिक, जो देखा है उसे 2-3 बार रिवाइज़ करो पक्का करने के लिए' },
            { key: 'C', text: 'ज़्यादा नए टॉपिक कवर करो — जो एक बार देख लिया उसे रिपीट मत करो' },
            { key: 'D', text: 'हर टॉपिक को कई बार दोहराना, चाहे नए टॉपिक छूट जाएं' },
          ],
        },
        {
          id: 'q6_depth',
          prompt: 'कॉन्सेप्ट में "क्या" करना है समझ आ गया। टीचर पूछ रहा है — आगे बढ़ें या "क्यों" वाले हिस्से में जाएं?',
          options: [
            { key: 'A', text: 'थोड़ा "क्यों" देख लो, फिर आगे बढ़ो' },
            { key: 'B', text: 'आगे बढ़ो — काम हो रहा है, "क्यों" बाद में देख लेंगे' },
            { key: 'C', text: 'जब तक रूट कॉज़ समझ न आए, आगे बढ़ना ही नहीं चाहता/चाहती' },
            { key: 'D', text: '"क्यों" में इंटरेस्ट नहीं, बस रिज़ल्ट चाहिए जल्दी' },
          ],
        },
        {
          id: 'q7_storytelling',
          prompt: 'एक कॉन्सेप्ट दो तरीकों से एक्सप्लेन हो सकता है।',
          options: [
            { key: 'A', text: 'एक कहानी/केस-स्टडी के ज़रिए — कॉन्सेप्ट धीरे-धीरे रिवील होता है' },
            { key: 'B', text: 'छोटे रियल-लाइफ उदाहरण के साथ, सीधे पॉइंट पर' },
            { key: 'C', text: 'एक एनालॉजी/कहानी के साथ, जिसमें इमोशनल कनेक्ट भी हो' },
            { key: 'D', text: 'सीधे डेफिनिशन और फॉर्मूला — डायरेक्ट, कोई एक्स्ट्रा बातें नहीं' },
          ],
        },
        {
          id: 'q8_prior_knowledge',
          prompt: 'बिल्कुल नया सब्जेक्ट शुरू कर रहे हो जिसके बारे में कुछ नहीं पता।',
          options: [
            { key: 'A', text: 'थोड़ी बेसिक बैकग्राउंड पहले चाहिए होती है — पूरी ज़ीरो से नहीं' },
            { key: 'B', text: 'आमतौर पर कुछ न कुछ रिलेटेड पहले से पता होता है जिससे कनेक्ट कर लेता/लेती हूं' },
            { key: 'C', text: 'ज़ीरो से शुरू करना कम्फर्टेबल लगता है — कोई जल्दी नहीं' },
            { key: 'D', text: 'ज़्यादातर नए सब्जेक्ट्स में भी कुछ ओवरलैप मिल ही जाता है पुराने नॉलेज से' },
          ],
        },
        {
          id: 'q9_pace_check',
          prompt: 'एक ही टॉपिक के लिए दो ऑनलाइन कोर्स मिलते हैं — दोनों से एक जैसा रिज़ल्ट मिलेगा।',
          options: [
            { key: 'A', text: 'कोर्स B — 2 महीने का, थॉरो — थॉरो होना ज़्यादा ज़रूरी है' },
            { key: 'B', text: 'कोर्स A — 2 हफ्ते का, फास्ट — जल्दी खत्म करना है' },
            { key: 'C', text: 'बीच का कोई ऑप्शन चाहिए — न बहुत फास्ट, न बहुत स्लो' },
            { key: 'D', text: 'कोई भी चलेगा, जब तक कंटेंट अच्छा हो' },
          ],
        },
        {
          id: 'q10_repetition_check',
          prompt: 'क्विज़ में गलत आंसर आया किसी कॉन्सेप्ट पे जो "समझ में आ गया" लगा था।',
          options: [
            { key: 'A', text: 'रुककर वापस से पूरा कॉन्सेप्ट देखना पड़ेगा' },
            { key: 'B', text: 'बस एक गलती थी, आगे बढ़ता/बढ़ती हूं' },
            { key: 'C', text: 'सिर्फ वही स्पेसिफिक पार्ट दोबारा देख लूंगा/लूंगी, पूरा नहीं' },
            { key: 'D', text: 'किसी से पूछ लूंगा/लूंगी, खुद दोबारा नहीं देखूंगा/देखूंगी' },
          ],
        },
        {
          id: 'q11_language_check',
          prompt: 'आर्टिकल पढ़ते वक्त एक नया टेक्निकल टर्म आता है जिसका मतलब कॉन्टेक्स्ट से गेस हो सकता है।',
          options: [
            { key: 'A', text: 'थोड़ा सोचकर गेस करता/करती हूं, फिर कन्फर्म करने की कोशिश करता/करती हूं' },
            { key: 'B', text: 'गेस करके आगे बढ़ जाता/जाती हूं — फ्लो ज़रूरी है' },
            { key: 'C', text: 'रुककर एग्ज़ैक्ट मतलब ढूंढता/ढूंढती हूं पहले' },
            { key: 'D', text: 'उस आर्टिकल को छोड़ देता/देती हूं, कोई और सोर्स ढूंढता/ढूंढती हूं' },
          ],
        },
      ],
      honestyQuestion: {
        prompt: 'यह क्विज़ भरते वक्त क्या सोचा — "कौन सा आंसर मुझे ज़्यादा सीरियस/एडवांस्ड लर्नर दिखाएगा"?',
        options: [
          { value: 'A', label: 'नहीं, जो एक्चुअली फील हुआ वही चुना' },
          { value: 'B', label: 'थोड़ा सोचा, लेकिन ज़्यादातर ईमानदार रहा/रही' },
          { value: 'C', label: 'हां, थोड़ा ध्यान में था' },
          { value: 'D', label: 'आंसर नहीं देना चाहता/चाहती' },
        ],
      },
    },
    blueprintInterview: {
      headerTitle: 'AI ब्लूप्रिंट इंटरव्यू',
      progress: { complete: 'पूरा हुआ!', analyzing: 'आपके जवाबों को एनालाइज़ किया जा रहा है...', questionOf: 'सवाल {0} / {1}' },
      backCta: '← पिछला सवाल',
      analyzingText: 'आपके जवाबों को गहराई से एनालाइज़ कर रहे हैं...',
      resultSection: {
        mindMapTitle: 'आपका माइंड मैप',
        mindScoreLabel: 'माइंड स्कोर',
        reportTitle: 'आपका लर्निंग ब्लूप्रिंट',
      },
      errorRetryCta: 'फिर कोशिश करें',
      genericError: 'एनालिसिस फेल हो गया।',
      doneCta: 'पूरा हुआ',
      dimensionLabels: {
        pace: 'गति',
        practical: 'व्यावहारिक',
        structure: 'संरचना',
        depth: 'गहराई',
        language: 'भाषा',
        storytelling: 'कहानी शैली',
        repetition: 'दोहराव',
        priorKnowledge: 'पूर्व ज्ञान',
      },
      questions: [
        {
          id: 'q1',
          text: 'आपको बिल्कुल नई स्किल सीखनी है — पहले आप नैचुरली क्या करते हैं?',
          options: [
            { key: 'A', text: 'सबसे अच्छा वीडियो या रिसोर्स ढूंढता/ढूंढती हूं — विज़ुअल एक्सप्लेनेशन से सीधे समझ आ जाता है' },
            { key: 'B', text: 'सीधे एक छोटा काम try करता/करती हूं — करते-करते चीज़ें क्लियर होती हैं' },
            { key: 'C', text: 'पहले पूरा स्ट्रक्चर समझता/समझती हूं — सिस्टेमेटिकली आगे बढ़ना बेहतर लगता है' },
            { key: 'D', text: 'किसी एक्सपीरियंस्ड इंसान से बात करता/करती हूं — रियल एक्सपीरियंस से जो सीखा वो किताबों में नहीं मिलता' },
          ],
        },
        {
          id: 'q2',
          text: 'बहुत मेहनत के बाद भी रिज़ल्ट expected नहीं आया — आप क्या करते हैं?',
          options: [
            { key: 'A', text: 'डीप्ली एनालाइज़ करता/करती हूं — एग्ज़ैक्ट पॉइंट ढूंढता/ढूंढती हूं जहां चीज़ मिस हुई' },
            { key: 'B', text: 'थोड़ा स्पेस लेता/लेती हूं — क्लियर माइंड से वापस आना ज़्यादा इफेक्टिव होता है' },
            { key: 'C', text: 'तुरंत अलग अप्रोच try करता/करती हूं — मोमेंटम बनाना ज़रूरी है' },
            { key: 'D', text: 'किसी trusted इंसान से बात करता/करती हूं — बाहर का perspective मददगार होता है' },
          ],
        },
        {
          id: 'q3',
          text: 'कोई टॉपिक पढ़ते वक्त एक ऐसी चीज़ मिली जो सीधे काम नहीं आएगी — आप क्या करते हैं?',
          options: [
            { key: 'A', text: 'रुककर समझता/समझती हूं — अधूरी समझ के साथ आगे बढ़ना सूट नहीं करता' },
            { key: 'B', text: 'नोट करता/करती हूं — रिलेवेंट टाइम पे वापस आऊंगा/आऊंगी' },
            { key: 'C', text: 'उस चीज़ को गहराई से एक्सप्लोर करना शुरू करता/करती हूं — क्यूरियोसिटी मुझे ले जाती है' },
            { key: 'D', text: 'फोकस गोल पे रखता/रखती हूं — जो सीधे काम आए वो पहले' },
          ],
        },
        {
          id: 'q4',
          text: 'एक ज़रूरी फैसला लेना है और इनफॉर्मेशन इनकम्प्लीट है — आप?',
          options: [
            { key: 'A', text: 'पहले और डेटा गैदर करता/करती हूं — इन्फॉर्म्ड डिसीज़न बेहतर होता है' },
            { key: 'B', text: 'पुराने पैटर्न देखता/देखती हूं — मिलती-जुलती स्थितियों ने क्या सुझाया' },
            { key: 'C', text: 'जो भी इन्फॉर्मेशन available है उसी से डिसाइड करता/करती हूं — परफेक्ट टाइमिंग कभी नहीं आती' },
            { key: 'D', text: 'किसी trusted इंसान का perspective लेता/लेती हूं — ब्लाइंड स्पॉट्स कवर हो जाते हैं' },
          ],
        },
        {
          id: 'q5',
          text: 'कोई कॉम्प्लेक्स कॉन्सेप्ट समझ नहीं आ रहा — कौन सा अप्रोच आपके लिए काम करता है?',
          options: [
            { key: 'A', text: 'रियल लाइफ से कनेक्ट करता/करती हूं — "यह बिल्कुल ऐसा है जैसे..." से चीज़ें क्लिक करती हैं' },
            { key: 'B', text: 'विज़ुअल फ्लो बना लेता/लेती हूं — डायग्राम में देखा तो क्लियर हो जाता है' },
            { key: 'C', text: 'खुद एक्सपेरिमेंट करता/करती हूं — हैंड्स-ऑन होने के बाद थ्योरी सेटल होती है' },
            { key: 'D', text: 'कई बार पढ़ता/पढ़ती हूं — रिपीटिशन से गहरी क्लैरिटी आती है' },
          ],
        },
        {
          id: 'q6',
          text: '2 घंटे का डीप टॉपिक पढ़ रहे हैं — 45 मिनट बाद नैचुरली क्या होता है?',
          options: [
            { key: 'A', text: 'फ्लो में हूं — फोकस्ड रहना मुझे आता है, टाइम का पता नहीं चलता' },
            { key: 'B', text: 'छोटा मेंटल ब्रेक लेता/लेती हूं — रीचार्ज करके वापस आता/आती हूं, प्रोडक्टिविटी बेहतर रहती है' },
            { key: 'C', text: 'टॉपिक स्विच करता/करती हूं — वैरायटी से मेरी एनर्जी मेंटेन रहती है' },
            { key: 'D', text: 'काफी प्रोग्रेस कर चुका/चुकी हूं — एफिशिएंट पेस में काम करता/करती हूं' },
          ],
        },
        {
          id: 'q7',
          text: 'कोई नई चीज़ सीखने के लिए आपके लिए आइडियल फॉर्मेट कौन सा है?',
          options: [
            { key: 'A', text: 'फोकस्ड शॉर्ट वीडियो — कॉन्साइज़, टू द पॉइंट, टाइम का रिस्पेक्ट' },
            { key: 'B', text: 'डिटेल्ड कॉम्प्रिहेंसिव वीडियो — एक जगह पूरी पिक्चर मिलना बेहतर लगता है' },
            { key: 'C', text: 'लिखित कंटेंट — अपनी पेस पर पढ़ना मेरे लिए ज़्यादा इफेक्टिव है' },
            { key: 'D', text: 'प्रोजेक्ट-बेस्ड लर्निंग — सीधे बनाते हुए सीखना नैचुरल लगता है' },
          ],
        },
        {
          id: 'q8',
          text: 'कोई टीचर वीडियो में टेक्निकल जार्गन यूज़ कर रहा है बिना एक्सप्लेन किए — आप क्या करते हैं?',
          options: [
            { key: 'A', text: 'तुरंत रुककर वर्ड का मतलब सर्च करता/करती हूं — बिना समझे आगे बढ़ना सही नहीं लगता' },
            { key: 'B', text: 'कॉन्टेक्स्ट से ही मतलब निकाल लेता/लेती हूं और आगे बढ़ता/बढ़ती रहता/रहती हूं — जार्गन से प्रॉब्लम नहीं होती' },
            { key: 'C', text: 'सिंपलर रिसोर्स ढूंढ लेता/लेती हूं जहां आसान भाषा में समझाया हो' },
            { key: 'D', text: 'उन वर्ड्स को नोट कर लेता/लेती हूं, बाद में एक साथ सबको क्लैरिफाई करता/करती हूं' },
          ],
        },
        {
          id: 'q9',
          text: 'किसी ने एक नया कॉन्सेप्ट आपको रियल-लाइफ स्टोरी या एनालॉजी के ज़रिए समझाया — आपको कैसा लगता है?',
          options: [
            { key: 'A', text: 'बहुत हेल्पफुल — स्टोरी से कॉन्सेप्ट हमेशा के लिए याद रह जाता है' },
            { key: 'B', text: 'थोड़ा हेल्पफुल है, लेकिन मैं सीधे टेक्निकल/क्लियर डेफिनिशन प्रेफर करता/करती हूं' },
            { key: 'C', text: 'डिपेंड करता है — अगर स्टोरी genuinely रिलेवेंट है तभी काम आती है, वरना टाइम वेस्ट लगता है' },
            { key: 'D', text: 'स्टोरी याद रह जाती है लेकिन एक्चुअल कॉन्सेप्ट नहीं — इसलिए मैं ऐसी चीज़ें अवॉइड करता/करती हूं' },
          ],
        },
        {
          id: 'q10',
          text: 'एक मुश्किल कॉन्सेप्ट सीखने के एक हफ्ते बाद, आप उसे नैचुरली कितनी बार रिवाइज़ करते हैं?',
          options: [
            { key: 'A', text: 'एक बार अच्छे से समझ लिया तो दोबारा ज़रूरत नहीं पड़ती' },
            { key: 'B', text: '2-3 बार ज़रूर रिवाइज़ करता/करती हूं, तभी कॉन्फिडेंस आता है' },
            { key: 'C', text: 'सिर्फ जब एक्चुअली यूज़ करना हो तब रिवाइज़ करता/करती हूं, वरना नहीं' },
            { key: 'D', text: 'नोट्स बना लेता/लेती हूं और बीच-बीच में ग्लांस मारता/मारती रहता/रहती हूं' },
          ],
        },
        {
          id: 'q11',
          text: 'नया टॉपिक शुरू करते वक्त, अगर वो किसी पुरानी चीज़ से रिलेटेड है जो आप पहले से जानते हैं — आप क्या करते हैं?',
          options: [
            { key: 'A', text: 'तुरंत कनेक्ट करता/करती हूं — "यह तो उस जैसा ही है" — नया सीखना आसान हो जाता है' },
            { key: 'B', text: 'पुरानी नॉलेज को साइड रखकर बिल्कुल फ्रेश स्टार्ट करता/करती हूं, कन्फ्यूज़न से बचने के लिए' },
            { key: 'C', text: 'थोड़ा कनेक्ट करता/करती हूं लेकिन ज़्यादा डिपेंडेंट नहीं होता — केस बाय केस' },
            { key: 'D', text: 'मुझे पुराना कॉन्सेप्ट पहले रिवाइज़ करना पड़ता है, वरना नया समझ नहीं आता' },
          ],
        },
      ],
    },
    blueprintVerdicts: {
      pace: {
        high: 'आप फास्ट-पेस्ड लर्नर हैं — लंबी चीज़ों को स्किम करके सीधे essence पकड़ लेते हैं।',
        mid: 'आपका पेस बैलेंस्ड है — न बहुत स्लो, न बहुत फास्ट।',
        low: 'आपको थोरो, स्लो-पेस्ड कंटेंट चाहिए — जल्दी में चीज़ें छूट जाती हैं।',
      },
      theoryVsPractical: {
        high: 'आप हैंड्स-ऑन सीखते हैं — पहले करके देखना, फिर समझना आपका स्टाइल है।',
        mid: 'थ्योरी और प्रैक्टिकल दोनों का मिक्स आपके लिए काम करता है।',
        low: 'आपको पहले ठोस थ्योरी चाहिए, उसके बाद ही प्रैक्टिकल में कॉन्फिडेंस आता है।',
      },
      structureNeed: {
        high: 'आपको क्लियर, स्टेप-बाय-स्टेप स्ट्रक्चर चाहिए — फ्लेक्सिबल/रैंडम कंटेंट कन्फ्यूज़ करता है।',
        mid: 'थोड़ा स्ट्रक्चर मददगार है, लेकिन पूरी रिजिडिटी ज़रूरी नहीं।',
        low: 'आप फ्लेक्सिबल लर्नर हैं — स्ट्रक्चर की ज़्यादा ज़रूरत नहीं पड़ती।',
      },
      depth: {
        high: 'आपको रूट-कॉज़ तक जाना पसंद है — सरफेस-लेवल एक्सप्लेनेशन संतुष्ट नहीं करता।',
        mid: 'आप ज़रूरत के हिसाब से गहराई में जाते हैं, हमेशा नहीं।',
        low: 'सरफेस-लेवल समझ आपके लिए काफी है — गहराई में जाने से पेस स्लो होता है।',
      },
      languageComplexity: {
        high: 'टेक्निकल जार्गन से आपको प्रॉब्लम नहीं — कॉम्प्लेक्स वोकैबुलरी के साथ कम्फर्टेबल हैं।',
        mid: 'थोड़ा जार्गन चलता है, लेकिन बहुत टेक्निकल भाषा कन्फ्यूज़ कर सकती है।',
        low: 'आपको सिंपल, रोज़मर्रा की भाषा में समझाया जाना चाहिए — जार्गन से दूरी रखते हैं।',
      },
      storytelling: {
        high: 'रियल-लाइफ स्टोरीज़ और एनालॉजीज़ से कॉन्सेप्ट आपके दिमाग में हमेशा के लिए बैठ जाते हैं।',
        mid: 'स्टोरीज़ मदद करती हैं, लेकिन हर जगह ज़रूरी नहीं।',
        low: 'आपको डायरेक्ट, टू-द-पॉइंट एक्सप्लेनेशन पसंद है — स्टोरीज़ से डिस्ट्रैक्ट हो सकते हैं।',
      },
      repetitionNeed: {
        high: 'आपको गहरी क्लैरिटी के लिए कई बार रिवीज़न चाहिए — एक बार पढ़ना काफी नहीं।',
        mid: 'थोड़ा रिवीज़न मददगार होता है, लेकिन ज़्यादा ज़रूरत नहीं।',
        low: 'एक बार समझ लिया तो दोबारा रिवाइज़ करने की ज़रूरत कम ही पड़ती है।',
      },
      priorKnowledgeComfort: {
        high: 'नए टॉपिक्स को पुरानी नॉलेज से कनेक्ट करके आप जल्दी सीखते हैं।',
        mid: 'कभी-कभी पूर्व ज्ञान से कनेक्ट करते हैं, हमेशा नहीं।',
        low: 'आपको फ्रेश स्टार्ट पसंद है — पुरानी नॉलेज से कनेक्ट करना ज़रूरी नहीं लगता।',
      },
    },
    authErrors: {
      sessionExpired: 'सेशन नहीं मिल पा रहा, दोबारा साइन इन करें।',
      emailAlreadyInUse: 'यह ईमेल पहले से रजिस्टर्ड है — साइन इन करें।',
      weakPassword: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      invalidEmail: 'ईमेल सही फॉर्मेट में नहीं है।',
      wrongPassword: 'गलत पासवर्ड।',
      userNotFound: 'यह ईमेल रजिस्टर्ड नहीं है।',
      operationNotAllowed: 'Email/Password साइन-इन Firebase Console में enable नहीं है।',
      unauthorizedDomain: 'यह वेबसाइट डोमेन Firebase Console में authorized नहीं है।',
      popupBlocked: 'ब्राउज़र ने पॉपअप ब्लॉक कर दिया — पॉपअप allow करें और दोबारा कोशिश करें।',
      popupClosedByUser: 'Google पॉपअप बंद हो गया साइन-इन पूरा होने से पहले।',
      genericAuthError: 'कुछ गड़बड़ हो गई, दोबारा कोशिश करें।',
    },
    authScreen: {
      signOutBtn: 'साइन आउट ({0})',
      subtitleCreate: 'नया अकाउंट बनाएं',
      subtitleSignin: 'अपने अकाउंट से साइन इन करें',
      namePlaceholder: 'नाम',
      emailPlaceholder: 'ईमेल',
      passwordPlaceholder: 'पासवर्ड',
      createAccountCta: 'अकाउंट बनाएं',
      signInCta: 'साइन इन',
      orDivider: 'या',
      googleCta: 'Google से जारी रखें',
      switchToSignin: 'पहले से अकाउंट है? साइन इन करें',
      switchToCreate: 'नए यूज़र हैं? अकाउंट बनाएं',
      validationEmailPassword: 'सही ईमेल और कम से कम 6 अक्षरों का पासवर्ड डालें।',
      validationName: 'अपना नाम डालें।',
    },
    authPrompt: {
      signInButton: 'साइन इन',
      guestTitle: 'अपना फ्री अकाउंट बनाएं',
      featureTitle: '{0} इस्तेमाल करने के लिए साइन इन करें',
      subtitle: 'बस कुछ सेकंड लगते हैं। गेस्ट के रूप में आपने जो भी किया, वो सब सुरक्षित रहेगा।',
      notNow: 'अभी नहीं',
      lockedTitle: 'आगे बढ़ने के लिए साइन इन करें',
      lockedBody: '{0} के लिए फ्री अकाउंट चाहिए। आपका Mind Blueprint, वीडियो सर्च और गेस्ट के रूप में किया गया सब कुछ सुरक्षित रहेगा।',
      lockedCta: 'साइन इन करें या अकाउंट बनाएं',
      roadmapPending: 'साइन इन करते ही आपका रोडमैप बन जाएगा।',
      guestBadge: 'गेस्ट',
      guestAccountNote: 'आप Learning OS को गेस्ट के रूप में इस्तेमाल कर रहे हैं। रोडमैप, नोट्स, टेस्ट, मेंटर और बाकी सब खोलने के लिए साइन इन करें।',
    },
    loadingScreen: {
      loading: 'लोड हो रहा है...',
      slow: 'इस बार थोड़ा ज़्यादा समय लग रहा है। कृपया अपना इंटरनेट कनेक्शन जाँच लें।',
      retry: 'फिर से कोशिश करें',
    },
    caChip: {
      doneTitle: 'आज के करंट अफेयर्स पूरे — {0}/{1}',
      pendingTitle: 'आज के करंट अफेयर्स तैयार हैं',
      streak: '{0} दिन की स्ट्रीक',
      cta: 'शुरू करें',
    },
    errorBoundary: {
      title: 'कुछ गलत हो गया',
      body: 'ऐप में एक एरर आ गई। रीलोड try करें — अगर प्रॉब्लम बनी रहे तो लोकल डेटा क्लियर करके रीलोड करें (प्रोग्रेस/रोडमैप वापस नहीं मिलेगा, इसलिए पहले सिर्फ रीलोड try करें)।',
      reloadCta: 'रीलोड',
      clearDataCta: 'लोकल डेटा क्लियर करके रीलोड करें',
      clearWarn: 'इससे इस डिवाइस पर सेव सब कुछ मिट जाएगा: आपकी नोट्स की सूची, डेली-टेस्ट का प्रश्न बैंक, रिवीज़न प्रोग्रेस और सेटिंग्स। साइन-इन खाते का डेटा क्लाउड से वापस आ सकता है, पर सब कुछ नहीं। पक्का न हो तो पहले कॉपी सेव कर लें।',
      saveCopyCta: 'मेरे डेटा की कॉपी (फ़ाइल) सेव करें',
      clearConfirmCta: 'हाँ, मिटाकर रीलोड करें',
      cancelCta: 'रद्द करें',
    },
    deepDiveChat: {
      badge: 'डीप डाइव · वैकल्पिक',
      questionOf: '{0} / {1}',
      answerPlaceholder: 'अपना जवाब यहां लिखें...',
      submitCta: 'सबमिट करें',
      nextCta: 'अगला',
      processingText: 'प्रोफ़ाइल अपडेट हो रही है...',
      closeCta: 'बंद करें',
      errors: {
        noResponse: 'जवाब समझ नहीं आया, फिर से कोशिश करें या स्किप करें।',
        noProfile: 'पहले क्विज़ पूरा करें।',
        generic: 'कुछ गड़बड़ हो गई।',
      },
    },
    deepDiveQuestions: [
      'कोई हाल का टॉपिक बताइए जो आपको समझने में दिक्कत हुई — एग्ज़ैक्ट प्रॉब्लम क्या थी?',
      'जब कोई कॉन्सेप्ट अच्छे से "क्लिक" हो जाता है आपके लिए, वो मोमेंट कैसा होता है? एक उदाहरण दीजिए।',
      'कल से एक बिल्कुल नया सब्जेक्ट शुरू करना हो जिसमें कुछ पता नहीं — सबसे पहला कदम क्या लेंगे?',
    ],
    tasteOnboarding: {
      badge: 'वीडियो टेस्ट · क्विज़ का विकल्प',
      formTitle: 'वो वीडियो दें जो आप पहले से पूरे देख चुके हैं',
      formSubtitle: 'कम से कम {0} वीडियो, हर एक {1}+ मिनट का — किसी भी टॉपिक पे। इससे आपकी लर्निंग स्टाइल क्विज़ से नहीं, असली वीडियो से समझी जाती है।',
      urlPlaceholder: 'https://youtube.com/watch?v=...',
      watchedCheckbox: 'मैंने यह वीडियो पूरा देखा है',
      linkNotRecognized: '(लिंक समझ नहीं आया)',
      addAnotherCta: '+ एक और वीडियो जोड़ें',
      analyzeCta: '{0} वीडियो एनालाइज़ करें',
      validationHint: 'हर वीडियो के लिए लिंक वैलिड हो और "पूरा देखा है" चेक्ड हो।',
      analyzingText: 'वीडियो एनालाइज़ हो रहे हैं — थोड़ा समय लगेगा...',
      videoFallbackLabel: 'वीडियो {0}',
      doneTitle: 'प्रोफ़ाइल अपडेट हो गई',
      doneSubtitle: '{0} वीडियो{1} के एनालिसिस से बनाया गया',
      doneCta: 'पूरा हुआ',
      retryCta: 'फिर कोशिश करें',
      errors: { noneAnalyzed: 'कोई भी वीडियो एनालाइज़ नहीं हो पाया। लिंक चेक करके फिर कोशिश करें।' },
    },
    revisionTasks: {
      day1: 'गहराई से पढ़ो — समझो WHY, सिर्फ WHAT नहीं',
      day3: 'इसे 3-4 अलग रियल उदाहरणों पर अप्लाई करो',
      day7: 'किसी को समझाकर सिखाओ — बिना नोट्स देखे',
      day15: 'एडवांस्ड एप्लिकेशन्स और एज केसेस ढूंढो',
      day30: 'रिलेटेड कॉन्सेप्ट्स से कनेक्ट करो, पैटर्न देखो',
      day60: 'फाइनल रिकॉल चेक — बिना देखे पूरा एक्सप्लेन करो',
      fallback: 'इस टॉपिक को रिवाइज़ करो',
    },
    testScreen: {
      title: 'टेस्ट',
      subtitle: 'आधिकारिक टेस्ट दें, या अभ्यास के लिए अपना खुद का बनाएँ।',
      list: {
        dailyTitle: 'डेली टेस्ट',
        dailyEmpty: 'एक बार सेट करें — हर दिन नया टेस्ट',
        dailyPending: 'आज का टेस्ट इंतज़ार कर रहा है',
        dailyReady: 'आज का टेस्ट तैयार है',
        dailyDone: 'आज के लिए पूरा',
        open: 'खोलें',
        officialTests: 'आधिकारिक टेस्ट',
        myTests: 'मेरे टेस्ट',
        createNew: 'नया टेस्ट बनाएँ',
        noTestsYet: 'आपने अभी कोई टेस्ट नहीं बनाया — ऊपर अपने सवाल जोड़ें।',
        questionsOne: '{0} सवाल',
        questionsMany: '{0} सवाल',
        minutes: '{0} मिनट',
        noTimer: 'कोई टाइमर नहीं',
        live: 'लाइव',
        runLive: 'लाइव चलाएँ',
        takeTest: 'टेस्ट दें',
        editTest: 'टेस्ट संपादित करें',
        deleteTest: 'टेस्ट हटाएँ',
        pastAttempts: 'पिछले प्रयास',
      },
      instructions: {
        duration: 'अवधि',
        noLimit: 'कोई सीमा नहीं',
        totalMarks: 'कुल अंक',
        mcq: 'बहुविकल्पीय सवाल',
        subjective: 'विषयपरक सवाल',
        legendTitle: 'प्रश्न पैलेट संकेत',
        notVisited: 'अभी देखा नहीं',
        notAnswered: 'देखा, उत्तर नहीं दिया',
        answered: 'उत्तर दिया',
        marked: 'समीक्षा के लिए चिह्नित (अंक नहीं गिने जाएँगे)',
        answeredMarked: 'उत्तर दिया और समीक्षा के लिए चिह्नित (अंक गिने जाएँगे)',
        start: 'टेस्ट शुरू करें',
        back: 'वापस',
      },
      taking: {
        questionOf: 'सवाल {0} / {1}',
        submit: 'टेस्ट जमा करें',
        multipleChoice: 'बहुविकल्पीय',
        shortAnswer: 'संक्षिप्त उत्तर',
        marksPlain: '+{0} अंक',
        marksNegative: '+{0} / -{1} अंक',
        answerPlaceholder: 'अपना उत्तर यहाँ लिखें...',
        clear: 'उत्तर हटाएँ',
        markNext: 'समीक्षा के लिए चिह्नित करें और आगे',
        saveNext: 'सेव करें और आगे',
        previous: 'पिछला',
        palette: 'प्रश्न पैलेट',
        answeredCount: '{0}/{1} के उत्तर दिए',
        statQuestions: 'सवाल',
        statAnswered: 'उत्तर दिए',
        statMarked: 'चिह्नित',
        statSkipped: 'छोड़े',
        paletteAria: 'सवाल {0}: {1}',
        statusAria: {
          notVisited: 'अभी देखा नहीं',
          notAnswered: 'देखा, उत्तर नहीं दिया',
          answered: 'उत्तर दिया',
          marked: 'समीक्षा के लिए चिह्नित, उत्तर नहीं दिया',
          answeredMarked: 'उत्तर दिया और समीक्षा के लिए चिह्नित',
        },
      },
      results: {
        summary: '{0}% · {1} सही',
        pendingOne: '{0} विषयपरक उत्तर जाँच के इंतज़ार में',
        pendingMany: '{0} विषयपरक उत्तर जाँच के इंतज़ार में',
        downloadPdf: 'PDF डाउनलोड करें',
        backToTests: 'टेस्ट पर वापस',
        questionPrefix: 'प्र{0}.',
        correctTag: '(सही)',
        yourAnswerTag: '(आपका उत्तर)',
        yourAnswer: 'आपका उत्तर: ',
        leftBlank: 'खाली छोड़ा',
        modelAnswer: 'आदर्श उत्तर: ',
        gotRight: 'मेरा उत्तर सही था',
        gotWrong: 'मेरा उत्तर गलत था',
        why: 'क्यों: ',
      },
      confirm: {
        unanswered: '{0} सवाल बिना उत्तर के हैं। फिर भी जमा करें?',
        submitNow: 'क्या अभी टेस्ट जमा करें?',
        submit: 'जमा करें',
        keepWorking: 'जारी रखें',
        deleteMessage: 'यह टेस्ट हटाएँ? इसे वापस नहीं लाया जा सकेगा।',
        delete: 'हटाएँ',
        cancel: 'रद्द करें',
      },
    },
    roadmap: {
      header: { title: 'आपका रोडमैप', subtitle: 'पहले बुनियाद — सबसे अच्छे नतीजे के लिए इसी क्रम में चलें' },
      goalTabs: {
        newGoal: 'नया लक्ष्य',
        addGoal: '+ लक्ष्य जोड़ें',
        maxGoalsNote: 'एक साथ अधिकतम {0} लक्ष्य — नया शुरू करने के लिए एक को समाप्त करें।',
        endGoal: 'यह लक्ष्य समाप्त करें',
      },
      endGoalModal: {
        title: 'यह लक्ष्य समाप्त करें?',
        body: '"{0}" समाप्त हो जाएगा — प्रगति सुरक्षित रहेगी, और नए लक्ष्य के लिए जगह खाली हो जाएगी।',
        cancel: 'रद्द करें',
        confirm: 'लक्ष्य समाप्त करें',
      },
      stats: { progress: 'प्रगति', done: 'पूरा', inProgress: 'जारी है', estTime: 'अनुमानित समय' },
      noActiveGoal: 'कोई सक्रिय लक्ष्य नहीं है। नया शुरू करने के लिए ऊपर "+ लक्ष्य जोड़ें" दबाएं।',
      generateForm: {
        label: 'क्या सीखना है?',
        placeholder: 'आप क्या सीखना चाहते हैं?',
        generateCta: 'रोडमैप बनाएं',
        generatingCta: 'रोडमैप बन रहा है...',
        examLabel: 'किसी खास परीक्षा/बोर्ड के लिए?',
        examOptional: '(वैकल्पिक)',
        examPlaceholder: 'जैसे CBSE कक्षा 10, JEE, NEET — सामान्य पढ़ाई के लिए खाली छोड़ें',
        examHint: 'बताने पर रोडमैप उस परीक्षा के सिलेबस-क्रम और अंक-भार (weightage) के हिसाब से बनेगा।',
        weeklyTimeLabel: 'साप्ताहिक उपलब्ध समय',
        weeklyTimeHint: 'इससे रोडमैप के टॉपिक और उनकी गहराई आपके उपलब्ध समय के हिसाब से सटीक बनती है।',
        timeLimitLabel: 'समय सीमा',
        deadlineLabel: 'डेडलाइन',
        generateFailed: 'रोडमैप नहीं बन पाया — दोबारा कोशिश करें।',
        customizeSummary: 'समय और परीक्षा बदलें',
        customizeOptional: '(वैकल्पिक)',
        hoursPerWeek: '{0} घंटे/सप्ताह',
        hoursMin: '{0} घंटा',
        hoursMax: '{0} घंटे',
        unitDay: 'दिन',
        unitWeek: 'सप्ताह',
        unitMonth: 'महीना',
      },
      dismissLabel: 'संदेश बंद करें',
      examWeightageTitle: 'परीक्षा में महत्व',
      statusLabels: { mastered: 'महारत', completed: 'पूरा', learning: 'जारी है', locked: 'लॉक्ड' },
      examWeightage: { high: 'ज़्यादा वेटेज', medium: 'मध्यम वेटेज', low: 'कम वेटेज' },
      step: 'चरण {0}',
      journey: {
        nextUp: 'आपका अगला कदम',
        openStep: 'यह चरण खोलें',
        journeyTitle: 'आपकी सीखने की यात्रा',
        completedTitle: 'चरण पूरा हुआ',
        nextUnlocked: 'अगला चरण: {0}',
        allComplete: 'आपने यह सीखने की यात्रा पूरी कर ली है।',
        showAll: 'सभी {0} चरण देखें',
        showLess: 'केवल वर्तमान चरण दिखाएं',
      },
      topicModal: {
        overviewTab: 'ओवरव्यू',
        whyTab: 'क्यों',
        whatYoullLearn: 'आप क्या सीखेंगे',
        bridgeHint: 'यह दिखाता है कि पिछला टॉपिक इससे कैसे जुड़ता है।',
        deepDiveCta: '2 छोटे सवाल पूछूं? बेहतर मैच वाले वीडियो मिलेंगे (वैकल्पिक)',
        watchVideosCta: 'वीडियो देखें',
        searchingCta: 'ढूंढ रहा हूं...',
        savedVideoCta: 'सेव किया वीडियो',
        markCompleteCta: 'मुझे यह पहले से आता है — पूरा हुआ मार्क करें',
        challengeTitle: 'पहले एक छोटा applied challenge करें, फिर टॉपिक पूरा मार्क करें।',
        challengeCta: 'कोशिश कर ली — पूरा मार्क करें',
        whyItems: {
          learn: 'यह क्यों सीखें?',
          connect: 'यह कैसे जुड़ता है?',
          system: 'यह किस सिस्टम का हिस्सा है?',
          risk: 'अगर यह न सीखा तो?',
        },
      },
    },
    revision: {
      header: { title: 'रिवीज़न', subtitle: '1, 3, 7, 15, 30, 60 दिन के शेड्यूल पर वापस आता है' },
      stats: { dueToday: 'आज देय', overdue: 'बकाया', mastered: 'महारत', retention: 'रिटेंशन' },
      recall: { accuracy: 'याद रखने की सटीकता', trendTitle: '7 दिनों का याद रखने का रुझान', trendHint: 'आपकी रेटिंग के आधार पर', noRatings: 'कोई रेटिंग नहीं', trendTooltip: '{0}% याद रखने की सटीकता · {1} रेटिंग', prompt: 'आपको यह टॉपिक कितना याद रहा?', forgot: 'याद नहीं रहा', partial: 'कुछ हिस्सा', remembered: 'अच्छे से याद रहा' },
      filters: { all: 'सभी', needsReview: 'रिवीज़न बाकी', dueToday: 'आज देय', overdue: 'बकाया', upcoming: 'आने वाला', mastered: 'महारत' },
      difficultyLabels: { easy: 'आसान', medium: 'मध्यम', hard: 'कठिन' },
      card: {
        day: 'दिन',
        reviewingNow: 'अभी रिव्यू हो रहा है',
        retentionLabel: 'रिटेंशन: {0}%',
        doneLabel: 'पूरा हुआ',
        doneCta: 'पूरा हुआ',
        reviewNowCta: 'अभी रिव्यू करें',
        reviewingCta: 'रिव्यू हो रहा है…',
      },
      emptyState: {
        noRevisionTitle: 'अभी कोई रिवीज़न नहीं',
        noRevisionBody: 'रोडमैप में कोई टॉपिक शुरू करें या कोई वीडियो देखें — रिवीज़न शेड्यूल अपने आप यहां बन जाएगा।',
        allCaughtUpTitle: 'सब कुछ पूरा हो गया!',
        allCaughtUpBody: 'इस श्रेणी में अभी कोई आइटम नहीं है।',
        earnedBreakTitle: 'रिवीज़न पूरा हुआ। आपने ब्रेक कमाया है।',
        earnedBreakBody: 'अपनी चुनी हुई रुचियों के 2 मिनट के Shorts देखें, फिर वापस पढ़ाई पर।',
        earnedBreakCta: '2 मिनट का ब्रेक शुरू करें',
      },
    },
    notebook: {
      loading: "आपका लर्निंग वर्कस्पेस खुल रहा है…",
      tabNotebook: "My notebook",
      tabAi: "AI notes",
      ai: {
        openButton: "AI",
        closePanel: "Close",
        panelTitle: "AI tools",
        scopeLabel: "Use",
        scopeSelection: "Selected text",
        scopePage: "This page",
        scopeNote: "Whole note",
        scopeArea: "घेरा हुआ हिस्सा",
        circleStart: "हिस्सा घेरें",
        circleHint: "जिस हिस्से पर AI काम करे उसे घेरें। रद्द करने के लिए ✕ दबाएं।",
        circleReading: "घेरा हुआ हिस्सा पढ़ रहे हैं...",
        circleEmpty: "घेरे में कुछ पढ़ने लायक नहीं मिला। फिर कोशिश करें।",
        circleConsent: "घेरे हुए हिस्से को पढ़ने के लिए उसमें मौजूद हस्तलेखन या फोटो के चित्र एक AI सेवा को भेजे जाएंगे। आपका नोट नहीं बदलेगा। जारी रखें?",
        circleFailed: "घेरे हुए हिस्से का कुछ भाग पढ़ा नहीं जा सका।",
        answerScopeHint: "उत्तर केवल आपके नोट्स से आते हैं।",
        currentNote: "This note",
        untitledNote: "Untitled note",
        toolsLabel: "Tool",
        op_summarize: "Summarize",
        op_explain: "Explain",
        op_rewrite: "Rewrite",
        op_grammar: "Fix grammar",
        op_bullets: "Bullet points",
        op_extract: "Extract",
        op_examples: "Examples",
        op_flashcards: "Flashcards",
        op_quiz: "Quiz",
        op_questions: "Questions",
        op_contradictions: "Contradictions",
        op_gaps: "Gaps",
        op_conceptMap: "Concept map",
        op_answer: "Ask notes",
        op_translate: "Translate",
        optionsLabel: "Options",
        levelLabel: "Level",
        level_beginner: "Beginner",
        level_intermediate: "Intermediate",
        level_advanced: "Advanced",
        outLangLabel: "Reply language",
        lang_same: "Same as notes",
        lang_en: "English",
        lang_hi: "Hindi",
        lang_hinglish: "Hinglish",
        targetLangLabel: "Translate into",
        difficultyLabel: "Difficulty",
        difficulty_mixed: "Mixed",
        difficulty_easy: "Easy",
        difficulty_medium: "Medium",
        difficulty_hard: "Hard",
        countLabel: "How many",
        countLess: "Fewer",
        countMore: "More",
        questionLabel: "Your question",
        questionPlaceholder: "ऐसा प्रश्न पूछें जिसका उत्तर आपके नोट्स में हो…",
        run: "Run",
        noTextHint: "पहले कुछ टेक्स्ट चुनें या लिखें।",
        tooLongHint: "यह 12,000 अक्षरों से अधिक है। छोटा भाग चुनें।",
        privacyTitle: "यह टेक्स्ट AI को भेजें?",
        privacyBody: "यह कार्य करने के लिए आपका चुना हुआ टेक्स्ट एक AI सेवा को भेजा जाता है। नोटबुक की कोई और चीज़ नहीं भेजी जाती। आप मना कर सकते हैं।",
        privacyConfirm: "Send",
        privacyDecline: "Cancel",
        loading: "कार्य जारी है…",
        cancel: "Cancel",
        retry: "Try again",
        "err_too-large": "टेक्स्ट बहुत अधिक है। छोटा भाग चुनें।",
        "err_rate-limited": "बहुत अधिक अनुरोध। एक मिनट प्रतीक्षा करें और पुनः प्रयास करें।",
        "err_account-required": "AI टूल उपयोग करने के लिए साइन इन करें।",
        err_unavailable: "AI अभी उपलब्ध नहीं है। बाद में पुनः प्रयास करें।",
        "err_bad-reply": "AI का उत्तर उपयोग नहीं हो सका। पुनः प्रयास करें या छोटा भाग चुनें।",
        err_network: "कनेक्शन नहीं है। इंटरनेट जाँचें और पुनः प्रयास करें।",
        err_aborted: "रद्द किया गया।",
        "err_bad-request": "यह अनुरोध भेजा नहीं जा सका। टेक्स्ट और विकल्प जाँचें।",
        aiBadge: "AI generated",
        aiNotice: "AI से गलती हो सकती है। महत्वपूर्ण बातें अपने नोट्स से मिलाकर देखें।",
        regenerate: "Regenerate",
        copy: "Copy",
        copied: "कॉपी किया गया",
        insert: "Insert",
        inserted: "जोड़ा गया",
        replace: "Replace",
        replacePreviewTitle: "चुने हुए टेक्स्ट को बदलें?",
        replaceOld: "Before",
        replaceNew: "After",
        replaceApply: "Replace",
        replaceCancel: "Keep original",
        replaced: "बदला गया",
        undo: "Undo",
        undone: "परिवर्तन वापस किया गया",
        definitions: "Definitions",
        formulas: "Formulas",
        dates: "Dates",
        facts: "Key facts",
        nothingFound: "कुछ नहीं मिला।",
        cardFront: "Front",
        cardBack: "Back",
        createFlashcards: "Save flashcards",
        createQuiz: "Save quiz",
        created: "सहेजा गया",
        showAnswer: "Show answer",
        hideAnswer: "Hide answer",
        correct: "Correct answer",
        explanation: "क्यों",
        modelAnswer: "Model answer",
        showModelAnswer: "Show model answer",
        hideModelAnswer: "Hide model answer",
        quote: "आपके नोट्स में",
        problem: "Problem",
        suggestion: "Suggestion",
        noIssues: "कोई समस्या नहीं मिली।",
        answerHeading: "Answer",
        sourcesHeading: "आपके नोट्स से",
        notEnoughInfo: "आपके नोट्स में इसका उत्तर देने के लिए पर्याप्त जानकारी नहीं है।",
        mapHint: "विचार और उनके आपसी संबंध।",
        mapRepeat: "(ऊपर दिखाया गया)",
      },
      attach: {
        addPhoto: "Add photo",
        takePhoto: "Take photo",
        screenCrop: "Capture from screen",
        dropHere: "Drop photos here",
        cropTitle: "Capture from screen",
        cropHint: "Drag a box over the part you want to keep.",
        cropUse: "Add to page",
        cropWhole: "Whole screen",
        cropCancel: "Cancel",
        cropError: "Could not capture the screen.",
        record: "Record audio",
        addPdf: "Add PDF",
        rotate: "Rotate",
        scanBw: "Black & white",
        scanGray: "Gray",
        scanBoost: "Brighten",
        remove: "Remove",
        removeConfirm: "यह अटैचमेंट हटाएँ?",
        notHere: "यह फ़ाइल इस डिवाइस पर नहीं है। अटैचमेंट उसी डिवाइस पर रहते हैं जहाँ जोड़े गए थे।",
        errTooLarge: "यह फ़ाइल बहुत बड़ी है।",
        errNotImage: "यह चित्र नहीं है।",
        errDecode: "यह चित्र पढ़ा नहीं जा सका।",
        errUnsupported: "यह चित्र प्रारूप इस ब्राउज़र में समर्थित नहीं है।",
        errStorage: "इस डिवाइस पर सहेजा नहीं जा सका। कुछ जगह खाली करके पुनः प्रयास करें।",
        imageAlt: "जोड़ी गई फ़ोटो",
        audioName: "Recording",
        pdfOpening: "PDF खुल रही है…",
        pdfErrPassword: "यह PDF पासवर्ड से सुरक्षित है। पहले पासवर्ड हटाएँ।",
        pdfErrInvalid: "यह फ़ाइल मान्य PDF नहीं है।",
        pdfErrTooLarge: "यह PDF 60 MB से बड़ी है।",
        pdfErrUnknown: "यह PDF खोली नहीं जा सकी।",
        pdfAdded: "PDF जोड़ी गई: {0} पृष्ठ",
        pdfTooMany: "इस PDF में {0} पृष्ठ हैं। केवल पहले {1} जोड़े गए।",
        pdfExport: "Export PDF",
        pdfExporting: "PDF तैयार हो रही है…",
        pdfExportDone: "PDF सहेजी गई",
        pdfExportFail: "यह PDF निर्यात नहीं हो सकी।",
        pdfMissing: "PDF फ़ाइल इस डिवाइस पर नहीं है, इसलिए यह पृष्ठ यहाँ नहीं दिखाया जा सकता।",
        pdfPage: "{0} · पृष्ठ {1}",
        record_: "Record",
        pause: "Pause",
        resume: "Resume",
        stop: "Stop",
        bookmark: "Bookmark",
        discard: "Discard",
        cancel: "Cancel",
        recording: "रिकॉर्ड हो रहा है",
        paused: "रुका हुआ",
        requesting: "माइक्रोफ़ोन की प्रतीक्षा है…",
        denied: "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें और पुनः प्रयास करें।",
        unsupported: "इस ब्राउज़र में ऑडियो रिकॉर्डिंग समर्थित नहीं है।",
        interrupted: "रिकॉर्डिंग बीच में रुक गई। अब तक जो रिकॉर्ड हुआ वह सहेजा जा सकता है।",
        error: "रिकॉर्डिंग में कुछ गड़बड़ हुई।",
        saveInterrupted: "Save recording",
        pdfRenderFail: "पृष्ठ {0} दिखाया नहीं जा सका।",
        pdfRetry: "फिर कोशिश करें",
        recInterruptedEmpty: "कोई ऑडियो रिकॉर्ड होने से पहले ही रिकॉर्डिंग बाधित हो गई।",
        recNothing: "कुछ भी रिकॉर्ड नहीं हुआ।",
        recNoMic: "कोई माइक्रोफ़ोन नहीं मिला।",
        recMicAccess: "माइक्रोफ़ोन तक पहुँच नहीं हो सकी।",
        recMicUnsupported: "इस माइक्रोफ़ोन के साथ रिकॉर्डिंग समर्थित नहीं है।",
        recFailed: "रिकॉर्डिंग विफल हो गई।",
        recStart: "रिकॉर्डिंग शुरू नहीं हो सकी।",
        recTooLong: "रिकॉर्डिंग 3 घंटे की सीमा पर पहुँच गई, इसलिए उसे रोककर सेव कर दिया गया।",
        bookmarksCount: "Bookmarks",
        play: "Play",
        seek: "Seek",
        speed: "Speed",
        addBookmark: "Add bookmark here",
        removeBookmark: "Remove bookmark",
        bookmarks: "Bookmarks",
        loadError: "यह ऑडियो चल नहीं सका।",
      },
      video: {
        linkVideo: "Link video",
        unlinkVideo: "Unlink video",
        linkPlaceholder: "YouTube लिंक चिपकाएँ",
        linkConfirm: "Link",
        linkInvalid: "यह YouTube लिंक नहीं है।",
        linkCancel: "Cancel",
        unlinkConfirm: "यह वीडियो हटाएँ? आपके चिह्नित पल हट जाएँगे। टेक्स्ट में लगे समय चिह्न बने रहेंगे।",
        addTimestamp: "Timestamp",
        speed: "Speed",
        collapse: "Hide video",
        expand: "Show video",
        retry: "Try again",
        resizeHandle: "Resize video and notes",
        float: "फ्लोट",
        dock: "डॉक",
        opacity: "पारदर्शिता",
        moveWindow: "वीडियो को खिसकाने के लिए खींचें",
        errNotEmbeddable: "यह वीडियो ऐप के अंदर नहीं चल सकता। इसे YouTube पर खोलें।",
        errNotFound: "यह वीडियो नहीं मिला। यह निजी हो सकता है या हटाया जा चुका है।",
        errNetwork: "वीडियो लोड नहीं हो सका। इंटरनेट जाँचें और पुनः प्रयास करें।",
        errUnknown: "वीडियो चल नहीं सका।",
        markHint: "Mark this moment",
        momentsTitle: "Marked moments",
        momentsEmpty: "अभी कोई पल चिह्नित नहीं है। वीडियो चलते समय कोई पल चिह्नित करें।",
        momentsAll: "All",
        kindConfusing: "Confusing",
        kindImportant: "Important",
        kindRevisit: "Revisit",
        editNote: "Edit",
        saveNote: "Save",
        cancel: "Cancel",
        remove: "Remove",
        notePlaceholder: "एक छोटा नोट जोड़ें…",
      },
      rsheet: {
        menu: "Revision sheet",
        title: "Revision sheet",
        back: "Back",
        loadError: "यह नोट खुल नहीं सका।",
        empty: "अभी कोई चिह्नित अंश नहीं",
        emptyHint: "अपने नोट में महत्वपूर्ण पंक्तियों को चार रंगों से चिह्नित करें। वे सब यहाँ आ जाएँगी।",
        all: "All",
        kindImportant: "Important",
        kindDoubt: "Doubts",
        kindExample: "Examples",
        kindUnderstood: "Understood",
        kindOther: "Other",
        copyAll: "Copy all",
        copied: "कॉपी किया गया",
        page: "Page",
        summary: "{0} चिह्नित अंश",
        recallOn: "स्मरण मोड: चिह्नित अंश छिपे हैं",
        recallOff: "स्मरण मोड बंद",
        tapReveal: "चिह्नित अंश देखने के लिए उस पर टैप करें",
        recall: "Recall",
        tabHighlights: "Highlights",
        tabMistakes: "Mistakes",
        addMistake: "Add mistake",
        mistakeLabel: "क्या गलत हुआ",
        fixLabel: "सही उत्तर / क्यों",
        save: "Save",
        cancel: "Cancel",
        emptyMistakes: "कोई गलती सहेजी नहीं गई",
        emptyMistakesHint: "जो प्रश्न गलत हुए उन्हें सही उत्तर के साथ यहाँ सहेजें और दोबारा दोहराएँ।",
        addFromDoubt: "Add to mistakes",
        added: "जोड़ा गया",
        tapFix: "सही उत्तर देखने के लिए टैप करें",
        remove: "Remove",
        removeConfirm: "यह गलती हटाएँ?",
        needText: "पहले लिखें कि क्या गलत हुआ।",
        dueTitle: "Notes to revise",
        dueHint: "दोहराव चाहिए, या परीक्षा निकट है",
        open: "Open revision sheet",
      },
      safety: {
        conflictTitle: "सिंक में टकराव",
        conflictIntro: "इस नोट को इस डिवाइस और दूसरे डिवाइस, दोनों पर बदला गया है। चुनें कि क्या रखना है। आपके चुनने तक कुछ नहीं हटेगा।",
        thisDevice: "यह डिवाइस (मेरा)",
        otherDevice: "दूसरा डिवाइस (उनका)",
        untitled: "बिना शीर्षक",
        updated: "अपडेट: {0}",
        pages: "{0} पृष्ठ",
        changedPages: "बदले हुए पृष्ठ",
        noChanges: "किसी पृष्ठ में बदलाव नहीं",
        pageN: "पृष्ठ {0}",
        kindAdded: "जुड़ा",
        kindRemoved: "हटा",
        kindChanged: "बदला",
        moreN: "+{0} और",
        conflictsHeading: "दोनों डिवाइस पर बदले गए पृष्ठ: {0}",
        videoConflict: "जुड़ा हुआ वीडियो या उसके क्षण दोनों डिवाइस पर बदले गए।",
        noBase: "पहले का कोई साझा संस्करण नहीं मिला, इसलिए जो भी पृष्ठ अलग है वह टकराव माना जाएगा।",
        keepMine: "Keep mine",
        keepMineHint: "इस डिवाइस का संस्करण रखें। दूसरा संस्करण पहले इतिहास में सहेजा जाएगा।",
        keepTheirs: "Keep theirs",
        keepTheirsHint: "दूसरे डिवाइस का संस्करण रखें। मेरा संस्करण पहले इतिहास में सहेजा जाएगा।",
        merge: "Merge",
        mergeHint: "दोनों को मिलाएँ। जो पृष्ठ केवल एक डिवाइस पर बदला है, वह उसी डिवाइस से लिया जाएगा।",
        mergeDisabled: "जब तक कुछ दोनों डिवाइस पर बदला है, तब तक मिलाना उपलब्ध नहीं है।",
        keepBoth: "Keep both",
        keepBothHint: "मेरा संस्करण यहीं रखें और दूसरा संस्करण अलग नोट के रूप में जोड़ें।",
        decideLater: "Decide later",
        working: "सुरक्षा प्रतिलिपि सहेजी जा रही है…",
        backupWarn: "संस्करण इतिहास में सुरक्षा प्रतिलिपि नहीं सहेजी जा सकी ({0})।",
        continueAnyway: "Continue without a copy",
        back: "Back",
        banner: "{0} नोट दो डिवाइस पर बदले गए हैं। चुनें कि क्या रखना है।",
        resolve: "Resolve",
        loadError: "दूसरे डिवाइस का संस्करण नहीं मिल सका। कनेक्शन जाँचें और फिर कोशिश करें।",
        resolved: "टकराव सुलझ गया",
        resolveFailed: "आपका चुनाव सहेजा नहीं जा सका। नोट अभी रुका हुआ है। फिर कोशिश करें।",
        backupTitle: "Backup all notes",
        importTitle: "Import a backup",
        backupDone: "बैकअप सहेजा गया: {0} नोट",
        backupSkipped: "{0} पढ़े नहीं जा सके और छोड़ दिए गए।",
        backupEmpty: "अभी बैकअप के लिए कोई नोट नहीं है।",
        backupFiles: "फ़ोटो, रिकॉर्डिंग और PDF फ़ाइलें उसी डिवाइस पर रहती हैं जिसने उन्हें जोड़ा था, वे बैकअप में नहीं हैं।",
        importBad: "यह इस ऐप की बैकअप फ़ाइल नहीं है।",
        importNew: "यह बैकअप ऐप के नए संस्करण का है। पहले ऐप अपडेट करें।",
        importDone: "इम्पोर्ट पूरा हुआ: {0} जुड़े, {1} अपडेट हुए, {2} छोड़े गए (यहाँ पहले से नए हैं)।",
        importWarn: "फ़ाइल में {0} खराब चीज़ें छोड़ दी गईं।",
        importFailed: "इम्पोर्ट रुक गया: {0}",
        importFiles: "फ़ोटो, रिकॉर्डिंग और PDF फ़ाइलें बैकअप फ़ाइल में नहीं होतीं, इसलिए उन पृष्ठों पर फ़ाइल गायब दिखेगी।",
        backupWithFiles: "बैकअप में {0} फ़ोटो / रिकॉर्डिंग / PDF फ़ाइलें भी हैं, इसलिए रिस्टोर करने पर वे भी लौट आएँगी।",
        importFilesRestored: "{0} फ़ोटो / रिकॉर्डिंग / PDF फ़ाइलें वापस आ गईं।",
      },
      polish: {
        more: "More",
        colorMore: "More colours",
        menuTitle: "Note menu",
        menuExport: "Export & share",
        menuVersions: "Version history",
        menuShortcuts: "Keyboard shortcuts",
        close: "Close",
        exportTitle: "Export & share",
        expMd: "Markdown (.md)",
        expMdHint: "शीर्षक और सूची वाला टेक्स्ट",
        expTxt: "Plain text (.txt)",
        expTxtHint: "केवल शब्द",
        expHtml: "Printable page",
        expHtmlHint: "एक पृष्ठ खुलेगा। इसे प्रिंट करें या PDF के रूप में सहेजें।",
        expJson: "Backup file (.json)",
        expJsonHint: "सब कुछ, हस्तलेखन सहित",
        share: "Share",
        shareHint: "टेक्स्ट को दूसरे ऐप में भेजें",
        copyText: "Copy text",
        copied: "कॉपी किया गया",
        exportDone: "फ़ाइल सहेजी गई",
        exportFail: "यह नोट निर्यात नहीं हो सका।",
        exportInkNote: "टेक्स्ट फ़ाइलों में केवल टाइप किया गया टेक्स्ट होता है। हस्तलेखन बैकअप फ़ाइल में रहता है।",
        expDocx: "Word (.docx)",
        expDocxHint: "वर्ड और गूगल डॉक्स में खुलता है",
        exportIncludeInk: "हस्तलेखन शामिल करें",
        exportIncludeInkHint: "हर पृष्ठ के टेक्स्ट के नीचे चित्र के रूप में जुड़ता है। वर्ड और प्रिंट पृष्ठ में काम आता है।",
        exportWorking: "फ़ाइल तैयार हो रही है…",
        docxPdfPage: "PDF पृष्ठ {0} ({1})",
        docxPhoto: "फ़ोटो: {0}",
        docxRecording: "रिकॉर्डिंग: {0}",
        popupBlocked: "इस नोट को प्रिंट करने के लिए पॉप-अप की अनुमति दें।",
        emptyNote: "इस नोट में अभी कोई टेक्स्ट नहीं है।",
        versionsTitle: "Version history",
        versionsEmpty: "अभी कोई संस्करण नहीं है। लिखते समय वे अपने आप सहेजे जाते हैं।",
        versionsHint: "केवल इसी डिवाइस पर रहते हैं। अंतिम 20 संस्करण।",
        saveNow: "Save",
        versionSaved: "संस्करण सहेजा गया",
        restore: "Restore",
        restoreConfirm: "इस संस्करण पर वापस जाएँ? आपका वर्तमान नोट पहले एक संस्करण के रूप में सहेज लिया जाएगा।",
        restored: "संस्करण पुनर्स्थापित हुआ",
        versionMeta: "{0} पृष्ठ · {1} अक्षर",
        versionAuto: "स्वचालित",
        versionManual: "आपके द्वारा सहेजा गया",
        versionBefore: "पुनर्स्थापना से पहले",
        versionError: "इस डिवाइस पर संस्करण पढ़े नहीं जा सके।",
        shortcutsTitle: "Keyboard shortcuts",
        scType: "Type",
        scPen: "Pen",
        scHl: "Highlighter",
        scEraser: "Eraser",
        scSelect: "Select",
        scLaser: "लेज़र पॉइंटर",
        scUndo: "Undo",
        scRedo: "Redo",
        scSave: "Save",
        scHelp: "यह सूची दिखाएँ",
        scCopy: "कॉपी, कट, पेस्ट (चयन में)",
        scDelete: "Delete selection",
        saved: "सहेजा गया",
        save: "सेव करें",
        unsavedMsg: "इस नोट में बिना सेव किए बदलाव हैं। जाने से पहले सेव करें?",
        saveLeave: "सेव करें",
        discardLeave: "बदलाव हटाएं",
        keepEditing: "लिखते रहें",
        saveFailed: "सेव नहीं हो सका। फिर कोशिश करें।",
      },
      searchPlaceholder: "शीर्षक, टैग या टेक्स्ट खोजें...",
      newNote: "New note",
      newFolder: "New folder",
      untitled: "Untitled note",
      folders: "Folders",
      viewAll: "All notes",
      viewFavorites: "Favorites",
      viewArchive: "Archive",
      viewTrash: "Trash",
      sortRecent: "Recently edited",
      sortCreated: "Newest created",
      sortTitle: "Title A-Z",
      allTags: "All tags",
      emptyTitle: "आपकी नोटबुक खाली है",
      emptySubtitle: "पहला नोट लिखने के लिए New note पर टैप करें। यह अपने आप सहेजा जाता है।",
      emptySearch: "आपकी खोज से कोई नोट नहीं मिला।",
      emptyTrash: "ट्रैश खाली है।",
      emptyArchive: "कोई संग्रहीत नोट नहीं।",
      emptyFavorites: "अभी कोई पसंदीदा नोट नहीं।",
      emptyFolder: "इस फ़ोल्डर में अभी कोई नोट नहीं है।",
      pages: "पृष्ठ",
      edited: "संपादित",
      rename: "Rename",
      duplicate: "Duplicate",
      move: "Move to folder",
      pin: "Pin",
      unpin: "Unpin",
      favorite: "Add to favorites",
      unfavorite: "Remove from favorites",
      archive: "Archive",
      unarchive: "Unarchive",
      editTags: "Edit tags",
      moveToTrash: "Move to trash",
      restore: "Restore",
      deleteForever: "Delete forever",
      emptyTrashBtn: "Empty trash",
      select: "Select",
      selected: "{0} चयनित",
      cancel: "Cancel",
      moveHere: "Move here",
      rootFolder: "No folder (top level)",
      moveTitle: "इसमें स्थानांतरित करें...",
      newSubfolder: "New subfolder",
      renameFolder: "Rename folder",
      deleteFolder: "Delete folder",
      folderNamePrompt: "Folder name",
      renameFolderPrompt: "New folder name",
      renamePrompt: "Note title",
      tagsPrompt: "टैग, अल्पविराम से अलग करें",
      confirmDeleteForever: "स्थायी रूप से हटाएँ? इसे पूर्ववत नहीं किया जा सकता।",
      confirmEmptyTrash: "ट्रैश की सभी चीज़ें स्थायी रूप से हटाएँ? इसे पूर्ववत नहीं किया जा सकता।",
      confirmDeleteFolderWithNotes: "इस फ़ोल्डर में {0} नोट हैं। वे हटाए नहीं जाएँगे - एक स्तर ऊपर चले जाएँगे। फ़ोल्डर हटाएँ?",
      confirmDeleteFolder: "इस फ़ोल्डर को हटाएँ?",
      trashInfo: "ट्रैश के नोट 30 दिन बाद हटा दिए जाते हैं।",
      undo: "Undo",
      toastTrashed: "ट्रैश में भेजा गया",
      toastMoved: "स्थानांतरित किया गया",
      toastArchived: "संग्रहीत किया गया",
      toastUnarchived: "संग्रह से हटाया गया",
      toastRestored: "पुनर्स्थापित किया गया",
      toastDuplicated: "प्रतिलिपि बनाई गई",
      toastFolderDeleted: "फ़ोल्डर हटाया गया",
      saving: "सहेजा जा रहा है...",
      saved: "सहेजा गया",
      savedLocal: "इस डिवाइस पर सहेजा गया - अभी सिंक नहीं हुआ",
      offline: "ऑफ़लाइन - इस डिवाइस पर सहेजा गया",
      saveError: "सहेजा नहीं जा सका - स्टोरेज भरा है या अवरुद्ध है",
      syncNow: "Sync now",
      study: {
        statusNotStarted: "Not started",
        statusLearning: "Learning",
        statusNeedsRevision: "Needs revision",
        statusMastered: "Mastered",
        statusLabel: "Study status",
        confidenceLabel: "आप कितने आश्वस्त हैं?",
        confidenceNone: "रेटिंग नहीं",
        examDateLabel: "Exam date",
        clearDate: "Clear date",
        details: "Study details",
        save: "Save",
        filterAll: "All statuses",
        filterExamSoon: "Exam within 2 weeks",
        sortExam: "Exam date (soonest)",
        examToday: "परीक्षा आज",
        examTomorrow: "परीक्षा कल",
        examInDays: "परीक्षा {0} दिन में",
        examPast: "परीक्षा {0} दिन पहले थी",
        confidenceShort: "आत्मविश्वास {0}/5",
      },
      pageOps: {
        deleteConfirm: "पृष्ठ {0} हटाएँ? इसका टेक्स्ट और हस्तलेखन हट जाएगा। आप इसे तुरंत पूर्ववत कर सकते हैं।",
        deleteBtn: "Delete page",
        needOnePage: "एक नोट में कम से कम एक पृष्ठ होना चाहिए।",
        toastDeleted: "पृष्ठ हटाया गया",
        moveUp: "Move page up",
        moveDown: "Move page down",
        bookmark: "Bookmark this page",
        removeBookmark: "Remove bookmark",
        pageOf: "पृष्ठ {0} / {1}",
        duplicatePage: "Duplicate page",
        addPageAfter: "Add page after this",
        panelTitle: "Pages",
        panelAdd: "Add page",
        template: "Template",
        paper: "Paper",
        collapsePanel: "Hide pages panel",
        expandPanel: "Show pages panel",
        tplBlank: "Blank",
        tplRuled: "Ruled",
        tplDotted: "Dotted",
        tplGrid: "Grid",
        tplCornell: "Cornell",
        tplRuledNarrow: "Lined (narrow)",
        tplRuledWide: "Lined (wide)",
        tplNotebook: "Notebook",
        tplGraph: "Graph",
        tplIsometric: "Isometric",
        tplMusic: "Music staff",
        tplTodo: "To-do",
        newPageTitle: "New page",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        zoomFit: "Fit",
        pagesButton: "Pages",
        closePanel: "Close",
      },
      ink: {
        modeType: "Type",
        modePen: "Pen",
        modeHighlighter: "Highlighter",
        ocrSolve: "गणित हल करें ({0})",
        savedColors: "सहेजे हुए रंग",
        saveColor: "यह रंग सहेजें",
        editColors: "Edit colors",
        basicColors: "Basic colors",
        customColors: "Custom colors",
        addCustom: "Add to custom colors",
        colorOk: "OK",
        colorCancel: "Cancel",
        chRed: "Red",
        chGreen: "Green",
        chBlue: "Blue",
        chHue: "Hue",
        chSat: "Saturation",
        chVal: "Brightness",
        eyedropper: "आईड्रॉपर",
        laserPointer: "पॉइंटर",
        laserInk: "मिटने वाली स्याही",
        laserDelay: "इतनी देर बाद मिटे",
        laserInkHint: "पन्ने पर लिखें; निशान कुछ देर रहकर अपने आप मिट जाते हैं। कुछ सेव नहीं होता।",
        modeLaser: "लेज़र",
        dockMove: "टूलबार हिलाएँ",
        laserHint: "इशारा करने के लिए खींचें। निशान कुछ सेकंड रहते हैं, फिर अपने आप मिट जाते हैं। कुछ सेव नहीं होता।",
        modeEraser: "Eraser",
        penBallpoint: "Ballpoint",
        penFountain: "Fountain pen",
        penFelt: "Felt tip",
        penPencil: "Pencil",
        penBrush: "Brush",
        penCalligraphy: "Calligraphy pen",
        penCalligraphyBrush: "Calligraphy brush",
        penAirbrush: "Airbrush",
        penOil: "Oil brush",
        penCrayon: "Crayon",
        penNatural: "Natural pencil",
        penWatercolor: "Watercolor brush",
        penFineliner: "Fine liner",
        penMarker: "Marker",
        penDotted: "Dotted line",
        penType: "Pen type",
        color: "Colour",
        colorAuto: "काला / सफ़ेद (थीम के अनुसार)",
        customColor: "Custom colour",
        recentColors: "Recent colours",
        thickness: "Thickness",
        smoothing: "Smoothing",
        favorites: "Favourite pens",
        saveFavorite: "Save this pen as a favourite",
        removeFavorite: "Remove favourite",
        fingerDraw: "Draw with finger",
        fingerDrawOn: "Finger draws",
        fingerDrawOff: "Finger scrolls",
        palmRejectOn: "Palm rejection on",
        palmRejectOff: "Palm rejection off",
        more: "More",
        resetPen: "Reset pen settings",
        eraserStroke: "Whole stroke",
        eraserArea: "Part of stroke",
        targetAll: "Everything",
        targetInk: "Pen only",
        targetHl: "Highlights only",
        eraserSize: "Eraser size",
        eraseAll: "Erase whole page",
        eraseAllConfirm: "इस पृष्ठ का सारा हस्तलेखन मिटाएँ? आप इसे पूर्ववत कर सकते हैं।",
        quickStyles: "त्वरित शैलियाँ",
        snapShapes: "आकृतियाँ सुधारें",
        undo: "Undo drawing",
        redo: "Redo drawing",
        modeSelect: "Select",
        selLasso: "Lasso",
        selRect: "Rectangle",
        selAll: "Select all",
        selHint: "अपने हस्तलेखन के चारों ओर घेरा बनाकर उसे चुनें, या एक रेखा पर टैप करें।",
        selCount: "{0} चयनित",
        selDelete: "Delete",
        selCopy: "Copy",
        selCut: "Cut",
        selPaste: "Paste",
        selDuplicate: "Duplicate",
        selColor: "Change colour",
        selWidth: "Change thickness",
        selFront: "Bring to front",
        selBack: "Send to back",
        selNeaten: "Make shapes neat",
        selNeatNone: "सुधारने के लिए कोई रेखा या आकृति नहीं मिली।",
        selToText: "Handwriting to text",
        shapeSnap: "Hold still to snap shapes",
        ocrConsent: "आपका हस्तलेखन पढ़ने के लिए चुनी गई रेखाओं का चित्र एक AI सेवा को भेजा जाएगा। आपका हस्तलेखन नहीं बदलेगा। जारी रखें?",
        ocrTitle: "Handwriting as text",
        ocrLoading: "आपका हस्तलेखन पढ़ा जा रहा है...",
        ocrError: "हस्तलेखन पढ़ा नहीं जा सका। पुनः प्रयास करें या कम चुनें।",
        ocrEmpty: "चयन में कोई लेखन नहीं मिला।",
        ocrLowConf: "कुछ शब्द गलत हो सकते हैं (न पढ़े जाने पर [?] दिखता है)। डालने से पहले टेक्स्ट जाँच लें।",
        ocrEdit: "डालने से पहले आप टेक्स्ट संपादित कर सकते हैं।",
        ocrInsert: "Insert as text",
        ocrInsertDelete: "Insert and remove handwriting",
        ocrCancel: "Cancel",
      },
      editor: {
        back: "Back to notes",
        titlePlaceholder: "Title",
        bodyPlaceholder: "लिखना शुरू करें...",
        addPage: "Add page",
        pdfOnlyHint: "इस नोट में सिर्फ़ PDF पृष्ठ हैं। टाइप करने या फ़ोटो जोड़ने के लिए एक पृष्ठ जोड़ें।",
        pageLabel: "Page",
        loadError: "यह नोट खोला नहीं जा सका।",
        undo: "Undo",
        redo: "Redo",
        normalText: "Normal text",
        heading1: "Heading 1",
        heading2: "Heading 2",
        heading3: "Heading 3",
        bold: "Bold",
        italic: "Italic",
        underline: "Underline",
        strike: "Strikethrough",
        textColor: "Text colour",
        resetColor: "Default colour",
        highlight: "Highlight",
        removeHighlight: "Remove highlight",
        superscript: "Superscript",
        subscript: "Subscript",
        bulletList: "Bulleted list",
        numberedList: "Numbered list",
        checklist: "Checklist",
        quote: "Quote",
        codeBlock: "Code block",
        inlineCode: "Inline code",
        link: "Link",
        linkPrompt: "लिंक का पता (https://...)",
        fontDefault: "डिफ़ॉल्ट",
        removeLink: "Remove link",
        table: "Insert table",
        addRow: "Add row",
        addColumn: "Add column",
        deleteRow: "Delete row",
        deleteColumn: "Delete column",
        deleteTable: "Delete table",
        divider: "Divider",
        alignLeft: "Align left",
        alignCenter: "Align centre",
        alignRight: "Align right",
        clearFormat: "Clear formatting",
        fontSize: "Text size",
        sizeSmall: "Small",
        sizeNormal: "Normal",
        sizeLarge: "Large",
        sizeHuge: "Huge",
        fontFamily: "Font",
        increaseSize: "Increase font size",
        decreaseSize: "Decrease font size",
        alignJustify: "Justify",
        find: "Find and replace",
        findPlaceholder: "खोजें...",
        replacePlaceholder: "इससे बदलें...",
        replace: "Replace",
        replaceAll: "Replace all",
        noMatches: "कोई मिलान नहीं",
        matchCount: "{0} / {1}",
        next: "Next",
        prev: "Previous",
        close: "Close",
        words: "{0} शब्द",
        chars: "{0} अक्षर",
        readTime: "{0} मिनट में पढ़ें",
        focusMode: "Focus mode",
        exitFocus: "Exit focus mode",
        presentMode: "प्रस्तुति मोड",
        exitPresent: "प्रस्तुति बंद करें",
        readAloud: "Read aloud",
        stopReading: "Stop reading",
        shortcuts: "Keyboard shortcuts",
        shortcutsTitle: "Shortcuts",
        pageHint: "Page",
      },
    },
    notes: {
      header: { title: 'डीप लर्निंग नोट्स', subtitle: 'वीडियो से अपने आप बनते हैं — कुछ भी बदलो, ये तुम्हारे अपने हैं' },
      topicPlaceholder: 'डीप लर्निंग के लिए टॉपिक...',
      deepDiveCta: 'डीप डाइव',
      linkPlaceholder: 'लिंक',
      fromVideoCta: 'वीडियो से',
      invalidUrlError: 'गलत YouTube लिंक',
      genericGenerateError: 'नोट्स बनाने में गलती हुई',
      genericVideoGenerateError: 'वीडियो से नोट्स बनाने में गलती हुई',
      sections: {
        summary: 'सारांश',
        myNotes: 'मेरे नोट्स',
        coreConcept: 'मुख्य कॉन्सेप्ट',
        workedExamples: 'हल किए उदाहरण',
        misconceptions: 'गलतफहमियां',
        realWorldApp: 'असल दुनिया में उपयोग',
        advanced: 'एडवांस्ड',
        practice: 'अभ्यास',
        insights: 'मुख्य बातें',
      },
      sectionUnavailable: 'यह सेक्शन अभी इस नोट के लिए उपलब्ध नहीं है — नए नोट्स बनाने के लिए "डीप डाइव" या "वीडियो से" फिर से चलाएं।',
      sourceVideoLink: 'मूल वीडियो देखें',
      transcriptSourceNote: 'ये नोट्स वीडियो की ट्रांसक्रिप्ट से बनाए गए हैं',
      metadataSourceNote: 'ट्रांसक्रिप्ट उपलब्ध नहीं थी — सिर्फ टाइटल/डिस्क्रिप्शन से बनाए गए',
      emptyState: {
        title: 'गहराई से सीखने के लिए एक टॉपिक डालें',
        subtitle: 'बेसिक्स से आगे — WHY, HOW और WHERE कवर करता है',
      },
    },
    videos: {
      header: { title: 'वीडियो', subtitle: 'खोजें • देखें • व्यक्तिगत सुझाव' },
      searchPlaceholder: 'वीडियो खोजें...',
      searchCta: 'खोजें',
      noResultsYet: 'खोजकर शुरू करें',
      backToVideo: '← वीडियो पर वापस जाएं',
      score: 'स्कोर: {0}/100',
      helpfulCta: 'मददगार',
      notForMeCta: 'मेरे लिए नहीं',
      nextCta: 'अगला',
      loadingNextCta: 'नए वीडियो ढूंढ रहा हूं...',
      watchProgress: {
        title: 'देखने की प्रगति',
        watched: 'देखा गया',
        pauses: 'रुका:',
        rewinds: 'पीछे किया:',
        speed: 'स्पीड:',
        complete: 'पूरा:',
      },
      deepNotesCta: 'डीप नोट्स',
      researchCta: 'रिसर्च',
      selectVideoPrompt: 'देखने के लिए एक वीडियो चुनें',
      verifiedBadge: 'सत्यापित',
      dismissAria: 'बंद करें',
      errors: {
        noMoreVideos: '"{0}" के लिए और नए वीडियो नहीं मिले — सभी दिखाए जा चुके हैं।',
        searchSomethingFirst: 'पहले कुछ खोजें',
        noVideosFound: 'कोई वीडियो नहीं मिला, कुछ और खोजें',
        searchFailed: 'खोज विफल हुई, कंसोल जांचें',
      },
    },
    mentor: {
      header: { title: 'AI मेंटर', subtitle: 'अटक गए? यहां पूछें — इसे पता है आप अभी क्या सीख रहे हैं' },
      welcomeMessage:
        'नमस्ते! मैं आपका AI मेंटर हूं।\n\nआप मुझसे कुछ भी पूछ सकते हैं:\n• कॉन्सेप्ट समझाना\n• असल दुनिया की मिसालें\n• क्विज़ लेना\n• प्रोजेक्ट आइडिया\n• आम गलतियां\n\nनीचे दिए सुझाव आज़माएं, या अपना सवाल टाइप करें!',
      suggestedPrompts: [
        { icon: '', label: 'आसानी से समझाओ', prompt: 'यह कॉन्सेप्ट आसान भाषा में समझाओ' },
        { icon: '', label: 'गहराई से', prompt: 'इसे उदाहरणों के साथ विस्तार से समझाओ' },
        { icon: '', label: 'असल मिसाल', prompt: 'मुझे इसकी असल दुनिया की मिसाल दो' },
        { icon: '', label: 'क्विज़ लो', prompt: 'इस टॉपिक पर एक क्विज़ बनाओ' },
        { icon: '', label: 'प्रोजेक्ट आइडिया', prompt: 'एक छोटा प्रोजेक्ट सुझाओ' },
        { icon: '', label: 'अटक गया', prompt: 'मैं इस टॉपिक में अटक गया हूं। सबसे छोटी छूटी हुई बुनियादी बात पहचानकर आसान भाषा में समझाएं, फिर एक छोटा सवाल पूछें।' },
      ],
      youLabel: 'आप',
      mentorLabel: 'मेंटर',
      inputPlaceholder: 'कुछ भी पूछें...',
      sendCta: 'भेजें',
      newChat: 'नई चैट',
      history: 'हिस्ट्री',
      historyEmpty: 'अभी कोई पुरानी चैट नहीं है। नया सवाल पूछते ही यहां सेव हो जाएगी।',
      deleteChat: 'चैट डिलीट करें',
      deleteConfirm: 'यह चैट हमेशा के लिए डिलीट हो जाएगी। पक्का?',
      deleteCta: 'डिलीट',
      cancelCta: 'रद्द करें',
      closeCta: 'बंद करें',
      errors: {
        generic: 'कुछ गड़बड़ हो गई ({0})। थोड़ी देर में फिर कोशिश करें।',
        noResponse: 'जवाब नहीं मिल पाया, फिर से कोशिश करें।',
        truncatedSuffix: '\n\n*( जवाब लंबा था और बीच में कट गया — "गहराई से" की जगह छोटा सवाल पूछें)*',
        network: 'नेटवर्क में गड़बड़ आई। इंटरनेट जांचें और फिर कोशिश करें।',
      },
    },
    progress: {
      header: { title: 'प्रगति', subtitle: 'आपके असली आंकड़े — स्ट्रीक, पढ़ाई का समय, कमजोर टॉपिक' },
      stats: { completion: 'पूर्णता', streak: 'स्ट्रीक', totalStudyTime: 'कुल पढ़ाई का समय', retention: 'रिटेंशन' },
      completionBar: { topicsDone: '{0}/{1} टॉपिक पूरे', inProgress: '{0} जारी हैं' },
      emptyState: {
        title: 'अभी ट्रैक करने को कुछ नहीं है',
        body: 'रोडमैप से कोई टॉपिक शुरू करें — प्रगति अपने आप यहां दिखनी शुरू हो जाएगी।',
      },
      timeTracking: { title: 'टाइम ट्रैकिंग', last7Days: 'पिछले 7 दिन: {0} मिनट', minutesTitle: '{0} मिनट' },
      masteryHeatmap: { title: 'महारत हीटमैप', legendWeak: 'कमजोर', legendOk: 'ठीक', legendStrong: 'मजबूत', aria: '{0}: {1}% महारत', estimated: 'प्रगति से अनुमानित', observed: '{0} रेटिंग से देखा गया याद-स्तर', testAcc: '{1} हालिया टेस्ट में टेस्ट सटीकता {0}%' },
      retentionDetail: { title: 'रिटेंशन', dueToday: 'आज देय', overdue: 'बकाया', mastered: 'महारत' },
      weakAreas: { title: 'कमजोर टॉपिक', noneFound: 'कोई कमजोर टॉपिक नहीं मिला — सब कुछ ठीक चल रहा है।', progressEstimate: 'प्रगति का अनुमान', recallCount: 'याद · {0}' },
    },
    dictionary: {
      subtitle: 'शब्दों के अर्थ, उच्चारण और भाषा से जुड़े रूप जानें।',
      searchPlaceholder: 'अंग्रेज़ी शब्द खोजें…',
      searchAria: 'शब्दकोश में खोजें',
      loading: 'शब्दकोश लोड हो रहा है…',
      loadError: 'शब्दकोश लोड नहीं हो पाया। इंटरनेट जांचें और फिर कोशिश करें।',
      retry: 'फिर कोशिश करें',
      recent: 'हाल ही में खोजे गए',
      searching: 'खोज रहे हैं…',
      noEntry: '"{0}" का अर्थ नहीं मिला। दूसरी स्पेलिंग आज़माएँ।',
      hindi: 'हिंदी',
      sanskrit: 'संस्कृत',
      discoveryTitle: 'आज एक नया शब्द खोजें',
      discoverySubtitle: 'शब्दकोश से चुने गए कुछ शब्द।',
      surpriseMe: 'नए शब्द दिखाएँ',
      pronunciation: 'उच्चारण सुनें',
      explore: 'देखें',
      searchError: 'शब्द लोड नहीं हो पाया। फिर कोशिश करें।',
      meanings: 'अर्थ',
      forms: 'अन्य रूप',
      suggestionsAria: 'शब्द सुझाव',
      noSanskrit: 'संस्कृत में कोई समकक्ष शब्द नहीं मिला — आधुनिक शब्दों के लिए शास्त्रीय संस्कृत में अक्सर शब्द ही नहीं होता।',
      sanskritSourceApte: 'आप्टे की "स्टूडेंट्स इंग्लिश–संस्कृत डिक्शनरी" (1920) से।',
      sanskritSourceMonier: 'मोनियर-विलियम्स की इंग्लिश–संस्कृत डिक्शनरी (1851) से — पुरानी और कम सटीक है, भरोसा करने से पहले जांच लें।',
      sanskritSourceApprox: 'अनुमानित: हिंदी अर्थ के ज़रिए मिलाया गया है, इसलिए कभी-कभी असंबंधित शब्द भी आ सकता है।',
    },
    research: {
      header: { title: 'रिसर्च', subtitle: 'कोई भी टॉपिक खोजें — इंटरनेट से, गहराई से पढ़ने के लिए' },
      searchPlaceholder: 'क्या जानना है?',
      searchCta: 'खोजें',
      notGroundedNote: 'इस बार लाइव सर्च सोर्स नहीं मिला — नीचे दिया जवाब सामान्य जानकारी से है, हाल की किसी बात के लिए दोबारा जांच लें',
      genericError: 'रिसर्च नहीं हो पाई',
      noResults: "कोई नतीजा नहीं मिला। कोई दूसरा शब्द आज़माएँ।",
      mapAria: "इस खोज के स्रोतों का नक्शा",
      embedded: { title: 'रिसर्च (वीडियो के साथ-साथ)', hint: 'कुछ भी खोजें — वीडियो चलती रहेगी।' },
      closeAria: 'रिसर्च पैनल बंद करें',
      emptyState: { title: 'कोई भी टॉपिक खोजें', subtitle: 'वीडियो देखते हुए भी इसे साथ में खोल सकते हैं — Videos पेज से' },
    },
    currentAffairs: {
      title: 'करंट अफेयर्स',
      subtitle: 'प्रतियोगी परीक्षाओं के लिए आज की मुख्य खबरें, छोटे पॉइंट्स में',
      today: 'आज',
      loading: 'आज के करंट अफेयर्स तैयार हो रहे हैं…',
      retry: 'फिर कोशिश करें',
      dayNotAvailable: 'यह दिन उपलब्ध नहीं है।',
      tabs: { all: 'सभी', national: 'राष्ट्रीय', international: 'अंतरराष्ट्रीय', economy: 'अर्थव्यवस्था', sports: 'खेल', scitech: 'विज्ञान और तकनीक' },
      sourceLabel: 'स्रोत',
      aiNote: 'यह सार्वजनिक खबरों से AI द्वारा संक्षेप में तैयार किया गया है। ज़रूरी बात के लिए मूल स्रोत ज़रूर देखें।',
      reader: { articleView: 'लेख पढ़ें', fallback: 'कुछ समाचार वेबसाइटें ऐप के अंदर खुलने से रोकती हैं। लेख न दिखे तो मूल पेज खोलें।', openOriginal: 'मूल लेख खोलें', unavailable: 'मूल लेख का लिंक उपलब्ध नहीं है।', kicker: 'Learning OS · न्यूज़ रीडर', close: 'रीडर बंद करें' },
      savedLabel: 'सेव किए गए',
      noSaved: 'अभी कोई सेव किया हुआ पॉइंट नहीं है',
      genericError: 'कुछ गड़बड़ हो गई',
      openingDigest: 'आपका चैनल डाइजेस्ट खुल रहा है…',
      read: 'पढ़ें',
      readInApp: 'Learning OS में पढ़ें',
      save: 'सेव करें',
      removeSaved: 'सेव से हटाएँ',
    },
    channelDigest: {
      switchNews: 'अखबार',
      switchChannels: 'YouTube चैनल',
      subtitle: 'आपके चैनलों ने कल क्या बताया, वीडियो-दर-वीडियो और टॉपिक के हिसाब से',
      addPlaceholder: 'चैनल का लिंक, @handle या नाम',
      addButton: 'चैनल जोड़ें',
      adding: 'जोड़ रहे हैं…',
      limitReached: 'आप अधिकतम {0} चैनल जोड़ सकते हैं।',
      noChannels: 'कोई YouTube चैनल जोड़ें और कल के उसके सभी वीडियो का लिखित सार पाएँ।',
      removeAria: '{0} हटाएँ',
      dayLabel: 'कल ({0}) — रात 12 से रात 12 तक के सभी वीडियो',
      loading: 'कल के वीडियो ढूँढे जा रहे हैं…',
      retry: 'फिर कोशिश करें',
      noVideos: 'इस चैनल ने कल कोई वीडियो नहीं डाला।',
      progress: '{1} में से {0} वीडियो कवर हुए',
      summarising: 'सार बन रहा है…',
      videoFailed: 'इस वीडियो का सार नहीं बन पाया।',
      retryFailed: '{0} असफल वाले फिर से करें',
      videosTitle: 'वीडियो',
      noTranscript: 'सिर्फ़ टाइटल और डिस्क्रिप्शन से संक्षेप बनाया गया — ट्रांसक्रिप्ट उपलब्ध नहीं था।',
      watch: 'देखें',
      tabs: { all: 'सभी', national: 'राष्ट्रीय', international: 'अंतरराष्ट्रीय', economy: 'अर्थव्यवस्था', sports: 'खेल', scitech: 'विज्ञान और तकनीक', other: 'अन्य' },
      aiNote: 'यह चैनल के अपने वीडियो से AI द्वारा लिखा गया है। इसमें वही है जो चैनल ने कहा, पुष्ट तथ्य नहीं — ज़रूरी बात के लिए वीडियो ज़रूर देखें।',
    },
    recallCheck: {
      title: 'जल्दी याद करें — अगले वीडियो से पहले',
      hint: 'पीछे स्क्रॉल किए बिना, जो 2–3 मुख्य बातें याद हैं वे लिखें। आधा-अधूरा भी चलेगा — इसी से बात दिमाग में बैठती है।',
      placeholder: 'मुझे जो याद है…',
      doneNext: 'हो गया — अगला वीडियो',
      skip: 'छोड़ें',
    },
    dailyHabit: {
      title: 'आज की आदत',
      niceOne: 'बहुत बढ़िया। कल मिलते हैं।',
      done: 'हो गया',
      notToday: 'आज नहीं',
    },
    welcomeBack: {
      title: 'वापसी पर स्वागत है',
      nextTopic: 'कोई दबाव नहीं। बस एक छोटा-सा काम: “{0}” का एक छोटा रिविज़न। पाँच मिनट काफ़ी हैं।',
      noTopic: 'कोई दबाव नहीं। अपने रोडमैप से एक टॉपिक चुनें और आज थोड़ा-सा ही करें।',
      startRevision: '5 मिनट का रिविज़न शुरू करें',
      openRoadmap: 'रोडमैप खोलें',
      notNow: 'अभी नहीं',
    },
    pagePlaceholder: {
      comingSoon: 'जल्द आ रहा है',
      beta: 'बीटा',
      active: 'चालू',
      underConstruction: 'निर्माणाधीन',
      underConstructionBody: 'Learning OS रोडमैप का हिस्सा — UI तैयार है, अब इसे डेटा और इंजन से जोड़ा जाएगा।',
    },
    growthEdgesCard: {
      title: 'आपके सुधार के क्षेत्र',
      needPersonality: 'जानने के लिए Settings में पर्सनैलिटी चेक लें कि आपकी कौन-सी आदतें आपके टेस्ट में दिखती हैं।',
      none: 'आपके टेस्ट में अभी कोई सुधार का क्षेत्र नहीं दिख रहा। जैसे-जैसे आप और टेस्ट देंगे यह अपडेट होता रहेगा।',
      intro: 'आपकी पर्सनैलिटी की वे आदतें जो आपके टेस्ट में भी दिखती हैं। आगे आज़माने के लिए छोटी बातें।',
      evidenceActivity: 'आपकी Learning OS गतिविधि में',
      evidenceTests: 'आपके Learning OS टेस्ट में',
      tryLabel: 'आज़माएँ:',
    },
    reviewSession: {
      inputPlaceholder: 'अपना जवाब यहाँ लिखें...',
      send: 'भेजें',
      howWell: 'ईमानदारी से बताइए, आपको यह कितना याद था?',
      tryLater: 'बाद में फिर कोशिश करें',
      done: 'हो गया',
      quizFailed: 'क्विज़ लोड नहीं हो सका: {0}',
      errorPrefix: 'त्रुटि: {0}',
    },
    shortsBank: {
      title: 'शॉर्ट्स बैंक',
      back: 'वापस',
      inBank: 'आपके बैंक में',
      earnedToday: 'आज कमाए',
      skipsToday: 'आज के स्किप',
      minutes: '{0} मिनट',
      totalSkips: 'अब तक कुल स्किप: {0}',
      savedTitle: 'सेव किए गए शॉर्ट्स',
      savedHint: 'ब्रेक स्किप करें तो कुछ शॉर्ट्स यहाँ सेव हो जाते हैं। एक देखने पर आपके बैंक से 1 मिनट कटता है।',
      nothingSaved: 'अभी कुछ सेव नहीं है। कुछ कमाने के लिए अगला ब्रेक स्किप करें।',
      shortFallback: 'शॉर्ट',
      watch: 'देखें · 1 मिनट',
      remove: 'हटाएँ',
      bankEmpty: 'आपका बैंक खाली है। और कमाने के लिए ब्रेक स्किप करें।',
      paidFromBank: 'आपके बैंक से चुकाया गया',
      done: 'हो गया',
    },
    breakFeed: {
      title: 'ब्रेक',
      backToVideo: 'वीडियो पर वापस',
      loading: 'आपका ब्रेक लोड हो रहा है…',
      noShorts: 'अभी कोई शॉर्ट्स नहीं हैं। अपने वीडियो पर वापस चलें?',
      previous: 'पिछला',
      next: 'अगला',
      timeline: 'ब्रेक की टाइमलाइन',
      timeUp: 'ब्रेक का समय खत्म',
      waiting: 'आपका वीडियो वहीं इंतज़ार कर रहा है जहाँ आपने छोड़ा था।',
      spend: 'बैंक से 2 मिनट खर्च करें 💰',
      earnMore: 'और शॉर्ट्स का समय कमाने के लिए ब्रेक स्किप करें 💰',
    },
    dailyTest: {
      queueHintBefore: 'AI विश्लेषण के बिना फ़ोटो/PDF कतार में डालें, या प्रश्न पेस्ट/टाइप करें। टेस्ट में आने से पहले प्रश्नों के उत्तर ज़रूरी हैं। काम पूरा होने पर ',
      saveBank: 'प्रश्न बैंक सेव करें',
      queueHintAfter: ' दबाएँ।',
      bankFull: 'सेव नहीं हो सका — आपके ब्राउज़र का स्टोरेज भर गया है। कुछ प्रश्न हटाएँ या पुराना डेटा साफ़ करें, फिर दोबारा कोशिश करें।',
      bankSaved: 'प्रश्न बैंक सेव हो गया: {0} प्रश्न।',
      bankSavedQueued: 'प्रश्न बैंक सेव हो गया। कतार की फ़ोटो तभी जाँची जाएँगी जब किसी टेस्ट को और प्रश्न चाहिए होंगे।',
      processedErr: '{0} पृष्ठ प्रोसेस हुए। {1} बाकी पृष्ठ/फ़ाइलें दोबारा कोशिश के लिए सेव हैं।',
      processedPartial: 'इस टेस्ट के लिए ज़रूरी सिर्फ़ {0} पृष्ठ प्रोसेस हुए। {1} स्रोत फ़ाइलें आगे के टेस्ट के लिए कतार में हैं।',
      needAnswers: 'प्रश्न सेव हो गए, पर कुछ के उत्तर पहले चाहिए। टेस्ट शुरू करने से पहले "प्रश्न बैंक बदलें" खोलकर उनके उत्तर पूरे करें।',
      noneReady: 'कोई प्रश्न तैयार नहीं है। पहले फ़ोटो/PDF जोड़ें या प्रश्न टाइप करें।',
      prepareFailed: 'डेली टेस्ट तैयार नहीं हो सका। आपकी कतार की फ़ाइलें सुरक्षित हैं।',
      restored: 'बैकअप वापस आ गया।',
      badBackup: 'यह फ़ाइल डेली टेस्ट का सही बैकअप नहीं है।',
      confirmReset: 'पूरा प्रश्न बैंक और डेली टेस्ट की सारी प्रगति मिटा दें? आपके पूरे हो चुके नतीजे "पिछले प्रयास" में रहेंगे।',
      backToTests: 'टेस्ट पर वापस',
      title: 'डेली टेस्ट',
      intro: 'फ़ोटो एक बार कतार में डालें। टेस्ट माँगने पर AI उतनी ही फ़ाइलें पढ़ता है जितनी ज़रूरी हों; बाकी आगे के लिए सेव रहती हैं।',
      startTitle: 'पहले अपने प्रश्न जोड़ें',
      startBody: 'अपने प्रश्नपत्र की फ़ोटो या PDF जोड़ें (या प्रश्न पेस्ट/टाइप करें)। यह सिर्फ़ एक बार करना है।',
      addQuestions: 'प्रश्न जोड़ें',
      doneTitle: 'आज का टेस्ट पूरा हो गया',
      doneBody: 'आपका अगला टेस्ट कल तैयार होगा। नतीजा "पिछले प्रयास" में देखें।',
      statusMissed: 'आपका छूटा हुआ टेस्ट इंतज़ार कर रहा है',
      statusReady: 'आज का टेस्ट तैयार है',
      statusPrepare: 'कतार की फ़ाइलों से टेस्ट तैयार करें',
      statusToday: 'आज का टेस्ट',
      pendingLine: '{0} प्रश्न{1}{2}',
      minutesSuffix: ' · {0} मिनट',
      noTimer: ' · कोई टाइमर नहीं',
      sameQuestions: ' · वही प्रश्न, छोड़े नहीं गए',
      readyLine: '{0} प्रश्न तैयार · {1} फ़ाइलें प्रतीक्षा में{2}',
      upTo: ' · अधिकतम {0} मिनट',
      preparing: 'प्रश्न तैयार हो रहे हैं…',
      startToday: 'आज का टेस्ट शुरू करें',
      settings: 'सेटिंग्स',
      perDay: 'रोज़ के प्रश्न',
      minPerQ: 'प्रति प्रश्न मिनट (0 = कोई टाइमर नहीं)',
      settingsNote: 'बदली हुई संख्या अगले टेस्ट से लागू होगी (इंतज़ार कर रहे टेस्ट के प्रश्न वही रहते हैं)।',
      progress: 'आपकी प्रगति',
      progressLine1: 'बैंक में {0} प्रश्न · {1} फ़ोटो/PDF फ़ाइलें प्रतीक्षा में · {2} डेली टेस्ट पूरे · राउंड {3}',
      progressLine2: 'इस राउंड में {0} प्रश्न अभी इस्तेमाल नहीं हुए · पूरे बैंक के लिए लगभग {1} दिन',
      wrongLine: '{0} प्रश्न जो आपने गलत किए — अगले राउंड में वे सबसे पहले आएँगे।',
      editBank: 'प्रश्न बैंक बदलें / और फ़ोटो जोड़ें',
      backup: 'बैकअप',
      restore: 'रिस्टोर',
      reset: 'रीसेट',
      footerBefore: 'आपका प्रश्न बैंक और डेली टेस्ट सिर्फ़ इसी ब्राउज़र में सेव हैं। ब्राउज़र डेटा साफ़ करने पर वे मिट जाएँगे — बीच-बीच में ',
      footerMid: ' करते रहें (और दूसरे डिवाइस पर ',
      footerAfter: ' करें)।',
    },
    testBuilder: {
      errTitle: 'टेस्ट को एक शीर्षक दें।',
      errTopic: 'टेस्ट का विषय/टॉपिक दें।',
      errNoQuestions: 'कम से कम एक प्रश्न जोड़ें।',
      errEmpty: 'प्रश्न {0} खाली है।',
      errOptions: 'प्रश्न {0}: कम से कम {1} विकल्प भरें।',
      errCorrect: 'प्रश्न {0}: सही विकल्प चुनें (वह भरे हुए विकल्पों में से एक होना चाहिए), या उत्तर-पत्र जोड़ें।',
      errModel: 'प्रश्न {0}: आदर्श उत्तर जोड़ें।',
      titleLabel: 'टेस्ट का शीर्षक',
      titlePlaceholder: 'जैसे: यूनिट 3 मॉक टेस्ट',
      durationLabel: 'अवधि (मिनट, 0 = कोई टाइमर नहीं)',
      topicLabel: 'टॉपिक / विषय',
      topicPlaceholder: 'जैसे: ऑर्गेनिक केमिस्ट्री',
      addMcq: 'MCQ प्रश्न जोड़ें',
      addSubjective: 'विषयपरक प्रश्न जोड़ें',
      bulkImport: 'एक साथ इम्पोर्ट',
      saveBank: 'प्रश्न बैंक सेव करें',
      saveChanges: 'बदलाव सेव करें',
      saveTest: 'टेस्ट सेव करें',
      cancel: 'रद्द करें',
      closeBulk: 'एक साथ इम्पोर्ट बंद करें',
      bulkHintBefore: 'जितने चाहें उतने प्रश्न एक के बाद एक पेस्ट करें, बीच में सिर्फ़ ',
      bulkHintAfter: ' वाली एक लाइन रखें।',
      hideExample: 'फ़ॉर्मैट का उदाहरण छिपाएँ',
      showExample: 'फ़ॉर्मैट का उदाहरण दिखाएँ',
      bulkPlaceholder: 'अपने प्रश्न यहाँ पेस्ट करें...',
      importQuestions: 'प्रश्न इम्पोर्ट करें',
      mcq: 'MCQ',
      subjective: 'विषयपरक',
      moveUp: 'ऊपर ले जाएँ',
      moveDown: 'नीचे ले जाएँ',
      removeQuestion: 'प्रश्न हटाएँ',
      questionPlaceholder: 'प्रश्न का पाठ',
      optionsHint: 'विकल्प · सही उत्तर चुनें',
      setCorrectAria: 'विकल्प {0} को सही उत्तर बनाएँ',
      correct: 'सही',
      setCorrect: 'सही चुनें',
      optionAria: 'विकल्प {0} का पाठ',
      optionPlaceholder: 'विकल्प {0} लिखें',
      removeOptionAria: 'विकल्प {0} हटाएँ',
      addOption: 'विकल्प जोड़ें',
      radioHint: 'सही विकल्प के पास वाला रेडियो बटन चुनें। {0}–{1} विकल्प रख सकते हैं; सेव करते समय खाली विकल्प हट जाते हैं।',
      modelAnswerPlaceholder: 'आदर्श उत्तर (जमा करने के बाद आपको दिखेगा, खुद जाँचने के लिए)',
      explanationPlaceholder: 'व्याख्या (वैकल्पिक, नतीजों में दिखेगी)',
      marks: 'अंक',
      negativeMarks: 'नेगेटिव अंक',
    },
    liveJoin: {
      errNotAllowed: 'यह नंबर टेस्ट की सूची में नहीं है या पहले से किसी दूसरे डिवाइस से जुड़ा है। इसे जाँचें या अपने होस्ट से मदद माँगें।',
      errOtherDevice: 'यह नंबर पहले से किसी दूसरे डिवाइस पर इस्तेमाल हो रहा है। अपने होस्ट से इसे अनलॉक करने को कहें।',
      errJoin: 'जुड़ नहीं सके। अपना इंटरनेट जाँचें और दोबारा कोशिश करें।',
      errName: 'कृपया अपना पूरा नाम लिखें।',
      errPhone: 'कृपया सही 10 अंकों का फ़ोन नंबर लिखें।',
      errStart: 'शुरू नहीं हो सका। अपना इंटरनेट जाँचें और दोबारा कोशिश करें।',
      unanswered: '{0} प्रश्न बिना उत्तर के हैं। फिर भी जमा करें?',
      submitNow: 'क्या अभी टेस्ट जमा करें?',
      loading: 'लोड हो रहा है...',
      notFound: 'टेस्ट नहीं मिला',
      checkCode: 'कोड या लिंक ({0}) जाँचें और दोबारा कोशिश करें।',
      noCode: 'कोई कोड नहीं',
      submitted: 'जमा हो गया ✓',
      alreadyRecorded: 'आपके उत्तर पहले ही दर्ज हो चुके हैं (या टेस्ट बंद हो गया है)। ',
      recorded: 'आपके उत्तर दर्ज हो गए हैं। ',
      rankingNote: 'रैंकिंग आपका होस्ट साझा करेगा। अब आप इस पेज को आराम से बंद कर सकते हैं।',
      makeOwn: 'अपने खुद के प्रैक्टिस टेस्ट बनाएँ — मुफ़्त',
      alreadyEnded: 'यह टेस्ट पहले ही खत्म हो चुका है।',
      liveTest: 'लाइव टेस्ट',
      questionsCount: '{0} प्रश्न',
      questionsMinutes: '{0} प्रश्न · {1} मिनट',
      namePlaceholder: 'आपका पूरा नाम',
      phonePlaceholder: 'फ़ोन नंबर (10 अंक)',
      joining: 'जुड़ रहे हैं...',
      joinTest: 'टेस्ट से जुड़ें',
      hostClosed: 'होस्ट ने यह टेस्ट बंद कर दिया है।',
      ready: 'तैयार हैं, {0}?',
      timerStarts: '{0} मिनट — टाइमर "शुरू करें" दबाने पर चालू होगा',
      noTimer: 'कोई टाइमर नहीं',
      onlyOnce: 'यह टेस्ट आप सिर्फ़ एक बार दे सकते हैं',
      keepOpen: 'जमा करने तक इस पेज को खुला रखें',
      starting: 'शुरू हो रहा है...',
      startTest: 'टेस्ट शुरू करें',
      hostEnded: 'होस्ट ने यह टेस्ट खत्म कर दिया है।',
      loadingTest: 'टेस्ट लोड हो रहा है...',
      sending: 'आपके उत्तर भेजे जा रहे हैं...',
      sendFailed: 'आपके उत्तर नहीं भेजे जा सके। अपना इंटरनेट जाँचें।',
      retry: 'फिर कोशिश करें',
      submit: 'जमा करें',
      keepWorking: 'लिखते रहें',
    },
    liveHost: {
      errKey: 'उत्तर-कुंजी लोड नहीं हो सकी।',
      errCreate: 'सेशन नहीं बन सका।',
      errEnd: 'टेस्ट खत्म नहीं हो सका। अपना इंटरनेट जाँचें और दोबारा कोशिश करें।',
      confirmTaking: '{0} विद्यार्थी अभी भी टेस्ट दे रहे हैं। टेस्ट खत्म करने पर उनके न भेजे गए उत्तर खो जाएँगे। फिर भी खत्म करें?',
      confirmNotTaken: 'सूची में {0} विद्यार्थियों ने टेस्ट नहीं दिया है। खत्म करने के बाद कोई जुड़ नहीं सकेगा। अभी खत्म करें?',
      confirmEnd: 'टेस्ट खत्म करके रैंकिंग दिखाएँ?',
      back: 'टेस्ट पर वापस',
      title: 'लाइव टेस्ट · {0}',
      intro: 'एक टेस्ट, एक ही समय पर कई लोग। अंत में सबकी रैंकिंग अंकों के आधार पर होती है।',
      loading: 'लोड हो रहा है...',
      loadingSession: 'सेशन लोड हो रहा है...',
      willUse: '{0} प्रश्न इस्तेमाल होंगे',
      timerAll: 'टाइमर: सबके लिए {0} मिनट।',
      noTimerEnd: 'कोई टाइमर नहीं — टेस्ट आप खुद खत्म करते हैं।',
      leftOut: '{0} प्रश्न छोड़े गए: उनकी उत्तर-कुंजी नहीं है, या वे छोटे उत्तर वाले प्रश्न हैं जिन्हें खुद जाँचना पड़ता है।',
      creating: 'बन रहा है...',
      create: 'लाइव सेशन बनाएँ',
      noGradable: 'इस टेस्ट में अभी कोई ऑटो-ग्रेड होने वाला प्रश्न नहीं है।',
      live: 'लाइव — सूची के विद्यार्थी आपके टेस्ट खत्म करने तक कभी भी टेस्ट दे सकते हैं',
      joinCode: 'जुड़ने का कोड',
      copyCode: 'कोड कॉपी करें',
      joinLink: 'जुड़ने का लिंक (WhatsApp / स्क्रीन पर साझा करें)',
      copyLink: 'लिंक कॉपी करें',
      timerEach: 'हर विद्यार्थी को उस पल से {0} मिनट मिलते हैं जब वह खुद "शुरू करें" दबाता है।',
      noTimerEach: 'कोई टाइमर नहीं — हर विद्यार्थी जमा करने पर खत्म करता है।',
      onList: 'सूची में',
      takingNow: 'अभी दे रहे हैं',
      submitted: 'जमा किए',
      endShow: 'टेस्ट खत्म करें और रैंकिंग दिखाएँ',
      calculating: 'रैंकिंग निकाली जा रही है...',
      enrolled: 'नामांकित',
      topScore: 'सबसे ऊँचा स्कोर',
      downloadPdf: 'रैंकिंग PDF डाउनलोड करें',
      rank: 'रैंक',
      name: 'नाम',
      phone: 'फ़ोन',
      marks: 'अंक',
      time: 'समय',
      notSubmitted: 'जमा नहीं किया',
      newSession: 'इस टेस्ट के लिए नया लाइव सेशन शुरू करें',
      noValid: 'कोई सही 10 अंकों का नंबर नहीं मिला ({0} लाइनें छोड़ी गईं)।',
      typeFirst: 'पहले फ़ोन नंबर टाइप या पेस्ट करें।',
      added: '{0} जोड़े गए।',
      addedInvalid: '{0} जोड़े गए, {1} गलत नंबर छोड़े गए।',
      errSaveNumbers: 'नंबर सेव नहीं हो सके। अपना इंटरनेट जाँचें और दोबारा कोशिश करें।',
      allowedTitle: 'अनुमत विद्यार्थी · {0} जोड़े · {1} जुड़े',
      allowedHint: 'सिर्फ़ यही फ़ोन नंबर जुड़ सकते हैं, और हर नंबर टेस्ट सिर्फ़ एक बार दे सकता है।',
      numbersPlaceholder: 'हर लाइन में एक — नंबर, या "नाम, नंबर"\n9876543210\nरवि कुमार, 98765 43211',
      adding: 'जोड़ रहे हैं...',
      addNumbers: 'नंबर जोड़ें',
      statusSubmitted: 'जमा किया',
      statusJoined: 'जुड़ा',
      statusNotJoined: 'नहीं जुड़ा',
      unlockTitle: 'इस नंबर को अनलॉक करें ताकि विद्यार्थी दूसरे फ़ोन से फिर जुड़ सके',
      removeTitle: 'सूची से हटाएँ',
    },
    focusPlayer: {
      errLoad: 'वीडियो लोड नहीं हो सके',
      errNone: 'कोई वीडियो नहीं मिला। कोई आसान टॉपिक आज़माएँ।',
      errGeneric: 'कुछ गड़बड़ हो गई। दोबारा कोशिश करें।',
      skippedEarn: 'स्किप हो गया! +{0} मिनट और कुछ शॉर्ट्स आपके बैंक में सेव हो गए 💰',
      skippedFull: 'स्किप हो गया! आपका शॉर्ट्स बैंक भरा हुआ है 💰',
      breakTitle: 'शानदार फ़ोकस! अब अपने शॉर्ट्स का समय?',
      breakBody: '{0} मिनट। आपका वीडियो रुका हुआ है और यहीं से फिर चलेगा।',
      startShorts: 'शॉर्ट्स शुरू करें',
      skip: 'स्किप करें',
      approaching: 'आपका ब्रेक पास आ रहा है',
      back: '← वापस',
      timelineLoading: 'इस वीडियो के कॉन्सेप्ट खोजे जा रहे हैं…',
      timelineNone: 'इस वीडियो के लिए कॉन्सेप्ट टाइमलाइन उपलब्ध नहीं है।',
      reason: 'कारण: {0}',
      nowTeaching: 'अभी सिखा रहे हैं',
      addNote: '+ नोट',
      hideConcepts: 'कॉन्सेप्ट छिपाएँ',
      allConcepts: 'सभी कॉन्सेप्ट ({0})',
      addAll: 'सभी कॉन्सेप्ट मेरे नोट्स में जोड़ें',
      myNotes: 'मेरे नोट्स',
      addTime: '+ समय',
      notesPlaceholder: 'जो सीखें वह यहाँ लिखें…',
      savedAuto: 'अपने आप सेव हो जाता है',
      title: 'फ़ोकस प्लेयर',
      subtitle: 'एक टॉपिक। तीन वीडियो। कोई ध्यान भटकाने वाली चीज़ नहीं।',
      close: 'बंद करें',
      topicPlaceholder: 'आप क्या सीखना चाहते हैं?',
      langAny: 'कोई भी भाषा',
      langHi: 'हिंदी',
      langEn: 'अंग्रेज़ी',
      finding: 'खोज रहे हैं…',
      showMe: 'दिखाएँ',
      yourBank: 'आपका शॉर्ट्स बैंक',
      minutes: '{0} मिनट',
      skippedToday: 'आज स्किप किए: ',
      savedOpen: '{0} शॉर्ट्स सेव · खोलें →',
      locked: 'हर {0} मिनट के फ़ोकस के बाद शॉर्ट्स ब्रेक, हर ब्रेक {1} मिनट का।',
      lockedNote: 'यह आपने एक बार तय किया है, इसलिए स्थिर रहता है।',
      breakEvery: 'शॉर्ट्स ब्रेक हर',
      noBreaks: 'कोई ब्रेक नहीं',
      minOfFocus: '{0} मिनट के फ़ोकस के बाद',
      eachBreak: 'हर ब्रेक की अवधि',
      chooseOnce: 'इसे आप सिर्फ़ एक बार चुन सकते हैं।',
      pickAtLeast: 'ब्रेक चालू करने के लिए कम से कम 1 रुचि चुनें (अधिकतम 3)',
      pickUpTo: 'अपनी ब्रेक फ़ीड के लिए अधिकतम 3 रुचियाँ चुनें',
      pickN: 'चुनाव {0}',
    },
  },

  hinglish: {
    landing: {
      getStarted: 'Shuru Karo',
      dashboard: 'Dashboard',
      demo: 'Demo',
      tagline: 'Ek learning system jo aapke dimaag ke hisaab se dhalta hai — ulta nahi.',
      heroWords: ['Seekho', 'Jaise', 'Tum', 'Sochte Ho'],
    },
    demo: {
      title: 'Ye Kaise Kaam Karta Hai',
      subtitle: 'Learning OS jo bhi karta hai, ek hi jagah',
      startCta: 'Shuru Karo →',
      dashboardCta: 'Dashboard →',
      steps: [
        {
          icon: '',
          title: '1. Batao tum kaun ho',
          description:
            'Ek chhota onboarding tumhara role, goal, pasandida bhasha aur naam poochta hai.',
        },
        {
          icon: '',
          title: '2. Apne hisaab se roadmap pao',
          description:
            'Generic course list ke bajaye, tumhe apne goal ke hisaab se bana topic sequence milta hai — ek "WHY layer" ke saath jo batata hai har topic kyun zaroori hai, aur JEE ya board jaisi exam prep ke liye exam-weightage badges bhi.',
        },
        {
          icon: '',
          title: '3. Video Intel',
          description:
            'Har topic ke curated videos mein se pick karo ya apna video lock karo. Deep Notes transcript ko section-by-section breakdown mein badal deta hai taaki dobara dekhne ki zaroorat na pade.',
        },
        {
          icon: '',
          title: '4. Notes',
          description:
            'Tumne jo asal mein dekha usse bane auto-generated notes — insaan jaisi likhavat, AI bullet points ki deewar nahi.',
        },
        {
          icon: '',
          title: '5. Revision Engine',
          description:
            'Ek proven schedule pe spaced repetition (Day 1, 3, 7, 15, 30, 60) taaki jo seekha wo asal mein yaad rahe, ek hafte mein bhoole nahi.',
        },
        {
          icon: '',
          title: '6. AI Mentor',
          description:
            'Kahin atak gaye? Ek mentor se baat karo jo respect aur patience ke saath samjhata hai aur tumhare baat karne ke tarike ke hisaab se dhal jata hai.',
        },
        {
          icon: '',
          title: '7. Research',
          description:
            'Jab roadmap kaafi na lage, toh kisi bhi topic mein AI-assisted deep-dive research karo.',
        },
        {
          icon: '',
          title: '8. Progress',
          description:
            'Tumhari asal activity se real numbers — completion %, streak, study time, retention, aur ek mastery heatmap jo bilkul dikhata hai tum kahan weak ho.',
        },
        {
          icon: '',
          title: '9. Test',
          description:
            'Timer aur question palette ke saath NTA/JEE-style exam mode. Haath se test banao, questions bulk-paste karo, ya apni textbook ke photo/PDF se import karo — AI sirf photo/PDF padhne ke liye use hota hai.',
        },
        {
          icon: '',
          title: '10. Dictionary',
          description:
            'Pronunciation ke saath instant word lookup, app ke andar hi — matlab dekhne ke liye kahin aur jaane ki zaroorat nahi.',
        },
      ],
    },
    onboarding: {
      stepTitles: [
        { title: 'Tum kaun ho?', subtitle: 'Ek chuno' },
        { title: 'Tumhara goal?', subtitle: 'Ek chuno' },
        { title: 'Language', subtitle: 'Ek chuno' },
        { title: 'Kya seekhna chahte ho?', subtitle: 'Subject ya skill likho' },
        { title: 'Har hafte padhai ka time', subtitle: 'Har hafte ke hours chuno' },
        { title: 'Tumhara naam', subtitle: 'Type karo' },
      ],
      roles: {
        student: 'Student',
        developer: 'Developer',
        researcher: 'Researcher',
        business: 'Business',
        exam: 'Competitive Exam',
        creator: 'Creator',
      },
      goals: {
        job: 'Job Paana',
        skill: 'Skill Seekhna',
        research: 'Research',
        startup: 'Startup Banana',
        curiosity: 'Curiosity',
        mastery: 'Mastery',
        teaching: 'Padhana',
      },
      languages: {
        hindi: 'Hindi',
        english: 'English',
        hinglish: 'Hinglish',
        any: 'Koi Preference Nahi',
      },
      namePlaceholder: 'Naam likho',
      subjectPlaceholder: 'Jaise Excel, React, English, Physics',
      hoursLabel: 'Har hafte kitne hours',
      hoursHint: 'Baad mein roadmap se badal sakte ho.',
      validationMessage: 'Aage badhne se pehle yeh step poora karo.',
      back: '← Peeche',
      continue: 'Aage Badho →',
      start: 'Shuru Karo →',
      stepOf: 'Step {0} of {1}',
    },
    dashboard: {
      sidebar: {
        home: 'Home',
        roadmap: 'Roadmap',
        revision: 'Revision',
        notes: 'Notes',
        videos: 'Videos',
        mentor: 'Mentor',
        progress: 'Progress',
        research: 'Research',
        dictionary: 'Dictionary',
        test: 'Test',
        currentAffairs: 'Current Affairs',
      },
      greeting: {
        morning: 'Good Morning',
        afternoon: 'Good Afternoon',
        evening: 'Good Evening',
        night: 'Good Night',
      },
      tour: {
        dashboardIntro: [
          {
            title: 'Roadmap',
            content: 'Yahan aapke topics order me hain — foundation-first, isi order me follow karna best rahega.',
          },
          {
            title: 'Revision',
            content: 'Jo topics due hain revise karne ke liye, wo yahan dikhte hain.',
          },
          {
            title: 'Progress',
            content: 'Apni streak aur overall progress yahan track kar sakte ho.',
          },
          {
            title: 'Settings',
            content: 'Yahan se apna profile aur preferences badal sakte ho.',
          },
        ],
        videoPickerIntro: [
          {
            title: 'Ye 3 videos — same topic hai',
            content:
              'Teenon video ek hi concept sikhate hain, bas alag teaching style me (pace, examples, structure). Sirf ek chunkar dekhna hai jo aapko sabse suit kare — teeno dekhne ki zaroorat nahi.',
          },
          {
            title: 'Alag style, wahi concept',
            content: 'Ye doosra option hai — agar pehla wala suit na kare, to isse try kar sakte ho. Same cheez, bas presentation different.',
          },
        ],
      },
      checklist: {
        heading: 'Shuru karo',
        subheading: 'Ye 3 steps follow karo — is order me best result milega',
        steps: [
          {
            title: 'Apna learning style set karo',
            subtitle: 'Short AI interview — better video matches milenge',
            cta: 'Start',
          },
          {
            title: 'Apna roadmap banao',
            subtitle: 'Topics ka sahi order — kya pehle seekhna hai',
            cta: 'Generate',
          },
          {
            title: 'Pehla video dekho',
            subtitle: 'Roadmap ke pehle topic se shuru karo',
            cta: 'Watch',
          },
        ],
      },
      home: {
        revisionBanner: {
          overdueTitle: '{0} topics ka revision baaki hai — {1} overdue!',
          dueTitle: 'Aaj {0} topics revise karne hain',
          subtitle: 'Bhooliye mat — abhi kar lijiye',
        },
        hub: {
          eyebrow: 'Aapka personal learning network',
          mapTitle: 'Aapka learning map',
          noGoal: 'Ek learning goal chuno',
          streakChip: '{0} din ki streak',
          continueEyebrow: 'Jahan chhoda tha wahin se shuru karo',
          continueTitle: 'Learning jaari rakho',
          continueWithGoal: '{0} ke saath aage badho',
          continueEmpty: 'Ek goal chuno aur apna pehla learning path banao',
          resumeVideo: 'Video wahin se chalao',
          resumeRevision: 'Revision wahin se karo',
          resumeTest: 'Test wahin se karo',
          resumeCta: 'Resume',
          stoppedAt: '{0} par ruke the',
          resumeRevisionDetail: 'Wahi card, jahan chhoda tha',
          resumeTestDetail: 'Tumhare answers saved hain',
          resumeNote: 'Note wahin se kholo',
          resumeNoteDetail: 'Wahi note, jahan chhoda tha',
          progressLabel: 'Roadmap progress',
          topicsProgress: '{1} mein se {0} topics',
          consistencyTitle: 'Consistency',
          consistencyRange: 'Pichhle {0} hafte',
          dayStreakLabel: 'din ki streak',
          less: 'Kam',
          more: 'Zyada',
          actions: { revision: 'Revision', tests: 'Tests', mentor: 'AI Mentor', review: 'Review', practice: 'Practice', ask: 'Pucho', dueCount: '{0} baaki' },
          nextStep: { label: 'Suggested next step', setupProfile: 'Apna learning profile set up karo', chooseGoal: 'Ek learning goal chuno', overdue: '{0} topics ka revision baaki hai', due: '{0} topics revision ke liye ready hain', openRoadmap: 'Apna learning roadmap kholo' },
          space: { eyebrow: 'Aapka learning space', hint: 'Aapki poori learning journey', show: 'Learning map dekho', hide: 'Learning map chhupao', emptyTitle: 'Aapka map khaali hai', emptyBody: 'Aage badhne ke liye learning engines wapas lao.', restore: 'Learning engines wapas lao', coreStages: '5 core stages', nextStep: 'Next step', yourNextStep: 'Aapka next step', coreStage: 'Core stage' },
          student: 'Student',
          youAreHere: 'Aap yahan ho',
          learningGoal: '{0} seekh rahe ho',
          startsWithCuriosity: 'Curiosity se shuruaat',
          legend: { student: 'Student', engines: 'Learning engines', actions: 'Actions' },
          moreMenu: { button: 'More', searchPlaceholder: 'Apne tools dhundo...', noMatch: 'Koi matching tool nahi mila.' },
          customize: { button: 'Map customize karo', title: 'Apna learning map customize karo', body: 'Wahi engines rakho jo aap sabse zyada use karte ho. Map aapke device par save hota hai aur available hone par sync hota hai.', close: 'Band karo', onMap: 'Map par', add: 'Add karo', reset: 'Default par wapas', done: 'Ho gaya' },
          footer: { goalOne: '{0} active goal', goalMany: '{0} active goals', profileReady: 'Profile ready', profileMissing: 'Profile set up nahi hai' },
          engines: {
            know: { title: 'Know Me', subtitle: 'Samjho aap kaise seekhte ho' },
            plan: { title: 'Plan', subtitle: 'Clear direction banao' },
            learn: { title: 'Learn', subtitle: 'Plan ko progress mein badlo' },
            retain: { title: 'Retain', subtitle: 'Seekha hua yaad rakho' },
            prove: { title: 'Prove', subtitle: 'Dekho aap kya kar sakte ho' },
            research: { title: 'Research', subtitle: 'Naye ideas explore karo' },
            dictionary: { title: 'Dictionary', subtitle: 'Concepts dhundo' },
            currentAffairs: { title: 'Current Affairs', subtitle: 'Updated raho' },
          },
          tools: {
            profile: { label: 'Mind blueprint', detail: 'Learning profile' },
            roadmap: { label: 'Learning roadmap', detail: 'Aapke agle topics' },
            videos: { label: 'Video intelligence', detail: 'Focus ke saath seekho' },
            notes: { label: 'Notes workspace', detail: 'Apni soch likho' },
            mentor: { label: 'AI Mentor', detail: 'Pucho aur explore karo' },
            revision: { label: 'Revision room', detail: 'Yaad karo aur review karo' },
            test: { label: 'Tests and practice', detail: 'Samajh check karo' },
            progress: { label: 'Growth and progress', detail: 'Apni progress dekho' },
            research: { label: 'Research workspace', detail: 'Ideas aur sources explore karo' },
            dictionary: { label: 'Dictionary kholo', detail: 'Meanings aur concepts dhundo' },
            currentAffairs: { label: 'Current affairs', detail: 'Latest updates padho' },
          },
        },
        learnerFallback: 'Learner',
        statsCards: {
          goal: 'Goal',
          pickTopic: 'Pick a topic',
          openRoadmap: 'Open roadmap',
          revision: 'Revision',
          dueSuffix: '{0} due',
          overdueSuffix: '{0} overdue',
          caughtUp: 'Caught up',
          streak: 'Streak',
          day: 'day',
          days: 'days',
          keepGoing: 'Keep going',
          startToday: 'Start today',
        },
        suggestion: { label: 'Suggestion', customCta: 'Custom', watchCta: 'Watch' },
        learningStyleCard: {
          titleReady: 'Learning Style',
          titleNotReady: 'Find Your Style',
          subtitleReady: 'Profile ready — full report Settings me hai',
          subtitleNotReady: 'Short quiz for better matches',
          detailReady:
            '8 learning dimensions set — pace, depth, structure aur baaki. Settings → "Learning Profile Report" me poora breakdown dekho.',
          retakeCta: 'Retake Blueprint Interview',
          startCta: 'Start Blueprint Interview',
          analyzeVideosCta: "Analyze Videos I've Watched",
        },
      },
    },
    settingsModal: {
      title: 'Settings',
      theme: 'Theme',
      nameLabel: 'Name',
      roleLabel: 'Role',
      topicLabel: 'Subject / Topic',
      topicPlaceholder: 'Aap kya seekhna chahte ho?',
      languageLabel: 'Language',
      roadmapSection: {
        label: 'Roadmap',
        hint: 'Roadmap sirf ek baar banta hai. Agar topics bahut broad lag rahe hain ya learning style change kiya hai, dobara generate karo.',
        regenerateCta: 'Regenerate Roadmap',
        regeneratingCta: 'Regenerating...',
        successMsg: 'Naya roadmap ban gaya.',
        errorMsg: 'Kuch gadbad ho gayi, dobara try karo.',
      },
      learningProfileSection: {
        label: 'Learning Profile Report',
        hint: 'Yeh sirf request karne par dikhta hai — home page pe sirf ek short summary hoti hai.',
        viewCta: 'View Full Report',
        hideCta: 'Hide Report',
        dims: {
          pace: 'Pace',
          practical: 'Practical',
          structure: 'Structure',
          depth: 'Depth',
          language: 'Language',
          storytelling: 'Storytelling',
          repetition: 'Repetition',
          reliability: 'Reliability',
        },
      },
      saveCta: 'Save',
      deadlineNone: 'None',
      accountSection: {
        label: 'Account',
        signedInAs: 'Signed in as {0}',
        signOutCta: 'Sign Out',
      },
    },
    customPlaylistModal: {
      title: 'Custom Playlist',
      topicLabel: 'Topic',
      topicPlaceholder: 'e.g., Django basics',
      hoursLabel: 'Hours / week',
      deadlineLabel: 'Deadline',
      quickLabel: 'Quick:',
      loadingCta: 'Dhundh raha hoon...',
      noProfileHint: 'Pehle quiz complete karo for better matches',
      generateCta: 'Generate',
      generatingCta: 'Generating...',
    },
    learningQuiz: {
      assessmentLabel: 'Learning Style Assessment',
      quickCheckBadge: 'Quick check',
      lastOneBadge: 'Last one',
      hintText: 'Answer honestly — this shapes which videos we pick for you.',
      honestNote: 'Koi bhi answer galat nahi hai — bas honest raho.',
      questions: [
        {
          id: 'q1_pace',
          prompt: 'Ek hi ghante mein ek naya topic seekhna hai exam ke liye. Kaunsa video choose karoge?',
          options: [
            { key: 'A', text: 'Medium-length video jo thoda context deta hai, phir core points' },
            { key: 'B', text: 'Detailed 45-min video — sab kuch samjhata hai, lekin poora dekhne ka time na mile' },
            { key: 'C', text: 'Fast 15-min video — seedha core points, doubt aaya toh clarity nahi milegi' },
            { key: 'D', text: 'Video ke bajaye ek chhota written summary padhna, jaldi khatam' },
          ],
        },
        {
          id: 'q2_theory_practical',
          prompt: 'Naya concept seekhne ke liye kaunsa teacher choose karoge?',
          options: [
            { key: 'A', text: 'Thoda theory, phir seedha ek example — dono ka mix' },
            { key: 'B', text: 'Seedha formula/method deta hai — turant kaam shuru, "kyun" khud figure out karna hoga' },
            { key: 'C', text: 'Pehle poora "kyun" explain karta hai — confidence milega, shuru hone mein der lagegi' },
            { key: 'D', text: 'Sirf practice problems deta hai, koi explanation nahi — trial and error se seekho' },
          ],
        },
        {
          id: 'q3_structure',
          prompt: 'Group study ke liye content choose karna hai.',
          options: [
            { key: 'A', text: 'Fixed-order playlist — sabko same sequence follow karna hoga, koi flexibility nahi' },
            { key: 'B', text: 'Ek loose roadmap hai, topics ka order thoda flexible' },
            { key: 'C', text: 'Sirf ek playlist — jo interesting lage wahi pehle dekho, koi fixed order nahi' },
            { key: 'D', text: 'Kuch bhi organized nahi hai — jahan curiosity le jaaye' },
          ],
        },
        {
          id: 'q4_language',
          prompt: 'Do teachers available hain same topic ke liye.',
          options: [
            { key: 'A', text: 'Bilkul simple everyday language — koi technical term nahi' },
            { key: 'B', text: 'Technical/precise language — exact hai, extra effort lagta hai samajhne mein' },
            { key: 'C', text: 'Simple language, lekin kabhi-kabhi ek technical term aata hai (explain karke)' },
            { key: 'D', text: 'Jargon-heavy, professional/industry language, kam explanation ke saath' },
          ],
        },
        {
          id: 'q5_repetition',
          prompt: 'Exam se pehle revision strategy choose karni hai.',
          options: [
            { key: 'A', text: 'Ek baar dekha hua topic dobara nahi chhuna, jab tak koi specific doubt na ho' },
            { key: 'B', text: 'Kam naye topics, jo dekha hai usse 2-3 baar revise karo pakka karne ke liye' },
            { key: 'C', text: 'Naye topics zyada cover karo — repeat mat karo jo ek baar dekh liya' },
            { key: 'D', text: 'Har topic ko kai baar dohrana, chahe naye topics chhoot jaayein' },
          ],
        },
        {
          id: 'q6_depth',
          prompt: 'Concept samajh aa gaya "kya" karna hai. Teacher pooch raha hai — aage badhein ya "kyun" wale part mein jaayein?',
          options: [
            { key: 'A', text: 'Thoda "kyun" dekh lo, phir aage badho' },
            { key: 'B', text: 'Aage badho — kaam ho raha hai, "kyun" baad mein dekh lenge' },
            { key: 'C', text: 'Jab tak root cause samajh na aaye, aage badhna hi nahi chahta/chahti' },
            { key: 'D', text: '"Kyun" mein interest nahi, bas result chahiye jaldi' },
          ],
        },
        {
          id: 'q7_storytelling',
          prompt: 'Ek concept do tarike se explain ho sakta hai.',
          options: [
            { key: 'A', text: 'Ek kahani/case-study ke through — concept dheere-dheere reveal hota hai' },
            { key: 'B', text: 'Chhota real-life example ke saath, seedha point pe' },
            { key: 'C', text: 'Ek analogy/story ke saath, jisme emotional connect bhi ho' },
            { key: 'D', text: 'Seedha definition aur formula — direct, koi extra baatein nahi' },
          ],
        },
        {
          id: 'q8_prior_knowledge',
          prompt: 'Bilkul naya subject start kar rahe ho jiske baare mein kuch nahi pata.',
          options: [
            { key: 'A', text: 'Thodi basic background pehle chahiye hoti hai — poori zero se nahi' },
            { key: 'B', text: 'Generally kuch na kuch related pehle se pata hota hai jisse connect kar leta/leti hoon' },
            { key: 'C', text: 'Zero se start karna comfortable lagta hai — koi jaldi nahi' },
            { key: 'D', text: 'Zyadatar naye subjects mein bhi kuch overlap mil hi jaata hai purane knowledge se' },
          ],
        },
        {
          id: 'q9_pace_check',
          prompt: '2 online courses milte hain same topic ke — dono se same result milega.',
          options: [
            { key: 'A', text: 'Course B — 2 mahine ka, thorough — thorough hona zyada important hai' },
            { key: 'B', text: 'Course A — 2 hafte ka, fast — jaldi khatam karna hai' },
            { key: 'C', text: 'Beech ka koi option chahiye — na bahut fast, na bahut slow' },
            { key: 'D', text: 'Koi bhi chalega, jab tak content achha ho' },
          ],
        },
        {
          id: 'q10_repetition_check',
          prompt: 'Quiz mein galat answer aaya kisi concept pe jo "samajh mein aa gaya" laga tha.',
          options: [
            { key: 'A', text: 'Ruk ke wapas se poora concept dekhna padega' },
            { key: 'B', text: 'Bas ek galti thi, aage badhta/badhti hoon' },
            { key: 'C', text: 'Sirf wahi specific part dobara dekh lunga/lungi, poora nahi' },
            { key: 'D', text: 'Kisi se puchh lunga/lungi, khud dobara nahi dekhunga/dekhungi' },
          ],
        },
        {
          id: 'q11_language_check',
          prompt: 'Article padhte waqt ek naya technical term aata hai jiska matlab context se guess ho sakta hai.',
          options: [
            { key: 'A', text: 'Thoda soch ke guess karta/karti hoon, phir confirm karne ki koshish karta/karti hoon' },
            { key: 'B', text: 'Guess karke aage badh jaata/jaati hoon — flow important hai' },
            { key: 'C', text: 'Ruk ke exact meaning dhoondta/dhoondti hoon pehle' },
            { key: 'D', text: 'Us article ko chhod deta/deti hoon, koi aur source dhoondta/dhoondti hoon' },
          ],
        },
      ],
      honestyQuestion: {
        prompt: 'Is quiz ko bharte waqt kya socha: "kaunsa answer mujhe zyada serious/advanced learner dikhayega"?',
        options: [
          { value: 'A', label: 'Nahi, jo actually feel hua wahi choose kiya' },
          { value: 'B', label: 'Thoda socha, lekin zyada tar honest raha' },
          { value: 'C', label: 'Haan, thoda dhyaan mein tha' },
          { value: 'D', label: 'Answer nahi dena chahta/chahti' },
        ],
      },
    },
    blueprintInterview: {
      headerTitle: 'AI Blueprint Interview',
      progress: { complete: 'Complete!', analyzing: 'Analyzing your answers...', questionOf: 'Sawaal {0} / {1}' },
      backCta: '← Pichla sawaal',
      analyzingText: 'Aapke jawabon ko deeply analyze kar rahe hain...',
      resultSection: {
        mindMapTitle: 'Your Mind Map',
        mindScoreLabel: 'Mind Score',
        reportTitle: 'Aapka Learning Blueprint',
      },
      errorRetryCta: 'Phir try karein',
      genericError: 'Analysis fail ho gaya.',
      doneCta: 'Done',
      dimensionLabels: {
        pace: 'Pace',
        practical: 'Practical',
        structure: 'Structure',
        depth: 'Depth',
        language: 'Language',
        storytelling: 'Storytelling',
        repetition: 'Repetition',
        priorKnowledge: 'Prior Knowledge',
      },
      questions: [
        {
          id: 'q1',
          text: 'Koi bilkul nayi skill sikhni hai — pehle aap naturally kya karte hain?',
          options: [
            { key: 'A', text: 'Best video ya resource dhundta/dhundti hoon — visual explanation se seedha samajh aata hai' },
            { key: 'B', text: 'Seedha ek chota kaam try karta/karti hoon — karte karte cheezein clear hoti hain' },
            { key: 'C', text: 'Poora structure samajhta/samajhti hoon pehle — systematically move karna better lagta hai' },
            { key: 'D', text: 'Kisi experienced insaan se baat karta/karti hoon — real experience se jo seekha woh books mein nahi milta' },
          ],
        },
        {
          id: 'q2',
          text: 'Bahut mehnat ke baad bhi result expected nahi aaya — aap kya karte hain?',
          options: [
            { key: 'A', text: 'Deeply analyze karta/karti hoon — exact point dhundta/dhundti hoon jahan cheez miss hui' },
            { key: 'B', text: 'Thoda space leta/leti hoon — clear mind se wapas aana zyada effective hota hai' },
            { key: 'C', text: 'Immediately different approach try karta/karti hoon — momentum banana zaroori hai' },
            { key: 'D', text: 'Trusted insaan se baat karta/karti hoon — outside perspective helpful hota hai' },
          ],
        },
        {
          id: 'q3',
          text: 'Koi topic padhte waqt ek aisi cheez mili jo seedha kaam nahi aayegi — aap kya karte hain?',
          options: [
            { key: 'A', text: 'Ruk ke samajhta/samajhti hoon — adhoori samajh ke saath aage badhna suit nahi karta' },
            { key: 'B', text: 'Note karta/karti hoon — relevant time pe wapas aaunga/aaungi' },
            { key: 'C', text: 'Us cheez ko deeper explore karna shuru karta/karti hoon — curiosity mujhe le jaati hai' },
            { key: 'D', text: 'Focus goal pe rakhta/rakhti hoon — jo seedha kaam aaye woh pehle' },
          ],
        },
        {
          id: 'q4',
          text: 'Important decision lena ho aur information incomplete ho — aap?',
          options: [
            { key: 'A', text: 'Pehle aur data gather karta/karti hoon — informed decision better hota hai' },
            { key: 'B', text: 'Past patterns dekhta/dekhti hoon — similar situations ne kya suggest kiya' },
            { key: 'C', text: 'Best available information se decide karta/karti hoon — perfect timing kabhi nahi aata' },
            { key: 'D', text: 'Kisi trusted insaan ka perspective leta/leti hoon — blind spots cover hote hain' },
          ],
        },
        {
          id: 'q5',
          text: 'Koi complex concept samajh nahi aa raha — kaunsa approach aapke liye kaam karta hai?',
          options: [
            { key: 'A', text: 'Real life se connect karta/karti hoon — "yeh bilkul aise hai jaise..." se cheezein click karti hain' },
            { key: 'B', text: 'Visual flow bana leta/leti hoon — diagram mein dekha toh clear ho jaata hai' },
            { key: 'C', text: 'Khud experiment karta/karti hoon — hands-on hone ke baad theory settle hoti hai' },
            { key: 'D', text: 'Multiple baar padhta/padhti hoon — repetition se deep clarity aati hai' },
          ],
        },
        {
          id: 'q6',
          text: '2 ghante ka deep topic padh rahe hain — 45 minute baad naturally kya hota hai?',
          options: [
            { key: 'A', text: 'Flow mein hoon — focused rehna mujhe aata hai, time pata nahi chalta' },
            { key: 'B', text: 'Short mental break leta/leti hoon — recharge karke wapas aata/aati hoon, productivity better rehti hai' },
            { key: 'C', text: 'Topic switch karta/karti hoon — variety se energy maintain rehti hai meri' },
            { key: 'D', text: 'Kaafi progress kar chuka/chuki hoon — efficient pace mein kaam karta/karti hoon' },
          ],
        },
        {
          id: 'q7',
          text: 'Koi nayi cheez seekhne ke liye ideal format kaunsa hai aapke liye?',
          options: [
            { key: 'A', text: 'Focused short videos — concise, to the point, time ki respect' },
            { key: 'B', text: 'Detailed comprehensive video — ek jagah poora picture milna better lagta hai' },
            { key: 'C', text: 'Written content — apni pace pe padhna zyada effective hai mere liye' },
            { key: 'D', text: 'Project-based learning — seedha banate hue sikhna natural lagta hai' },
          ],
        },
        {
          id: 'q8',
          text: 'Koi teacher video mein technical jargon use kar raha hai bina explain kiye — aap kya karte hain?',
          options: [
            { key: 'A', text: 'Turant ruk ke word ka matlab search karta/karti hoon — bina samjhe aage badhna sahi nahi lagta' },
            { key: 'B', text: 'Context se hi matlab nikal leta/leti hoon aur aage badhta/badhti rehta/rehti hoon — jargon se problem nahi hoti' },
            { key: 'C', text: 'Simpler resource dhoondh leta/leti hoon jahan easy language mein samjhaya ho' },
            { key: 'D', text: 'Un words ko note kar leta/leti hoon, baad mein ek saath sabko clarify karta/karti hoon' },
          ],
        },
        {
          id: 'q9',
          text: 'Kisi ne ek naya concept aapko real-life story ya analogy ke through samjhaya — aapko kaisa lagta hai?',
          options: [
            { key: 'A', text: 'Bahut helpful — story se concept hamesha ke liye yaad reh jaata hai' },
            { key: 'B', text: 'Thoda helpful hai, lekin main directly technical/clear definition prefer karta/karti hoon' },
            { key: 'C', text: 'Depends — agar story genuinely relevant hai tabhi kaam aati hai, warna time waste lagta hai' },
            { key: 'D', text: 'Story yaad reh jaati hai lekin actual concept nahi — isliye main aisi cheezein avoid karta/karti hoon' },
          ],
        },
        {
          id: 'q10',
          text: 'Ek mushkil concept seekhne ke ek hafte baad, aap usse naturally kitni baar revise karte hain?',
          options: [
            { key: 'A', text: 'Ek baar acche se samajh liya toh dobara zaroorat nahi padti' },
            { key: 'B', text: '2-3 baar zaroor revise karta/karti hoon, tabhi confidence aata hai' },
            { key: 'C', text: 'Sirf jab actually use karna ho tab revise karta/karti hoon, warna nahi' },
            { key: 'D', text: 'Notes bana leta/leti hoon aur beech-beech mein glance maarta/maarti rehta/rehti hoon' },
          ],
        },
        {
          id: 'q11',
          text: 'Naya topic start karte waqt, agar wo kisi purani cheez se related hai jo aap already jaante hain — aap kya karte hain?',
          options: [
            { key: 'A', text: 'Turant connect karta/karti hoon — "yeh toh us jaisa hi hai" — naya seekhna aasaan ho jaata hai' },
            { key: 'B', text: 'Purani knowledge ko side rakh ke bilkul fresh start karta/karti hoon, confusion se bachne ke liye' },
            { key: 'C', text: 'Thoda connect karta/karti hoon lekin zyada dependent nahi hota — case by case' },
            { key: 'D', text: 'Mujhe purana concept pehle revise karna padta hai, warna naya samajh nahi aata' },
          ],
        },
      ],
    },
    blueprintVerdicts: {
      pace: {
        high: 'Aap fast-paced learner hain — lambi cheezein skim karke seedha essence pakadte hain.',
        mid: 'Aapka pace balanced hai — na bahut slow, na bahut fast.',
        low: 'Aapko thorough, slow-paced content chahiye — jaldi mein cheezein miss ho jaati hain.',
      },
      theoryVsPractical: {
        high: 'Aap hands-on seekhte hain — pehle karke dekhna, phir samajhna aapka style hai.',
        mid: 'Theory aur practical dono ka mix aapke liye kaam karta hai.',
        low: 'Aapko pehle solid theory chahiye, uske baad hi practical mein confidence aata hai.',
      },
      structureNeed: {
        high: 'Aapko clear, step-by-step structure chahiye — flexible/random content confuse karta hai.',
        mid: 'Thoda structure helpful hai, lekin poori rigidity zaroori nahi.',
        low: 'Aap flexible learner hain — structure ki zyada zaroorat nahi padti.',
      },
      depth: {
        high: 'Aapko root-cause tak jaana pasand hai — surface-level explanation satisfy nahi karta.',
        mid: 'Aap zaroorat ke hisaab se depth mein jaate hain, hamesha nahi.',
        low: 'Surface-level understanding aapke liye kaafi hai — deep-diving se pace slow hoti hai.',
      },
      languageComplexity: {
        high: 'Technical jargon se aapko problem nahi — comfortable hain complex vocabulary ke saath.',
        mid: 'Kuch jargon chalta hai, lekin bahut technical language confuse kar sakti hai.',
        low: 'Aapko simple, everyday language mein samjhaya jaana chahiye — jargon se dooriyan.',
      },
      storytelling: {
        high: 'Real-life stories aur analogies se concepts aapke mind mein permanently baith jaate hain.',
        mid: 'Stories help karti hain, lekin zaroori nahi har jagah.',
        low: 'Aapko direct, to-the-point explanation pasand hai — stories se distract ho sakte hain.',
      },
      repetitionNeed: {
        high: 'Aapko multiple revisions chahiye deep clarity ke liye — ek baar padhna kaafi nahi.',
        mid: 'Thoda revision helpful hota hai, lekin zyada zaroorat nahi.',
        low: 'Ek baar samajh liya to dobara revise karne ki zaroorat kam hi padti hai.',
      },
      priorKnowledgeComfort: {
        high: 'Naye topics ko purani knowledge se connect karke aap jaldi seekhte hain.',
        mid: 'Kabhi kabhi prior knowledge se connect karte hain, hamesha nahi.',
        low: 'Aapko fresh start pasand hai — purani knowledge se connect karna zaroori nahi lagta.',
      },
    },
    authErrors: {
      sessionExpired: 'Session mil nahi rahi, dobara sign in karo.',
      emailAlreadyInUse: 'Ye email pehle se registered hai — sign in karo.',
      weakPassword: 'Password kam se kam 6 characters ka hona chahiye.',
      invalidEmail: 'Email sahi format me nahi hai.',
      wrongPassword: 'Galat password.',
      userNotFound: 'Ye email registered nahi hai.',
      operationNotAllowed: 'Email/Password sign-in Firebase Console me enable nahi hai.',
      unauthorizedDomain: 'Ye website domain Firebase Console me authorized nahi hai.',
      popupBlocked: 'Browser ne popup block kar diya — popup allow karo aur dobara try karo.',
      popupClosedByUser: 'Google popup band ho gaya sign-in complete hone se pehle.',
      genericAuthError: 'Kuch gadbad ho gayi, dobara try karo.',
    },
    authScreen: {
      signOutBtn: 'Sign out ({0})',
      subtitleCreate: 'Naya account banao',
      subtitleSignin: 'Apne account se sign in karo',
      namePlaceholder: 'Naam',
      emailPlaceholder: 'Email',
      passwordPlaceholder: 'Password',
      createAccountCta: 'Create Account',
      signInCta: 'Sign In',
      orDivider: 'OR',
      googleCta: 'Continue with Google',
      switchToSignin: 'Pehle se account hai? Sign in karo',
      switchToCreate: 'Naya user ho? Account banao',
      validationEmailPassword: 'Sahi email aur kam se kam 6-character password daalo.',
      validationName: 'Apna naam daalo.',
    },
    authPrompt: {
      signInButton: 'Sign in',
      guestTitle: 'Apna free account banao',
      featureTitle: '{0} use karne ke liye sign in karo',
      subtitle: 'Bas kuch second lagte hain. Guest ke roop mein jo bhi kiya, sab safe rahega.',
      notNow: 'Abhi nahi',
      lockedTitle: 'Aage badhne ke liye sign in karo',
      lockedBody: '{0} ke liye free account chahiye. Tumhara Mind Blueprint, video search aur guest ke roop mein kiya hua sab kuch safe rahega.',
      lockedCta: 'Sign in karo ya account banao',
      roadmapPending: 'Sign in karte hi tumhara roadmap ban jayega.',
      guestBadge: 'Guest',
      guestAccountNote: 'Tum Learning OS guest ke roop mein use kar rahe ho. Roadmap, notes, tests, mentor aur baaki sab kholne ke liye sign in karo.',
    },
    loadingScreen: {
      loading: 'Load ho raha hai...',
      slow: 'Is baar thoda zyada time lag raha hai. Apna internet connection check kar lijiye.',
      retry: 'Phir se try karo',
    },
    caChip: {
      doneTitle: 'Aaj ke Current Affairs ho gaye — {0}/{1}',
      pendingTitle: 'Aaj ke Current Affairs ready hain',
      streak: '{0} din ki streak',
      cta: 'Shuru karo',
    },
    errorBoundary: {
      title: 'Kuch galat ho gaya',
      body: 'App mein ek error aa gaya. Reload try karo — agar problem rahe toh local data clear karke reload karo (progress/roadmap wapas nahi milega, isliye pehle sirf reload try karo).',
      reloadCta: 'Reload',
      clearDataCta: 'Local data clear karke reload karo',
      clearWarn: 'Isse is device par saved sab kuch mit jayega: aapki notes ki list, daily-test ka question bank, revision progress aur settings. Sign-in account ka data cloud se wapas aa sakta hai, par sab kuch nahi. Pakka na ho toh pehle ek copy save kar lijiye.',
      saveCopyCta: 'Mere data ki copy (file) save karo',
      clearConfirmCta: 'Haan, mita kar reload karo',
      cancelCta: 'Cancel',
    },
    deepDiveChat: {
      badge: 'Deep Dive · Optional',
      questionOf: 'Sawaal {0} / {1}',
      answerPlaceholder: 'Apna jawab yahan likho...',
      submitCta: 'Submit',
      nextCta: 'Next',
      processingText: 'Profile update ho raha hai...',
      closeCta: 'Close',
      errors: {
        noResponse: 'Response samajh nahi aaya, phir se try karo ya skip karo.',
        noProfile: 'Pehle quiz complete karo.',
        generic: 'Kuch gadbad ho gayi.',
      },
    },
    deepDiveQuestions: [
      'Koi recent topic bataiye jo aapko samajhne mein dikkat hui — kya problem thi exactly?',
      'Jab koi concept achhe se "click" ho jaata hai aapke liye, wo moment kaisa hota hai? Ek example dijiye.',
      'Kal se ek bilkul naya subject start karna ho jisme kuch pata nahi — sabse pehla step kya lenge?',
    ],
    tasteOnboarding: {
      badge: 'Video Taste · Alternative to quiz',
      formTitle: 'Wo videos do jo aap pehle se pura dekh chuke ho',
      formSubtitle:
        'Kam se kam {0} videos, har ek {1}+ min ka — kisi bhi topic pe. Isse aapka learning style quiz se nahi, real videos se samjha jaata hai.',
      urlPlaceholder: 'https://youtube.com/watch?v=...',
      watchedCheckbox: 'Maine yeh video pura dekha hai',
      linkNotRecognized: '(link samajh nahi aaya)',
      addAnotherCta: '+ Ek aur video add karo',
      analyzeCta: 'Analyze {0} Videos',
      validationHint: 'Har video ke liye link valid ho aur "pura dekha hai" checked ho.',
      analyzingText: 'Videos analyze ho rahe hain — thoda time lagega...',
      videoFallbackLabel: 'Video {0}',
      doneTitle: 'Profile update ho gaya',
      doneSubtitle: '{0} video{1} ke analysis se banaya gaya',
      doneCta: 'Done',
      retryCta: 'Phir Try Karo',
      errors: { noneAnalyzed: 'Koi bhi video analyze nahi ho paaya. Links check karke phir try karo.' },
    },
    revisionTasks: {
      day1: 'Deep read karo — samjho WHY, sirf WHAT nahi',
      day3: 'Isse 3-4 alag real examples pe apply karo',
      day7: 'Kisi ko explain karke sikhao — bina notes dekhe',
      day15: 'Advanced applications aur edge cases dhundo',
      day30: 'Related concepts se connect karo, pattern dekho',
      day60: 'Final recall check — bina dekhe pura explain karo',
      fallback: 'Is topic ko revise karo',
    },
    testScreen: {
      title: 'Tests',
      subtitle: 'Official tests do, ya practice ke liye apna khud ka banao.',
      list: {
        dailyTitle: 'Daily Test',
        dailyEmpty: 'Ek baar set up karo — har din naya test',
        dailyPending: 'Aaj ka test intezaar kar raha hai',
        dailyReady: 'Aaj ka test ready hai',
        dailyDone: 'Aaj ke liye ho gaya',
        open: 'Kholo',
        officialTests: 'Official tests',
        myTests: 'Mere tests',
        createNew: 'Naya Test Banao',
        noTestsYet: 'Aapne abhi koi test nahi banaya — upar apne questions add karo.',
        questionsOne: '{0} question',
        questionsMany: '{0} questions',
        minutes: '{0} min',
        noTimer: 'timer nahi',
        live: 'Live',
        runLive: 'Live chalao',
        takeTest: 'Test Do',
        editTest: 'Test edit karo',
        deleteTest: 'Test delete karo',
        pastAttempts: 'Pichhle attempts',
      },
      instructions: {
        duration: 'Duration',
        noLimit: 'Koi limit nahi',
        totalMarks: 'Total marks',
        mcq: 'MCQ questions',
        subjective: 'Subjective questions',
        legendTitle: 'Question palette ke rang',
        notVisited: 'Abhi dekha nahi',
        notAnswered: 'Dekha, answer nahi diya',
        answered: 'Answer diya',
        marked: 'Review ke liye mark kiya (score nahi hoga)',
        answeredMarked: 'Answer diya aur review ke liye mark kiya (score hoga)',
        start: 'Test Shuru Karo',
        back: 'Wapas',
      },
      taking: {
        questionOf: 'Question {0} / {1}',
        submit: 'Test Submit Karo',
        multipleChoice: 'Multiple Choice',
        shortAnswer: 'Short Answer',
        marksPlain: '+{0} marks',
        marksNegative: '+{0} / -{1} marks',
        answerPlaceholder: 'Apna answer yahan likho...',
        clear: 'Response Hatao',
        markNext: 'Review ke liye Mark Karo & Next',
        saveNext: 'Save & Next',
        previous: 'Pichhla',
        palette: 'Question Palette',
        answeredCount: '{0}/{1} answer diye',
        statQuestions: 'Questions',
        statAnswered: 'Answered',
        statMarked: 'Marked',
        statSkipped: 'Skipped',
        paletteAria: 'Question {0}: {1}',
        statusAria: {
          notVisited: 'Abhi dekha nahi',
          notAnswered: 'Dekha, answer nahi diya',
          answered: 'Answer diya',
          marked: 'Review ke liye mark kiya, answer nahi diya',
          answeredMarked: 'Answer diya aur review ke liye mark kiya',
        },
      },
      results: {
        summary: '{0}% · {1} sahi',
        pendingOne: '{0} subjective answer grading ka intezaar kar raha hai',
        pendingMany: '{0} subjective answers grading ka intezaar kar rahe hain',
        downloadPdf: 'PDF Download Karo',
        backToTests: 'Tests par Wapas',
        questionPrefix: 'Q{0}.',
        correctTag: '(sahi)',
        yourAnswerTag: '(aapka answer)',
        yourAnswer: 'Aapka answer: ',
        leftBlank: 'khaali chhoda',
        modelAnswer: 'Model answer: ',
        gotRight: 'Mera answer sahi tha',
        gotWrong: 'Mera answer galat tha',
        why: 'Kyun: ',
      },
      confirm: {
        unanswered: '{0} question(s) bina answer ke hain. Phir bhi submit karo?',
        submitNow: 'Abhi test submit karo?',
        submit: 'Submit',
        keepWorking: 'Jaari rakho',
        deleteMessage: 'Yeh test delete karo? Ise wapas nahi laya ja sakta.',
        delete: 'Delete',
        cancel: 'Cancel',
      },
    },
    roadmap: {
      header: { title: 'Your Roadmap', subtitle: 'Foundation-first order — follow it for best results' },
      goalTabs: {
        newGoal: 'Naya Goal',
        addGoal: '+ Add Goal',
        maxGoalsNote: 'Max {0} goals ek saath — koi ek end karo naya start karne ke liye.',
        endGoal: 'End this goal',
      },
      endGoalModal: {
        title: 'Ye goal end karein?',
        body: '"{0}" end ho jayega — progress safe rahega, aur slot free ho jayega naye goal ke liye.',
        cancel: 'Cancel',
        confirm: 'End Goal',
      },
      stats: { progress: 'Progress', done: 'Done', inProgress: 'In Progress', estTime: 'Est. Time' },
      noActiveGoal: 'Koi active goal nahi hai. Upar "+ Add Goal" dabao naya goal shuru karne ke liye.',
      generateForm: {
        label: 'Kya seekhna hai?',
        placeholder: 'Aap kya seekhna chahte ho?',
        generateCta: 'Generate Roadmap',
        generatingCta: 'Roadmap ban raha hai...',
        examLabel: 'Kisi specific exam/board ke liye?',
        examOptional: '(optional)',
        examPlaceholder: 'jaise CBSE Class 10, JEE, NEET — khaali chhodo agar general learning hai',
        examHint: 'Bataoge to roadmap us exam ke syllabus-order aur marks-weightage ke hisaab se banega.',
        weeklyTimeLabel: 'Weekly time available',
        weeklyTimeHint: 'Isse roadmap ke topics aur unki depth aapke available time ke hisaab se accurate banti hai.',
        timeLimitLabel: 'Time limit',
        deadlineLabel: 'Deadline',
        generateFailed: 'Roadmap generate nahi ho paaya — dobara try karo.',
        customizeSummary: 'Time aur exam customize karo',
        customizeOptional: '(optional)',
        hoursPerWeek: '{0} hrs/week',
        hoursMin: '{0} hr',
        hoursMax: '{0} hrs',
        unitDay: 'Din',
        unitWeek: 'Hafta',
        unitMonth: 'Mahina',
      },
      dismissLabel: 'Message band karo',
      examWeightageTitle: 'Exam mein weightage',
      statusLabels: { mastered: 'Mastered', completed: 'Done', learning: 'In Progress', locked: 'Locked' },
      examWeightage: { high: 'High weightage', medium: 'Medium weightage', low: 'Low weightage' },
      step: 'STEP {0}',
      journey: {
        nextUp: 'AGLA STEP',
        openStep: 'Is step ko kholo',
        journeyTitle: 'Aapki learning journey',
        completedTitle: 'Step complete ho gaya',
        nextUnlocked: 'Ab agla: {0}',
        allComplete: 'Aapne ye learning journey complete kar li.',
        showAll: 'Saare {0} steps dekhein',
        showLess: 'Sirf current step dikhao',
      },
      topicModal: {
        overviewTab: 'Overview',
        whyTab: 'Why',
        whatYoullLearn: "What you'll learn",
        bridgeHint: 'This shows how the last topic connects to this one.',
        deepDiveCta: '2 quick sawaal poochu? Better matched videos milenge (optional)',
        watchVideosCta: 'Watch videos',
        searchingCta: 'Dhundh raha hoon...',
        savedVideoCta: 'Saved video',
        markCompleteCta: 'Maine ye already seekh liya — mark as complete',
        challengeTitle: 'Pehle ek chhota applied challenge try karo, phir topic complete maaro.',
        challengeCta: 'Try kar liya — complete maaro',
        whyItems: {
          learn: 'Why learn this?',
          connect: 'How does it connect?',
          system: 'What system does it belong to?',
          risk: "What if you don't learn it?",
        },
      },
    },
    revision: {
      header: { title: 'Revision', subtitle: 'Comes back to you on a schedule — 1, 3, 7, 15, 30, 60 days' },
      stats: { dueToday: 'Due Today', overdue: 'Overdue', mastered: 'Mastered', retention: 'Retention' },
      recall: { accuracy: 'Recall accuracy', trendTitle: '7 din ka recall trend', trendHint: 'Tumhari ratings ke basis par', noRatings: 'Abhi koi rating nahi', trendTooltip: '{0}% recall accuracy · {1} rating(s)', prompt: 'Tumhe ye topic kitna yaad raha?', forgot: 'Yaad nahi raha', partial: 'Thoda yaad raha', remembered: 'Achhe se yaad raha' },
      filters: { all: 'All', needsReview: 'Review baaki', dueToday: 'Due Today', overdue: 'Overdue', upcoming: 'Upcoming', mastered: 'Mastered' },
      difficultyLabels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
      card: {
        day: 'Day',
        reviewingNow: 'Reviewing now',
        retentionLabel: 'Retention: {0}%',
        doneLabel: 'Done',
        doneCta: 'Done',
        reviewNowCta: 'Review Now',
        reviewingCta: 'Reviewing…',
      },
      emptyState: {
        noRevisionTitle: 'Abhi koi revision nahi',
        noRevisionBody: 'Roadmap mein koi topic start karo ya video dekho — revision schedule yahin apne aap ban jayega.',
        allCaughtUpTitle: 'All caught up!',
        allCaughtUpBody: 'No items in this category right now.',
        earnedBreakTitle: 'Revision ho gaya. Aapne break kamaya.',
        earnedBreakBody: 'Apni chuni hui interests ke 2 minute ke Shorts dekho, phir wapas padhai.',
        earnedBreakCta: '2 minute ka break shuru karo',
      },
    },
    notebook: {
      loading: "Opening your learning workspace…",
      tabNotebook: "My notebook",
      tabAi: "AI notes",
      ai: {
        openButton: "AI",
        closePanel: "Close",
        panelTitle: "AI tools",
        scopeLabel: "Use",
        scopeSelection: "Selected text",
        scopePage: "This page",
        scopeNote: "Whole note",
        scopeArea: "Circled area",
        circleStart: "Circle an area",
        circleHint: "Circle what the AI should use. Press Esc to cancel.",
        circleReading: "Reading the circled area...",
        circleEmpty: "Nothing readable was found inside the circle. Try again.",
        circleConsent: "To read the circled area, pictures of any handwriting or photos inside it are sent to an AI service. Your note is not changed. Continue?",
        circleFailed: "Part of the circled area could not be read.",
        answerScopeHint: "Answers come only from your notes.",
        currentNote: "This note",
        untitledNote: "Untitled note",
        toolsLabel: "Tool",
        op_summarize: "Summarize",
        op_explain: "Explain",
        op_rewrite: "Rewrite",
        op_grammar: "Fix grammar",
        op_bullets: "Bullet points",
        op_extract: "Extract",
        op_examples: "Examples",
        op_flashcards: "Flashcards",
        op_quiz: "Quiz",
        op_questions: "Questions",
        op_contradictions: "Contradictions",
        op_gaps: "Gaps",
        op_conceptMap: "Concept map",
        op_answer: "Ask notes",
        op_translate: "Translate",
        optionsLabel: "Options",
        levelLabel: "Level",
        level_beginner: "Beginner",
        level_intermediate: "Intermediate",
        level_advanced: "Advanced",
        outLangLabel: "Reply language",
        lang_same: "Same as notes",
        lang_en: "English",
        lang_hi: "Hindi",
        lang_hinglish: "Hinglish",
        targetLangLabel: "Translate into",
        difficultyLabel: "Difficulty",
        difficulty_mixed: "Mixed",
        difficulty_easy: "Easy",
        difficulty_medium: "Medium",
        difficulty_hard: "Hard",
        countLabel: "How many",
        countLess: "Fewer",
        countMore: "More",
        questionLabel: "Your question",
        questionPlaceholder: "Ask something your notes should answer…",
        run: "Run",
        noTextHint: "Select or write some text first.",
        tooLongHint: "This is over 12,000 characters. Choose a smaller part.",
        privacyTitle: "Send this text to AI?",
        privacyBody: "The text you choose is sent to an AI service to do this. Nothing else from your notebook is sent. You can say no.",
        privacyConfirm: "Send",
        privacyDecline: "Cancel",
        loading: "Working…",
        cancel: "Cancel",
        retry: "Try again",
        "err_too-large": "That is too much text. Choose a smaller part.",
        "err_rate-limited": "Too many requests. Wait a minute and try again.",
        "err_account-required": "Sign in to use AI tools.",
        err_unavailable: "AI is not available right now. Try again later.",
        "err_bad-reply": "The AI reply could not be used. Try again or choose a smaller part.",
        err_network: "No connection. Check your internet and try again.",
        err_aborted: "Cancelled.",
        "err_bad-request": "That request could not be sent. Check the text and options.",
        aiBadge: "AI generated",
        aiNotice: "AI can make mistakes. Check important facts against your own notes.",
        regenerate: "Regenerate",
        copy: "Copy",
        copied: "Copied",
        insert: "Insert",
        inserted: "Added",
        replace: "Replace",
        replacePreviewTitle: "Replace the selected text?",
        replaceOld: "Before",
        replaceNew: "After",
        replaceApply: "Replace",
        replaceCancel: "Keep original",
        replaced: "Replaced",
        undo: "Undo",
        undone: "Change undone",
        definitions: "Definitions",
        formulas: "Formulas",
        dates: "Dates",
        facts: "Key facts",
        nothingFound: "Nothing found.",
        cardFront: "Front",
        cardBack: "Back",
        createFlashcards: "Save flashcards",
        createQuiz: "Save quiz",
        created: "Saved",
        showAnswer: "Show answer",
        hideAnswer: "Hide answer",
        correct: "Correct answer",
        explanation: "Why",
        modelAnswer: "Model answer",
        showModelAnswer: "Show model answer",
        hideModelAnswer: "Hide model answer",
        quote: "In your notes",
        problem: "Problem",
        suggestion: "Suggestion",
        noIssues: "No issues found.",
        answerHeading: "Answer",
        sourcesHeading: "From your notes",
        notEnoughInfo: "Your notes do not have enough information to answer this.",
        mapHint: "Ideas and how they connect.",
        mapRepeat: "(shown above)",
      },
      attach: {
        addPhoto: "Add photo",
        takePhoto: "Take photo",
        screenCrop: "Capture from screen",
        dropHere: "Drop photos here",
        cropTitle: "Capture from screen",
        cropHint: "Drag a box over the part you want to keep.",
        cropUse: "Add to page",
        cropWhole: "Whole screen",
        cropCancel: "Cancel",
        cropError: "Could not capture the screen.",
        record: "Record audio",
        addPdf: "Add PDF",
        rotate: "Rotate",
        scanBw: "Black & white",
        scanGray: "Gray",
        scanBoost: "Brighten",
        remove: "Remove",
        removeConfirm: "Remove this attachment?",
        notHere: "This file is not on this device. Attachments are stored on the device where they were added.",
        errTooLarge: "That file is too large.",
        errNotImage: "That is not an image.",
        errDecode: "This image could not be read.",
        errUnsupported: "This image format is not supported on this browser.",
        errStorage: "Could not save on this device. Free some space and try again.",
        imageAlt: "Attached photo",
        audioName: "Recording",
        pdfOpening: "Opening PDF…",
        pdfErrPassword: "This PDF is password protected. Remove the password first.",
        pdfErrInvalid: "This file is not a valid PDF.",
        pdfErrTooLarge: "This PDF is larger than 60 MB.",
        pdfErrUnknown: "Could not open this PDF.",
        pdfAdded: "PDF added: {0} pages",
        pdfTooMany: "This PDF has {0} pages. Only the first {1} were added.",
        pdfExport: "Export PDF",
        pdfExporting: "Preparing PDF…",
        pdfExportDone: "PDF saved",
        pdfExportFail: "Could not export this PDF.",
        pdfMissing: "The PDF file is not on this device, so this page cannot be shown here.",
        pdfPage: "{0} · page {1}",
        record_: "Record",
        pause: "Pause",
        resume: "Resume",
        stop: "Stop",
        bookmark: "Bookmark",
        discard: "Discard",
        cancel: "Cancel",
        recording: "Recording",
        paused: "Paused",
        requesting: "Waiting for microphone…",
        denied: "Microphone access was denied. Allow it in your browser settings and try again.",
        unsupported: "Audio recording is not supported in this browser.",
        interrupted: "The recording was interrupted. You can save what was captured so far.",
        error: "Something went wrong while recording.",
        saveInterrupted: "Save recording",
        pdfRenderFail: "Could not render page {0}.",
        pdfRetry: "Retry",
        recInterruptedEmpty: "The recording was interrupted before any audio was captured.",
        recNothing: "Nothing was recorded.",
        recNoMic: "No microphone was found.",
        recMicAccess: "Could not access the microphone.",
        recMicUnsupported: "Recording is not supported with this microphone.",
        recFailed: "The recording failed.",
        recStart: "Could not start recording.",
        recTooLong: "The recording reached the 3-hour limit, so it was stopped and saved.",
        bookmarksCount: "Bookmarks",
        play: "Play",
        seek: "Seek",
        speed: "Speed",
        addBookmark: "Add bookmark here",
        removeBookmark: "Remove bookmark",
        bookmarks: "Bookmarks",
        loadError: "This audio could not be played.",
      },
      video: {
        linkVideo: "Link video",
        unlinkVideo: "Unlink video",
        linkPlaceholder: "Paste a YouTube link",
        linkConfirm: "Link",
        linkInvalid: "That is not a YouTube link.",
        linkCancel: "Cancel",
        unlinkConfirm: "Unlink this video? Your marked moments will be removed. Time chips in your text stay.",
        addTimestamp: "Timestamp",
        speed: "Speed",
        collapse: "Hide video",
        expand: "Show video",
        retry: "Try again",
        resizeHandle: "Resize video and notes",
        float: "Float",
        dock: "Dock",
        opacity: "Opacity",
        moveWindow: "Drag to move the video",
        errNotEmbeddable: "This video cannot be played inside the app. Open it on YouTube instead.",
        errNotFound: "This video was not found. It may be private or removed.",
        errNetwork: "Could not load the video. Check your internet and try again.",
        errUnknown: "The video could not be played.",
        markHint: "Mark this moment",
        momentsTitle: "Marked moments",
        momentsEmpty: "No marked moments yet. Mark a moment while the video plays.",
        momentsAll: "All",
        kindConfusing: "Confusing",
        kindImportant: "Important",
        kindRevisit: "Revisit",
        editNote: "Edit",
        saveNote: "Save",
        cancel: "Cancel",
        remove: "Remove",
        notePlaceholder: "Add a short note…",
      },
      rsheet: {
        menu: "Revision sheet",
        title: "Revision sheet",
        back: "Back",
        loadError: "This note could not be opened.",
        empty: "No highlights yet",
        emptyHint: "Highlight important lines in your note with the four colours. They will all come here.",
        all: "All",
        kindImportant: "Important",
        kindDoubt: "Doubts",
        kindExample: "Examples",
        kindUnderstood: "Understood",
        kindOther: "Other",
        copyAll: "Copy all",
        copied: "Copied",
        page: "Page",
        summary: "{0} highlights",
        recallOn: "Recall mode: highlights hidden",
        recallOff: "Recall mode off",
        tapReveal: "Tap a highlight to see it",
        recall: "Recall",
        tabHighlights: "Highlights",
        tabMistakes: "Mistakes",
        addMistake: "Add mistake",
        mistakeLabel: "What went wrong",
        fixLabel: "Correct answer / why",
        save: "Save",
        cancel: "Cancel",
        emptyMistakes: "No mistakes saved",
        emptyMistakesHint: "Save questions you got wrong here, with the right answer, and revise them again.",
        addFromDoubt: "Add to mistakes",
        added: "Added",
        tapFix: "Tap to see the correct answer",
        remove: "Remove",
        removeConfirm: "Remove this mistake?",
        needText: "Write what went wrong first.",
        dueTitle: "Notes to revise",
        dueHint: "Needs revision, or exam is close",
        open: "Open revision sheet",
      },
      safety: {
        conflictTitle: "Sync conflict",
        conflictIntro: "This note was changed on this device and on another device. Choose what to keep. Nothing is deleted until you decide.",
        thisDevice: "This device (mine)",
        otherDevice: "Other device (theirs)",
        untitled: "Untitled",
        updated: "Updated {0}",
        pages: "{0} pages",
        changedPages: "Changed pages",
        noChanges: "No page changes",
        pageN: "Page {0}",
        kindAdded: "added",
        kindRemoved: "removed",
        kindChanged: "edited",
        moreN: "+{0} more",
        conflictsHeading: "Edited on both devices: {0}",
        videoConflict: "The linked video or its moments were changed on both devices.",
        noBase: "No earlier shared version was found, so every page that differs counts as a conflict.",
        keepMine: "Keep mine",
        keepMineHint: "Use this device's version. The other version is saved to history first.",
        keepTheirs: "Keep theirs",
        keepTheirsHint: "Use the other device's version. Mine is saved to history first.",
        merge: "Merge",
        mergeHint: "Combine both. Pages changed on only one device are taken from that device.",
        mergeDisabled: "Merge is not available while something was edited on both devices.",
        keepBoth: "Keep both",
        keepBothHint: "Keep mine here and add the other version as a separate note.",
        decideLater: "Decide later",
        working: "Saving a safety copy…",
        backupWarn: "Could not save a safety copy to version history ({0}).",
        continueAnyway: "Continue without a copy",
        back: "Back",
        banner: "{0} note(s) were changed on two devices. Choose what to keep.",
        resolve: "Resolve",
        loadError: "Could not load the other device's version. Check your connection and try again.",
        resolved: "Conflict resolved",
        resolveFailed: "Could not save your choice. The note is still on hold. Try again.",
        backupTitle: "Backup all notes",
        importTitle: "Import a backup",
        backupDone: "Backup saved: {0} notes",
        backupSkipped: "{0} could not be read and were skipped.",
        backupEmpty: "There are no notes to back up yet.",
        backupFiles: "Photos, recordings and PDF files stay on the device that added them and are not in the backup.",
        importBad: "This is not a backup file from this app.",
        importNew: "This backup is from a newer version of the app. Update the app first.",
        importDone: "Import finished: {0} added, {1} updated, {2} skipped (already newer here).",
        importWarn: "{0} damaged item(s) in the file were left out.",
        importFailed: "Import stopped: {0}",
        importFiles: "Photos, recordings and PDF files are not in a backup file, so those pages show a missing file here.",
        backupWithFiles: "Saved with {0} photo / recording / PDF file(s) inside, so a restore brings them back too.",
        importFilesRestored: "{0} photo / recording / PDF file(s) were restored.",
      },
      polish: {
        more: "More",
        colorMore: "More colours",
        menuTitle: "Note menu",
        menuExport: "Export & share",
        menuVersions: "Version history",
        menuShortcuts: "Keyboard shortcuts",
        close: "Close",
        exportTitle: "Export & share",
        expMd: "Markdown (.md)",
        expMdHint: "Text with headings and lists",
        expTxt: "Plain text (.txt)",
        expTxtHint: "Only the words",
        expHtml: "Printable page",
        expHtmlHint: "Opens a page. Print it or save it as PDF.",
        expJson: "Backup file (.json)",
        expJsonHint: "Everything, including handwriting",
        share: "Share",
        shareHint: "Send the text to another app",
        copyText: "Copy text",
        copied: "Copied",
        exportDone: "File saved",
        exportFail: "Could not export this note.",
        exportInkNote: "Text files have typed text only. Handwriting is kept in the backup file.",
        expDocx: "Word (.docx)",
        expDocxHint: "Opens in Word and Google Docs",
        exportIncludeInk: "Include handwriting",
        exportIncludeInkHint: "Added as a picture below each page's text. Used for Word and the printable page.",
        exportWorking: "Preparing the file…",
        docxPdfPage: "PDF page {0} ({1})",
        docxPhoto: "Photo: {0}",
        docxRecording: "Recording: {0}",
        popupBlocked: "Allow pop-ups to print this note.",
        emptyNote: "This note has no text yet.",
        versionsTitle: "Version history",
        versionsEmpty: "No versions yet. They are saved automatically while you write.",
        versionsHint: "Kept on this device. The last 20 versions.",
        saveNow: "Save",
        versionSaved: "Version saved",
        restore: "Restore",
        restoreConfirm: "Go back to this version? Your current note is saved as a version first.",
        restored: "Version restored",
        versionMeta: "{0} pages · {1} characters",
        versionAuto: "Automatic",
        versionManual: "Saved by you",
        versionBefore: "Before a restore",
        versionError: "Versions could not be read on this device.",
        shortcutsTitle: "Keyboard shortcuts",
        scType: "Type",
        scPen: "Pen",
        scHl: "Highlighter",
        scEraser: "Eraser",
        scSelect: "Select",
        scLaser: "Laser pointer",
        scUndo: "Undo",
        scRedo: "Redo",
        scSave: "Save",
        scHelp: "Show this list",
        scCopy: "Copy, cut, paste (Select)",
        scDelete: "Delete selection",
        saved: "Saved",
        save: "Save",
        unsavedMsg: "You have unsaved changes in this note. Save them before leaving?",
        saveLeave: "Save",
        discardLeave: "Discard changes",
        keepEditing: "Keep editing",
        saveFailed: "Could not save. Please try again.",
      },
      searchPlaceholder: "Search title, tags or text...",
      newNote: "New note",
      newFolder: "New folder",
      untitled: "Untitled note",
      folders: "Folders",
      viewAll: "All notes",
      viewFavorites: "Favorites",
      viewArchive: "Archive",
      viewTrash: "Trash",
      sortRecent: "Recently edited",
      sortCreated: "Newest created",
      sortTitle: "Title A-Z",
      allTags: "All tags",
      emptyTitle: "Your notebook is empty",
      emptySubtitle: "Tap New note to write your first note. It saves by itself.",
      emptySearch: "No notes match your search.",
      emptyTrash: "Trash is empty.",
      emptyArchive: "No archived notes.",
      emptyFavorites: "No favorite notes yet.",
      emptyFolder: "This folder has no notes yet.",
      pages: "pages",
      edited: "Edited",
      rename: "Rename",
      duplicate: "Duplicate",
      move: "Move to folder",
      pin: "Pin",
      unpin: "Unpin",
      favorite: "Add to favorites",
      unfavorite: "Remove from favorites",
      archive: "Archive",
      unarchive: "Unarchive",
      editTags: "Edit tags",
      moveToTrash: "Move to trash",
      restore: "Restore",
      deleteForever: "Delete forever",
      emptyTrashBtn: "Empty trash",
      select: "Select",
      selected: "{0} selected",
      cancel: "Cancel",
      moveHere: "Move here",
      rootFolder: "No folder (top level)",
      moveTitle: "Move to...",
      newSubfolder: "New subfolder",
      renameFolder: "Rename folder",
      deleteFolder: "Delete folder",
      folderNamePrompt: "Folder name",
      renameFolderPrompt: "New folder name",
      renamePrompt: "Note title",
      tagsPrompt: "Tags, separated by commas",
      confirmDeleteForever: "Delete permanently? This cannot be undone.",
      confirmEmptyTrash: "Permanently delete everything in the trash? This cannot be undone.",
      confirmDeleteFolderWithNotes: "This folder has {0} note(s). They will not be deleted - they move up one level. Delete the folder?",
      confirmDeleteFolder: "Delete this folder?",
      trashInfo: "Notes in the trash are removed after 30 days.",
      undo: "Undo",
      toastTrashed: "Moved to trash",
      toastMoved: "Moved",
      toastArchived: "Archived",
      toastUnarchived: "Unarchived",
      toastRestored: "Restored",
      toastDuplicated: "Duplicated",
      toastFolderDeleted: "Folder deleted",
      saving: "Saving...",
      saved: "Saved",
      savedLocal: "Saved on this device - not synced yet",
      offline: "Offline - saved on this device",
      saveError: "Could not save - storage is full or blocked",
      syncNow: "Sync now",
      study: {
        statusNotStarted: "Not started",
        statusLearning: "Learning",
        statusNeedsRevision: "Needs revision",
        statusMastered: "Mastered",
        statusLabel: "Study status",
        confidenceLabel: "How confident are you?",
        confidenceNone: "Not rated",
        examDateLabel: "Exam date",
        clearDate: "Clear date",
        details: "Study details",
        save: "Save",
        filterAll: "All statuses",
        filterExamSoon: "Exam within 2 weeks",
        sortExam: "Exam date (soonest)",
        examToday: "Exam today",
        examTomorrow: "Exam tomorrow",
        examInDays: "Exam in {0} days",
        examPast: "Exam was {0} day(s) ago",
        confidenceShort: "Confidence {0}/5",
      },
      pageOps: {
        deleteConfirm: "Delete page {0}? Its text and handwriting will be removed. You can undo this right after.",
        deleteBtn: "Delete page",
        needOnePage: "A note needs at least one page.",
        toastDeleted: "Page deleted",
        moveUp: "Move page up",
        moveDown: "Move page down",
        bookmark: "Bookmark this page",
        removeBookmark: "Remove bookmark",
        pageOf: "Page {0} of {1}",
        duplicatePage: "Duplicate page",
        addPageAfter: "Add page after this",
        panelTitle: "Pages",
        panelAdd: "Add page",
        template: "Template",
        paper: "Paper",
        collapsePanel: "Hide pages panel",
        expandPanel: "Show pages panel",
        tplBlank: "Blank",
        tplRuled: "Ruled",
        tplDotted: "Dotted",
        tplGrid: "Grid",
        tplCornell: "Cornell",
        tplRuledNarrow: "Lined (narrow)",
        tplRuledWide: "Lined (wide)",
        tplNotebook: "Notebook",
        tplGraph: "Graph",
        tplIsometric: "Isometric",
        tplMusic: "Music staff",
        tplTodo: "To-do",
        newPageTitle: "New page",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        zoomFit: "Fit",
        pagesButton: "Pages",
        closePanel: "Close",
      },
      ink: {
        modeType: "Type",
        modePen: "Pen",
        modeHighlighter: "Highlighter",
        ocrSolve: "Solve maths ({0})",
        savedColors: "Saved colours",
        saveColor: "Save this colour",
        editColors: "Edit colors",
        basicColors: "Basic colors",
        customColors: "Custom colors",
        addCustom: "Add to custom colors",
        colorOk: "OK",
        colorCancel: "Cancel",
        chRed: "Red",
        chGreen: "Green",
        chBlue: "Blue",
        chHue: "Hue",
        chSat: "Saturation",
        chVal: "Brightness",
        eyedropper: "Eyedropper",
        laserPointer: "Pointer",
        laserInk: "Fading ink",
        laserDelay: "Fades after",
        laserInkHint: "Write on the page; your marks stay for a moment, then disappear by themselves. Nothing is saved.",
        modeLaser: "Laser",
        dockMove: "Move toolbar",
        laserHint: "Draw to point. Your marks stay for a few seconds, then fade away. Nothing is saved.",
        modeEraser: "Eraser",
        penBallpoint: "Ballpoint",
        penFountain: "Fountain pen",
        penFelt: "Felt tip",
        penPencil: "Pencil",
        penBrush: "Brush",
        penCalligraphy: "Calligraphy pen",
        penCalligraphyBrush: "Calligraphy brush",
        penAirbrush: "Airbrush",
        penOil: "Oil brush",
        penCrayon: "Crayon",
        penNatural: "Natural pencil",
        penWatercolor: "Watercolor brush",
        penFineliner: "Fine liner",
        penMarker: "Marker",
        penDotted: "Dotted line",
        penType: "Pen type",
        color: "Colour",
        colorAuto: "Black / white (follows theme)",
        customColor: "Custom colour",
        recentColors: "Recent colours",
        thickness: "Thickness",
        smoothing: "Smoothing",
        favorites: "Favourite pens",
        saveFavorite: "Save this pen as a favourite",
        removeFavorite: "Remove favourite",
        fingerDraw: "Draw with finger",
        fingerDrawOn: "Finger draws",
        fingerDrawOff: "Finger scrolls",
        palmRejectOn: "Palm rejection on",
        palmRejectOff: "Palm rejection off",
        more: "More",
        resetPen: "Reset pen settings",
        eraserStroke: "Whole stroke",
        eraserArea: "Part of stroke",
        targetAll: "Everything",
        targetInk: "Pen only",
        targetHl: "Highlights only",
        eraserSize: "Eraser size",
        eraseAll: "Erase whole page",
        eraseAllConfirm: "Erase all handwriting on this page? You can undo this.",
        quickStyles: "Quick styles",
        snapShapes: "Snap shapes",
        undo: "Undo drawing",
        redo: "Redo drawing",
        modeSelect: "Select",
        selLasso: "Lasso",
        selRect: "Rectangle",
        selAll: "Select all",
        selHint: "Draw around your handwriting to select it, or tap one stroke.",
        selCount: "{0} selected",
        selDelete: "Delete",
        selCopy: "Copy",
        selCut: "Cut",
        selPaste: "Paste",
        selDuplicate: "Duplicate",
        selColor: "Change colour",
        selWidth: "Change thickness",
        selFront: "Bring to front",
        selBack: "Send to back",
        selNeaten: "Make shapes neat",
        selNeatNone: "No lines or shapes found to neaten.",
        selToText: "Handwriting to text",
        shapeSnap: "Hold still to snap shapes",
        ocrConsent: "To read your handwriting, a picture of the selected strokes is sent to an AI service. Your handwriting is not changed. Continue?",
        ocrTitle: "Handwriting as text",
        ocrLoading: "Reading your handwriting...",
        ocrError: "Could not read the handwriting. Try again or select less.",
        ocrEmpty: "No writing was found in the selection.",
        ocrLowConf: "Some words may be wrong (shown as [?] when unreadable). Check the text before inserting.",
        ocrEdit: "You can edit the text before inserting.",
        ocrInsert: "Insert as text",
        ocrInsertDelete: "Insert and remove handwriting",
        ocrCancel: "Cancel",
      },
      editor: {
        back: "Back to notes",
        titlePlaceholder: "Title",
        bodyPlaceholder: "Start writing...",
        addPage: "Add page",
        pdfOnlyHint: "This note has only PDF pages. Add a page to type or attach photos.",
        pageLabel: "Page",
        loadError: "Could not open this note.",
        undo: "Undo",
        redo: "Redo",
        normalText: "Normal text",
        heading1: "Heading 1",
        heading2: "Heading 2",
        heading3: "Heading 3",
        bold: "Bold",
        italic: "Italic",
        underline: "Underline",
        strike: "Strikethrough",
        textColor: "Text colour",
        resetColor: "Default colour",
        highlight: "Highlight",
        removeHighlight: "Remove highlight",
        superscript: "Superscript",
        subscript: "Subscript",
        bulletList: "Bulleted list",
        numberedList: "Numbered list",
        checklist: "Checklist",
        quote: "Quote",
        codeBlock: "Code block",
        inlineCode: "Inline code",
        link: "Link",
        linkPrompt: "Link address (https://...)",
        fontDefault: "Default",
        removeLink: "Remove link",
        table: "Insert table",
        addRow: "Add row",
        addColumn: "Add column",
        deleteRow: "Delete row",
        deleteColumn: "Delete column",
        deleteTable: "Delete table",
        divider: "Divider",
        alignLeft: "Align left",
        alignCenter: "Align centre",
        alignRight: "Align right",
        clearFormat: "Clear formatting",
        fontSize: "Text size",
        sizeSmall: "Small",
        sizeNormal: "Normal",
        sizeLarge: "Large",
        sizeHuge: "Huge",
        fontFamily: "Font",
        increaseSize: "Increase font size",
        decreaseSize: "Decrease font size",
        alignJustify: "Justify",
        find: "Find and replace",
        findPlaceholder: "Find...",
        replacePlaceholder: "Replace with...",
        replace: "Replace",
        replaceAll: "Replace all",
        noMatches: "No matches",
        matchCount: "{0} of {1}",
        next: "Next",
        prev: "Previous",
        close: "Close",
        words: "{0} words",
        chars: "{0} characters",
        readTime: "{0} min read",
        focusMode: "Focus mode",
        exitFocus: "Exit focus mode",
        presentMode: "Presentation mode",
        exitPresent: "Exit presentation",
        readAloud: "Read aloud",
        stopReading: "Stop reading",
        shortcuts: "Keyboard shortcuts",
        shortcutsTitle: "Shortcuts",
        pageHint: "Page",
      },
    },
    notes: {
      header: { title: 'Deep Learning Notes', subtitle: "Auto-generated from the video — edit anything, they're yours" },
      topicPlaceholder: 'Topic for deep learning...',
      deepDiveCta: 'Deep Dive',
      linkPlaceholder: 'Link',
      fromVideoCta: 'From Video',
      invalidUrlError: 'Invalid YouTube URL',
      genericGenerateError: 'Error generating notes',
      genericVideoGenerateError: 'Error generating notes from video',
      sections: {
        summary: 'Summary',
        myNotes: 'My Notes',
        coreConcept: 'Core Concept',
        workedExamples: 'Worked Examples',
        misconceptions: 'Misconceptions',
        realWorldApp: 'Real World Application',
        advanced: 'Advanced',
        practice: 'Practice',
        insights: 'Key Insights',
      },
      sectionUnavailable: 'Yeh section is note ke liye available nahi hai — "Deep Dive" ya "From Video" dobara chala ke fresh notes banao.',
      sourceVideoLink: 'Source video dekho',
      transcriptSourceNote: 'Video transcript se banaye gaye notes',
      metadataSourceNote: 'Transcript available nahi thi — sirf title/description se banaye gaye',
      emptyState: {
        title: 'Enter a topic for comprehensive, deep learning notes',
        subtitle: 'Goes beyond basics - covers WHY, HOW, and WHERE',
      },
    },
    videos: {
      header: { title: 'Videos', subtitle: 'Search • Watch • Personalized recommendations' },
      searchPlaceholder: 'Search videos...',
      searchCta: 'Search',
      noResultsYet: 'Search se start karo',
      backToVideo: '← Back to Video',
      score: 'Score: {0}/100',
      helpfulCta: 'Helpful',
      notForMeCta: 'Not for me',
      nextCta: 'Next',
      loadingNextCta: 'Naye videos dhoondh raha hoon...',
      watchProgress: {
        title: 'Watch Progress',
        watched: 'Watched',
        pauses: 'Pauses:',
        rewinds: 'Rewinds:',
        speed: 'Speed:',
        complete: 'Complete:',
      },
      deepNotesCta: 'Deep Notes',
      researchCta: 'Research',
      selectVideoPrompt: 'Video select karo dekhne ke liye',
      verifiedBadge: 'verified',
      dismissAria: 'Dismiss',
      errors: {
        noMoreVideos: '"{0}" ke liye aur naye videos nahi mile — sab dikha diye gaye.',
        searchSomethingFirst: 'Kuch search karo pehle',
        noVideosFound: 'Koi video nahi mila, kuch aur search karo',
        searchFailed: 'Search fail hui, console check karo',
      },
    },
    mentor: {
      header: { title: 'AI Mentor', subtitle: "Stuck? Ask here — it knows what you're learning right now" },
      welcomeMessage:
        'Namaste! Main aapka AI Mentor hoon.\n\nAap mujhse kuch bhi poochh sakte hain:\n• Concepts explain karwana\n• Real-world analogies\n• Quiz lena\n• Project ideas\n• Common mistakes\n\nNeeche suggestions try karein, ya apna question type karein!',
      suggestedPrompts: [
        { icon: '', label: 'Explain simply', prompt: 'Explain this concept simply' },
        { icon: '', label: 'Deep dive', prompt: 'Explain this in depth with examples' },
        { icon: '', label: 'Real analogy', prompt: 'Give me a real-world analogy' },
        { icon: '', label: 'Quiz me', prompt: 'Generate a quiz on this topic' },
        { icon: '', label: 'Project idea', prompt: 'Suggest a mini project' },
        { icon: '', label: 'Atak gaya', prompt: 'Main is topic mein atak gaya hoon. Sabse chhoti missing basic cheez identify karke simple samjhao, phir ek quick check question poochho.' },
      ],
      youLabel: 'You',
      mentorLabel: 'Mentor',
      inputPlaceholder: 'Ask anything...',
      sendCta: 'Send',
      newChat: 'New chat',
      history: 'History',
      historyEmpty: 'Abhi koi purani chat nahi hai. Naya sawaal poochhte hi yahan save ho jayegi.',
      deleteChat: 'Chat delete karein',
      deleteConfirm: 'Ye chat hamesha ke liye delete ho jayegi. Pakka?',
      deleteCta: 'Delete',
      cancelCta: 'Cancel',
      closeCta: 'Close',
      errors: {
        generic: 'Kuch gadbad ho gayi ({0}). Thodi der mein phir try karein.',
        noResponse: 'Response nahi mil paaya, phir se try karein.',
        truncatedSuffix:
          '\n\n*( Response lambi thi aur beech mein kat gayi — "Deep dive" ki jagah chhota sawaal poochhein)*',
        network: 'Network error aaya. Internet check karein aur phir try karein.',
      },
    },
    progress: {
      header: { title: 'Progress', subtitle: 'Your real stats — streak, study time, weak spots' },
      stats: { completion: 'Completion', streak: 'Streak', totalStudyTime: 'Total Study Time', retention: 'Retention' },
      completionBar: { topicsDone: '{0}/{1} topics done', inProgress: '{0} in progress' },
      emptyState: {
        title: 'Abhi kuch track karne ko nahi hai',
        body: 'Roadmap se koi topic start karo — progress yahin apne aap dikhna shuru ho jayega.',
      },
      timeTracking: { title: 'Time Tracking', last7Days: 'Last 7 days: {0} min', minutesTitle: '{0} min' },
      masteryHeatmap: { title: 'Mastery Heatmap', legendWeak: 'Weak', legendOk: 'OK', legendStrong: 'Strong', aria: '{0}: {1}% mastery', estimated: 'progress se estimated', observed: '{0} rating(s) se observed recall', testAcc: '{1} recent test(s) mein test accuracy {0}%' },
      retentionDetail: { title: 'Retention', dueToday: 'Due Today', overdue: 'Overdue', mastered: 'Mastered' },
      weakAreas: { title: 'Weak Areas', noneFound: 'Koi weak topic nahi mila — sab theek chal raha hai.', progressEstimate: 'Progress estimate', recallCount: 'Recall · {0}' },
    },
    dictionary: {
      subtitle: 'Meaning, pronunciation aur word roots dekho.',
      searchPlaceholder: 'English word search karo…',
      searchAria: 'Dictionary search',
      loading: 'Dictionary load ho rahi hai…',
      loadError: 'Dictionary load nahi hui. Internet check karke phir try karo.',
      retry: 'Phir try karo',
      recent: 'Recent searches',
      searching: 'Search ho raha hai…',
      noEntry: '"{0}" ka meaning nahi mila. Spelling check karo.',
      hindi: 'Hindi',
      sanskrit: 'Sanskrit',
      discoveryTitle: 'Aaj ek naya word discover karo',
      discoverySubtitle: 'Dictionary se chune hue kuch words.',
      surpriseMe: 'Naye words dikhao',
      pronunciation: 'Pronunciation suno',
      explore: 'Explore karo',
      searchError: 'Word load nahi hua. Phir try karo.',
      meanings: 'Meanings',
      forms: 'Other forms',
      suggestionsAria: 'Word suggestions',
      noSanskrit: 'Sanskrit equivalent nahi mila — modern words ke liye classical Sanskrit mein aksar word hota hi nahi.',
      sanskritSourceApte: "Apte ki Student's English–Sanskrit Dictionary (1920) se.",
      sanskritSourceMonier: 'Monier-Williams ki English–Sanskrit Dictionary (1851) se — purani aur kam precise hai, use karne se pehle verify kar lo.',
      sanskritSourceApprox: 'Approximate: Hindi meaning ke through match hua hai, isliye kabhi-kabhi unrelated word bhi aa sakta hai.',
    },
    research: {
      header: { title: 'Research', subtitle: 'Koi bhi topic search karo — internet se, deeper reading ke liye' },
      searchPlaceholder: 'Kya jaanna hai?',
      searchCta: 'Search',
      notGroundedNote:
        'Live search source nahi mila is baar — neeche wala jawab general knowledge se hai, current cheezon ke liye double-check kar lena',
      genericError: 'Research failed',
      noResults: "Koi result nahi mila. Koi doosra search phrase try karo.",
      mapAria: "Is search ke sources ka map",
      embedded: { title: 'Research (video ke saath saath)', hint: 'Kuch bhi search karo — video chalti rahegi.' },
      closeAria: 'Close research panel',
      emptyState: { title: 'Koi bhi topic search karo', subtitle: 'Video dekhte hue side mein bhi khol sakte ho — Videos page se' },
    },
    currentAffairs: {
      title: 'Current Affairs',
      subtitle: 'Competitive exams ke liye aaj ki main khabrein, chhote points mein',
      today: 'Aaj',
      loading: 'Aaj ka Current Affairs ban raha hai…',
      retry: 'Phir se try karo',
      dayNotAvailable: 'Ye din available nahi hai.',
      tabs: { all: 'Sab', national: 'National', international: 'International', economy: 'Economy', sports: 'Sports', scitech: 'Sci & Tech' },
      sourceLabel: 'Source',
      aiNote: 'Ye public news se AI ne short mein banaya hai. Zaroori baat ke liye original source zaroor check karo.',
      reader: { articleView: 'Article padho', fallback: 'Kuch news websites app ke andar khulne se rok deti hain. Article na dikhe to original page kholo.', openOriginal: 'Original article kholo', unavailable: 'Original article ka link available nahi hai.', kicker: 'Learning OS · News reader', close: 'Reader band karo' },
      savedLabel: 'Saved',
      noSaved: 'Abhi koi saved point nahi hai',
      genericError: 'Kuch gadbad ho gayi',
      openingDigest: 'Aapka channel digest khul raha hai…',
      read: 'Padho',
      readInApp: 'Learning OS mein padho',
      save: 'Save karo',
      removeSaved: 'Saved se hatao',
    },
    channelDigest: {
      switchNews: 'Newspapers',
      switchChannels: 'YouTube channels',
      subtitle: 'Tumhare channels ne kal kya bataya, video-by-video aur topic-wise',
      addPlaceholder: 'Channel link, @handle ya naam',
      addButton: 'Channel add karo',
      adding: 'Add ho raha hai…',
      limitReached: 'Tum maximum {0} channels add kar sakte ho.',
      noChannels: 'Koi YouTube channel add karo aur kal ke uske saare videos ka written summary pao.',
      removeAria: '{0} hatao',
      dayLabel: 'Kal ({0}) — raat 12 se raat 12 tak ke saare videos',
      loading: 'Kal ke videos dhundhe ja rahe hain…',
      retry: 'Phir se try karo',
      noVideos: 'Is channel ne kal koi video nahi dala.',
      progress: '{1} mein se {0} videos cover hue',
      summarising: 'Summary ban rahi hai…',
      videoFailed: 'Is video ki summary nahi ban payi.',
      retryFailed: '{0} failed wale phir se karo',
      videosTitle: 'Videos',
      noTranscript: 'Sirf title aur description se summary bani — transcript available nahi tha.',
      watch: 'Dekho',
      tabs: { all: 'Sab', national: 'National', international: 'International', economy: 'Economy', sports: 'Sports', scitech: 'Sci & Tech', other: 'Other' },
      aiNote: 'Ye channel ke apne videos se AI ne likha hai. Isme wahi hai jo channel ne kaha, verified facts nahi — zaroori baat ke liye video zaroor dekho.',
    },
    recallCheck: {
      title: 'Quick recall — agle video se pehle',
      hint: 'Peeche scroll kiye bina, jo 2–3 main baatein yaad hain woh likho. Aadha-adhura bhi chalega — isi se baat yaad rehti hai.',
      placeholder: 'Mujhe jo yaad hai…',
      doneNext: 'Ho gaya — agla video',
      skip: 'Skip',
    },
    dailyHabit: {
      title: 'Aaj ki habit',
      niceOne: 'Bahut badhiya. Kal milte hain.',
      done: 'Ho gaya',
      notToday: 'Aaj nahi',
    },
    welcomeBack: {
      title: 'Welcome back',
      nextTopic: 'Koi pressure nahi. Bas ek chhoti si cheez: “{0}” ka ek quick revision. Paanch minute kaafi hain.',
      noTopic: 'Koi pressure nahi. Apne roadmap se ek topic chuno aur aaj bas thoda sa karo.',
      startRevision: '5-min revision shuru karo',
      openRoadmap: 'Roadmap kholo',
      notNow: 'Abhi nahi',
    },
    pagePlaceholder: {
      comingSoon: 'Jald aa raha hai',
      beta: 'Beta',
      active: 'Active',
      underConstruction: 'Under Construction',
      underConstructionBody: 'Learning OS roadmap ka hissa — UI ready hai, ab ise data aur engines se jodna baaki hai.',
    },
    growthEdgesCard: {
      title: 'Aapke growth edges',
      needPersonality: 'Settings mein Personality Check lo, phir dikhega ki aapki kaun si habits aapke tests mein dikhti hain.',
      none: 'Aapke tests mein abhi koi growth edge nahi dikh raha. Jaise-jaise aap aur tests doge yeh update hota rahega.',
      intro: 'Aapki personality ki woh habits jo aapke tests mein bhi dikhti hain. Aage try karne ke liye chhoti baatein.',
      evidenceActivity: 'Aapki Learning OS activity mein',
      evidenceTests: 'Aapke Learning OS tests mein',
      tryLabel: 'Try karo:',
    },
    reviewSession: {
      inputPlaceholder: 'Apna jawab yahan likho...',
      send: 'Send',
      howWell: 'Imaandari se batao, tumhe yeh kitna yaad tha?',
      tryLater: 'Baad mein phir try karo',
      done: 'Ho gaya',
      quizFailed: 'Quiz load nahi ho paaya: {0}',
      errorPrefix: 'Error: {0}',
    },
    shortsBank: {
      title: 'Shorts bank',
      back: 'Back',
      inBank: 'Aapke bank mein',
      earnedToday: 'Aaj kamaye',
      skipsToday: 'Aaj ke skips',
      minutes: '{0} min',
      totalSkips: 'Ab tak total skips: {0}',
      savedTitle: 'Saved Shorts',
      savedHint: 'Break skip karo toh kuch Shorts yahan save ho jaate hain. Ek dekhne par bank se 1 min katta hai.',
      nothingSaved: 'Abhi kuch saved nahi hai. Kuch kamane ke liye agla break skip karo.',
      shortFallback: 'Short',
      watch: 'Dekho · 1 min',
      remove: 'Hatao',
      bankEmpty: 'Aapka bank khaali hai. Aur kamane ke liye break skip karo.',
      paidFromBank: 'Aapke bank se paid',
      done: 'Ho gaya',
    },
    breakFeed: {
      title: 'Break',
      backToVideo: 'Video pe wapas',
      loading: 'Aapka break load ho raha hai…',
      noShorts: 'Abhi koi shorts nahi hain. Apne video pe wapas chalein?',
      previous: 'Pichla',
      next: 'Agla',
      timeline: 'Break timeline',
      timeUp: 'Break ka time khatam',
      waiting: 'Aapka video wahin intezaar kar raha hai jahan aapne chhoda tha.',
      spend: 'Bank se 2 min kharch karo 💰',
      earnMore: 'Aur Shorts time kamane ke liye break skip karo 💰',
    },
    dailyTest: {
      queueHintBefore: 'AI analysis ke bina photos/PDF queue mein daalo, ya questions paste/type karo. Test mein aane se pehle questions ke answers zaroori hain. Kaam hone par ',
      saveBank: 'Save Question Bank',
      queueHintAfter: ' dabao.',
      bankFull: 'Save nahi ho paaya — aapke browser ka storage full hai. Kuch questions hatao ya purana data saaf karo, phir dobara try karo.',
      bankSaved: 'Question bank save ho gaya: {0} question(s).',
      bankSavedQueued: 'Question bank save ho gaya. Queued photos tabhi analyze hongi jab kisi test ko aur questions chahiye honge.',
      processedErr: '{0} page(s) process hue. {1} Baaki pages/files retry ke liye save hain.',
      processedPartial: 'Is test ke liye zaroori sirf {0} page(s) process hue. {1} source file(s) aage ke tests ke liye queue mein hain.',
      needAnswers: 'Questions save ho gaye, par kuch ke answers pehle chahiye. Test shuru karne se pehle Edit question bank kholkar unke answers poore karo.',
      noneReady: 'Koi question ready nahi hai. Pehle photos/PDF jodo ya questions type karo.',
      prepareFailed: 'Daily Test taiyaar nahi ho paaya. Aapki queued files safe hain.',
      restored: 'Backup restore ho gaya.',
      badBackup: 'Yeh file valid Daily Test backup nahi hai.',
      confirmReset: 'Poora question bank aur Daily Test ka saara progress delete kar dein? Aapke finished results Past attempts mein rahenge.',
      backToTests: 'Tests pe wapas',
      title: 'Daily Test',
      intro: 'Photos ek baar queue mein daalo. Test maangne par AI utni hi files padhta hai jitni zaroori ho; baaki aage ke liye save rehti hain.',
      startTitle: 'Pehle apne questions jodo',
      startBody: 'Apne question paper ki photos ya PDF jodo (ya questions paste/type karo). Yeh sirf ek baar karna hai.',
      addQuestions: 'Questions jodo',
      doneTitle: 'Aaj ka test ho gaya',
      doneBody: 'Aapka agla test kal ready hoga. Result Past attempts mein dekho.',
      statusMissed: 'Aapka missed test wait kar raha hai',
      statusReady: 'Aaj ka test ready hai',
      statusPrepare: 'Queued files se test taiyaar karo',
      statusToday: 'Aaj ka test',
      pendingLine: '{0} questions{1}{2}',
      minutesSuffix: ' · {0} min',
      noTimer: ' · no timer',
      sameQuestions: ' · wahi questions, skip nahi hue',
      readyLine: '{0} question(s) ready · {1} file(s) waiting{2}',
      upTo: ' · up to {0} min',
      preparing: 'Questions taiyaar ho rahe hain…',
      startToday: 'Aaj ka test shuru karo',
      settings: 'Settings',
      perDay: 'Roz ke questions',
      minPerQ: 'Minutes per question (0 = no timer)',
      settingsNote: 'Badla hua number agle test se lagu hoga (waiting test ke questions wahi rehte hain).',
      progress: 'Aapka progress',
      progressLine1: 'Bank mein {0} questions · {1} photo/PDF file(s) waiting · {2} daily test(s) finished · round {3}',
      progressLine2: 'Is round mein {0} questions abhi use nahi hue · poore bank ke liye lagbhag {1} din',
      wrongLine: '{0} questions jo aapne galat kiye — agle round mein woh sabse pehle aayenge.',
      editBank: 'Edit question bank / aur photos jodo',
      backup: 'Backup',
      restore: 'Restore',
      reset: 'Reset',
      footerBefore: 'Aapka question bank aur daily tests sirf isi browser mein save hain. Browser data clear karne par woh mit jaayenge — beech-beech mein ',
      footerMid: ' karte raho (aur doosre device par ',
      footerAfter: ' karo).',
    },
    testBuilder: {
      errTitle: 'Test ko ek title do.',
      errTopic: 'Test ka topic/subject do.',
      errNoQuestions: 'Kam se kam ek question jodo.',
      errEmpty: 'Question {0} khaali hai.',
      errOptions: 'Question {0}: kam se kam {1} options bharo.',
      errCorrect: 'Question {0}: sahi option chuno (woh bhare hue options mein se hona chahiye), ya answer sheet jodo.',
      errModel: 'Question {0}: model answer jodo.',
      titleLabel: 'Test title',
      titlePlaceholder: 'jaise: Unit 3 Mock Test',
      durationLabel: 'Duration (min, 0 = no timer)',
      topicLabel: 'Topic / Subject',
      topicPlaceholder: 'jaise: Organic Chemistry',
      addMcq: 'MCQ Question jodo',
      addSubjective: 'Subjective Question jodo',
      bulkImport: 'Bulk Import',
      saveBank: 'Save Question Bank',
      saveChanges: 'Save Changes',
      saveTest: 'Save Test',
      cancel: 'Cancel',
      closeBulk: 'Bulk import band karo',
      bulkHintBefore: 'Jitne chahe utne questions ek ke baad ek paste karo, beech mein sirf ',
      bulkHintAfter: ' wali ek line rakho.',
      hideExample: 'Format example chhupao',
      showExample: 'Format example dikhao',
      bulkPlaceholder: 'Apne questions yahan paste karo...',
      importQuestions: 'Questions Import karo',
      mcq: 'MCQ',
      subjective: 'Subjective',
      moveUp: 'Upar le jao',
      moveDown: 'Neeche le jao',
      removeQuestion: 'Question hatao',
      questionPlaceholder: 'Question text',
      optionsHint: 'Options · sahi answer chuno',
      setCorrectAria: 'Option {0} ko sahi answer banao',
      correct: 'Sahi',
      setCorrect: 'Sahi chuno',
      optionAria: 'Option {0} ka text',
      optionPlaceholder: 'Option {0} likho',
      removeOptionAria: 'Option {0} hatao',
      addOption: 'Option jodo',
      radioHint: 'Sahi option ke paas wala radio button chuno. {0}–{1} options rakh sakte ho; save karte waqt khaali options hat jaate hain.',
      modelAnswerPlaceholder: 'Model answer (submit karne ke baad aapko dikhega, khud check karne ke liye)',
      explanationPlaceholder: 'Explanation (optional, results mein dikhega)',
      marks: 'Marks',
      negativeMarks: 'Negative marks',
    },
    liveJoin: {
      errNotAllowed: 'Yeh number test ki list mein nahi hai ya pehle se kisi doosre device se juda hai. Ise check karo ya apne host se madad maango.',
      errOtherDevice: 'Yeh number pehle se kisi doosre device par use ho raha hai. Apne host se ise unlock karne ko kaho.',
      errJoin: 'Join nahi ho paaye. Apna internet check karo aur dobara try karo.',
      errName: 'Kripya apna poora naam likho.',
      errPhone: 'Kripya sahi 10 digit ka phone number likho.',
      errStart: 'Shuru nahi ho paaya. Apna internet check karo aur dobara try karo.',
      unanswered: '{0} question(s) bina answer ke hain. Phir bhi submit karein?',
      submitNow: 'Kya abhi test submit karein?',
      loading: 'Loading...',
      notFound: 'Test nahi mila',
      checkCode: 'Code ya link ({0}) check karo aur dobara try karo.',
      noCode: 'koi code nahi',
      submitted: 'Submit ho gaya ✓',
      alreadyRecorded: 'Aapke answers pehle hi record ho chuke hain (ya test band ho gaya hai). ',
      recorded: 'Aapke answers record ho gaye hain. ',
      rankingNote: 'Ranking aapka host share karega. Ab aap is page ko aaram se band kar sakte ho.',
      makeOwn: 'Apne khud ke practice tests banao — free',
      alreadyEnded: 'Yeh test pehle hi khatam ho chuka hai.',
      liveTest: 'Live test',
      questionsCount: '{0} questions',
      questionsMinutes: '{0} questions · {1} min',
      namePlaceholder: 'Aapka poora naam',
      phonePlaceholder: 'Phone number (10 digits)',
      joining: 'Join ho rahe hain...',
      joinTest: 'Test join karo',
      hostClosed: 'Host ne yeh test band kar diya hai.',
      ready: 'Ready ho, {0}?',
      timerStarts: '{0} minutes — timer "Start" dabane par chalu hoga',
      noTimer: 'No timer',
      onlyOnce: 'Yeh test aap sirf ek baar de sakte ho',
      keepOpen: 'Submit karne tak is page ko khula rakho',
      starting: 'Shuru ho raha hai...',
      startTest: 'Test shuru karo',
      hostEnded: 'Host ne yeh test khatam kar diya hai.',
      loadingTest: 'Test load ho raha hai...',
      sending: 'Aapke answers bheje ja rahe hain...',
      sendFailed: 'Aapke answers nahi bheje ja sake. Apna internet check karo.',
      retry: 'Retry',
      submit: 'Submit',
      keepWorking: 'Likhte raho',
    },
    liveHost: {
      errKey: 'Answer key load nahi ho saki.',
      errCreate: 'Session nahi ban saka.',
      errEnd: 'Test khatam nahi ho paaya. Apna internet check karo aur dobara try karo.',
      confirmTaking: '{0} student(s) abhi bhi test de rahe hain. Test khatam karne par unke na bheje gaye answers kho jaayenge. Phir bhi khatam karein?',
      confirmNotTaken: 'List mein {0} student(s) ne test nahi diya hai. Khatam karne ke baad koi join nahi kar paayega. Abhi khatam karein?',
      confirmEnd: 'Test khatam karke ranking dikhayein?',
      back: 'Tests pe wapas',
      title: 'Live Test · {0}',
      intro: 'Ek test, ek hi time par kai log. End mein sabki ranking marks ke hisaab se hoti hai.',
      loading: 'Loading...',
      loadingSession: 'Session load ho raha hai...',
      willUse: '{0} question(s) use honge',
      timerAll: 'Timer: sabke liye {0} min.',
      noTimerEnd: 'No timer — test aap khud khatam karte ho.',
      leftOut: '{0} question(s) chhode gaye: unki answer key nahi hai, ya woh short-answer questions hain jinhe khud check karna padta hai.',
      creating: 'Ban raha hai...',
      create: 'Live session banao',
      noGradable: 'Is test mein abhi koi auto-gradable question nahi hai.',
      live: 'LIVE — list ke students aapke test khatam karne tak kabhi bhi test de sakte hain',
      joinCode: 'Join code',
      copyCode: 'Code copy karo',
      joinLink: 'Join link (WhatsApp / screen par share karo)',
      copyLink: 'Link copy karo',
      timerEach: 'Har student ko us pal se {0} min milte hain jab WOH khud "Start" dabata hai.',
      noTimerEach: 'No timer — har student submit karne par khatam karta hai.',
      onList: 'List mein',
      takingNow: 'Abhi de rahe hain',
      submitted: 'Submit kiye',
      endShow: 'Test khatam karo aur ranking dikhao',
      calculating: 'Ranking nikali ja rahi hai...',
      enrolled: 'Enrolled',
      topScore: 'Top score',
      downloadPdf: 'Ranking PDF download karo',
      rank: 'Rank',
      name: 'Naam',
      phone: 'Phone',
      marks: 'Marks',
      time: 'Time',
      notSubmitted: 'Submit nahi kiya',
      newSession: 'Is test ke liye naya live session shuru karo',
      noValid: 'Koi sahi 10 digit number nahi mila ({0} line(s) chhodi gayi).',
      typeFirst: 'Pehle phone numbers type ya paste karo.',
      added: '{0} add hue.',
      addedInvalid: '{0} add hue, {1} galat number chhode gaye.',
      errSaveNumbers: 'Numbers save nahi ho paaye. Apna internet check karo aur dobara try karo.',
      allowedTitle: 'Allowed students · {0} add hue · {1} join hue',
      allowedHint: 'Sirf yahi phone numbers join kar sakte hain, aur har number test sirf ek baar de sakta hai.',
      numbersPlaceholder: 'Ek line mein ek — number, ya "Name, number"\n9876543210\nRavi Kumar, 98765 43211',
      adding: 'Add ho rahe hain...',
      addNumbers: 'Numbers add karo',
      statusSubmitted: 'Submit kiya',
      statusJoined: 'Join hua',
      statusNotJoined: 'Join nahi hua',
      unlockTitle: 'Is number ko unlock karo taaki student doosre phone se phir join kar sake',
      removeTitle: 'List se hatao',
    },
    focusPlayer: {
      errLoad: 'Videos load nahi ho paaye',
      errNone: 'Koi video nahi mila. Koi simple topic try karo.',
      errGeneric: 'Kuch gadbad ho gayi. Dobara try karo.',
      skippedEarn: 'Skip ho gaya! +{0} min aur kuch Shorts aapke bank mein save ho gaye 💰',
      skippedFull: 'Skip ho gaya! Aapka Shorts bank full hai 💰',
      breakTitle: 'Shandaar focus! Ab apne shorts ka time?',
      breakBody: '{0} min. Aapka video ruka hua hai aur yahin se phir chalega.',
      startShorts: 'Shorts shuru karo',
      skip: 'Skip',
      approaching: 'Aapka break paas aa raha hai',
      back: '← Back',
      timelineLoading: 'Is video ke concepts dhoondhe ja rahe hain…',
      timelineNone: 'Is video ke liye concept timeline available nahi hai.',
      reason: 'Wajah: {0}',
      nowTeaching: 'Abhi sikha rahe hain',
      addNote: '+ Note',
      hideConcepts: 'Concepts chhupao',
      allConcepts: 'Saare concepts ({0})',
      addAll: 'Saare concepts mere notes mein jodo',
      myNotes: 'Mere notes',
      addTime: '+ Time',
      notesPlaceholder: 'Jo seekho woh yahan likho…',
      savedAuto: 'Apne aap save ho jaata hai',
      title: 'Focus Player',
      subtitle: 'Ek topic. Teen videos. Koi distraction nahi.',
      close: 'Close',
      topicPlaceholder: 'Aap kya seekhna chahte ho?',
      langAny: 'Koi bhi language',
      langHi: 'Hindi',
      langEn: 'English',
      finding: 'Dhoondh rahe hain…',
      showMe: 'Dikhao',
      yourBank: 'Aapka Shorts bank',
      minutes: '{0} min',
      skippedToday: 'Aaj skip kiye: ',
      savedOpen: '{0} Shorts saved · Kholo →',
      locked: 'Har {0} min ke focus ke baad Shorts break, har break {1} min ka.',
      lockedNote: 'Yeh aapne ek baar set kiya hai, isliye steady rehta hai.',
      breakEvery: 'Shorts break har',
      noBreaks: 'Koi break nahi',
      minOfFocus: '{0} min ke focus ke baad',
      eachBreak: 'Har break kitne ka',
      chooseOnce: 'Ise aap sirf ek baar chun sakte ho.',
      pickAtLeast: 'Break chalu karne ke liye kam se kam 1 interest chuno (max 3)',
      pickUpTo: 'Apni break feed ke liye max 3 interests chuno',
      pickN: 'Pick {0}',
    },
  },
};
