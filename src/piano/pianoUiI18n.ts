import { resolvePianoLocale, type PianoLocale } from './pianoPieceI18n';
import type { PianoScoreCategory } from './pianoPieceMeta';

export interface PianoUiMessages {
  // Header & Navigation
  hallTitle: string;
  hallTitleWithCount: string;
  countBadge: string;
  navSongs: string;
  navAi: string;
  navStage: string;
  navHistory: string;
  closePanel: string;

  // Play order & Edit
  orderShuffle: string;
  orderList: string;
  orderSingle: string;
  orderTitle: string;
  edit: string;
  done: string;
  editTitle: string;
  doneTitle: string;
  del: string;
  delTitle: string;

  // Categories
  catAll: string;
  catClassical: string;
  catJay: string;
  catBeyond: string;
  catDouyin: string;
  catCpop: string;
  catAnime: string;
  catVirtuoso: string;
  catCustom: string;
  catCustomCount: string;

  // Search & Grid
  searchPlaceholderCount: string;
  searchPlaceholderSimple: string;
  clearSearch: string;
  noMatchingPieces: string;
  noMatchingPiecesHint: string;

  // AI Teach & Local File Import
  aiGuideText: string;
  aiGuideGotIt: string;
  aiGuideDismiss: string;
  aiTabAi: string;
  aiTabAiShort: string;
  aiTabFile: string;
  aiStep1Label: string;
  aiStep1Meta: string;
  aiStep2Label: string;
  aiStep2Meta: string;
  aiPromptName: string;
  aiPromptTitle: string;
  aiPromptSub: string;
  aiPromptSubCopied: string;
  aiMcpName: string;
  aiMcpTitle: string;
  aiMcpSub: string;
  aiMcpSubCopied: string;
  copy: string;
  copied: string;
  copyFailed: string;
  aiTextareaPlaceholder: string;
  aiSubmitBtn: string;
  aiPasteFirstErr: string;
  fileDropTitle: string;
  fileDropSub: string;
  fileDropTip: string;
  hintDeleted: string;
  hintMcpPushed: string;
  hintImported: string;
  hintLearned: string;
  defaultAiPieceTitle: string;
  defaultCustomTitle: string;
  defaultJsonComposer: string;
  defaultMidiTitle: string;
  defaultMidiComposer: string;
  defaultArrangerComposer: string;

  // Play Modes
  cardModeTitle: string;
  cardRhythmTitle: string;
  cardStageTitle: string;
  cardVolTitle: string;
  volTitle: string;
  modeListenLabel: string;
  modeListenShort: string;
  modeListenTip: string;
  modeListenBarTip: string;
  modeListenFootTip: string;
  modeSeamlessLabel: string;
  modeSeamlessShort: string;
  modeSeamlessTip: string;
  modeSeamlessBarTip: string;
  modeSeamlessFootTip: string;
  modeDuetLabel: string;
  modeDuetShort: string;
  modeDuetTip: string;
  modeDuetBarTip: string;
  modeDuetFootTip: string;
  modeRhythmLabel: string;
  modeRhythmShort: string;
  modeRhythmTip: string;
  modeRhythmBarTip: string;
  modeRhythmFootTip: string;
  modeFreeLabel: string;
  modeFreeShort: string;
  modeFreeTip: string;
  modeFreeBarTip: string;
  modeFreeFootTip: string;

  // Toolbar & Stage
  dragPianoTip: string;
  openRepertoireTip: string;
  playPauseTip: string;
  nextPieceTip: string;
  exitPianoTip: string;
  rhythmBtnLabel: string;
  rhythmBtnEnterTip: string;
  rhythmBtnExitTip: string;
  rhythmTipText: string;
  rhythmTipHover: string;
  dismissTip: string;
  camHall: string;
  camFront: string;
  camTop: string;
  camRhythm: string;
  camNameHall: string;
  camNameFront: string;
  camNameTop: string;
  camNameRhythm: string;
  camSwitchTip: string;
  orbitOn: string;
  orbitOff: string;
  orbitShort: string;
  orbitTip: string;
  attireWhiteTie: string;
  attireWhiteTux: string;
  attireCravat: string;
  attireNone: string;
  attireWhiteTieShort: string;
  attireWhiteTuxShort: string;
  attireCravatShort: string;
  attireNoneShort: string;
  finishEbony: string;
  finishWalnut: string;
  finishEbonyShort: string;
  finishWalnutShort: string;
  nowPlayingTip: string;
  freeDeckTitle: string;
  freeDeckDefaultNote: string;
  freeKeysOn: string;
  freeClickOnly: string;
  freeKeysOnTip: string;
  freeClickOnlyTip: string;
  freeShow: string;
  freeHide: string;

  // Rhythm Settings & Canvas HUD
  lane2kChip: string;
  lane2kLabel: string;
  laneFallLabel: string;
  lane4kTip: string;
  lane2kTip: string;
  lane6kTip: string;
  kmDfjk: string;
  kmQwer: string;
  kmWasd: string;
  kmArrowsCompact: string;
  kmSwitchTip: string;
  diffEasy: string;
  diffHalfbeat: string;
  diffNormal: string;
  diffMaster: string;
  diffEasyShort: string;
  diffHalfbeatShort: string;
  diffNormalShort: string;
  diffMasterShort: string;
  diffTip: string;
  clipHighlight: string;
  clipFull: string;
  clipHighlightShort: string;
  clipFullShort: string;
  clipTagHighlight: string;
  clipTagFull: string;
  clipHighlightTip: string;
  clipShortAlreadyTip: string;
  clipFullTip: string;
  assistLabel: string;
  assistShort: string;
  assistTip: string;
  restartTrackTip: string;
  judgeChord: string;
  judgeHold: string;
  judgeHoldClear: string;
  judgeCatAssist: string;
  orbChordGlyph: string;
  hudBlue: string;
  hudGold: string;
  hudTapOrPress: string;
  hudLeftHand: string;
  hudRightHand: string;
  hudTapBlueGold: string;
  hudPortraitTouchPrompt: string;
  hudPortraitKeyPrompt: string;
  hudPaused2k: string;
  hudPausedTouch: string;
  hudPausedKeys: string;

  // History
  histPlays: string;
  histTopGrade: string;
  histAvgAcc: string;
  histFc: string;
  histAll: string;
  histThisSong: string;
  histBests: string;
  histClear: string;
  histConfirmClear: string;
  histEmptyFilter: string;
  histEmptyAll: string;
  histEmptyInline: string;
  histRowTip: string;
  histBestBadge: string;
  histDelTip: string;
  histUnfinished: string;
  histScoreUnit: string;
  histToday: string;
  histYesterday: string;
  histLoading: string;
  histInlineBtn: string;
  histInlineTip: string;

  // Result Card & 9:16 Poster
  resultEyebrow: string;
  resultCloseTip: string;
  resultShotAlt: string;
  resultStage2d: string;
  resultStage3d: string;
  resultStage2dPoster: string;
  resultStage3dPoster: string;
  resultAccLabel: string;
  resultScoreLabel: string;
  resultComboLabel: string;
  resultPosterFooter: string;
  resultUntitled: string;
  resultFilenamePrefix: string;
  resultFirstClear: string;
  resultNewBest: string;
  resultPrevBest: string;
  resultUnfinishedRibbon: string;
  resultPersonalBest: string;
  resultRendering: string;
  resultSavePoster: string;
  resultSavedDesktop: string;
  resultExported: string;
  resultSaveFailed: string;
  resultCopy: string;
  resultCopyTip: string;
  resultCopied: string;
  resultCopyFailed: string;
  resultPosterBtn: string;
  resultPosterTip: string;
  resultPosterBack: string;
  resultPosterAlt: string;
  resultPlayAgain: string;
  resultReplay: string;
  resultNextPiece: string;
  resultNotInLibrary: string;
  posterPngOnlyErr: string;

  // Right-click menu tile
  tileUnsupported: string;
  tilePlaying: string;
  tilePlayingExit: string;
  tileSubDefault: string;
}

export type PianoUiKey = keyof PianoUiMessages;

const EN_US: PianoUiMessages = {
  hallTitle: '🎹 {stage} Piano',
  hallTitleWithCount: '🎹 {stage} Piano ({count})',
  countBadge: '{count}',
  navSongs: '🎵 Songs',
  navAi: '✨ AI',
  navStage: '⚙️ Stage',
  navHistory: '🏆 Records',
  closePanel: 'Close Panel (Esc)',

  orderShuffle: '🔀 Shuf',
  orderList: '🔁 List',
  orderSingle: '🔂 One',
  orderTitle: 'Cycle play order: Shuffle / List / Single',
  edit: 'Edit',
  done: 'Done',
  editTitle: 'Manage & delete custom / AI songs',
  doneTitle: 'Exit edit mode',
  del: 'Del',
  delTitle: 'Delete "{title}"',

  catAll: 'All',
  catClassical: 'Classic',
  catJay: 'Jay',
  catBeyond: 'Beyond',
  catDouyin: 'Hits',
  catCpop: 'C-Pop',
  catAnime: 'OST',
  catVirtuoso: 'Virtuoso',
  catCustom: 'Custom',
  catCustomCount: 'Custom({count})',

  searchPlaceholderCount: 'Search {count} pieces or composers…',
  searchPlaceholderSimple: 'Search piece or composer…',
  clearSearch: 'Clear search',
  noMatchingPieces: 'No matching pieces',
  noMatchingPiecesHint: 'No matching pieces. Try another keyword.',

  aiGuideText: '✨ Click here to copy the prompt & let AI import songs',
  aiGuideGotIt: 'Got it',
  aiGuideDismiss: 'Dismiss tip',
  aiTabAi: '✨ AI Teach / MCP',
  aiTabAiShort: '✨ AI Teach',
  aiTabFile: '📁 Local File',
  aiStep1Label: 'Copy prompt for AI',
  aiStep1Meta: 'Click to copy',
  aiStep2Label: 'Paste AI score reply',
  aiStep2Meta: 'Skip if MCP',
  aiPromptName: '✨ Chat AI',
  aiPromptTitle: 'Copy AI composer prompt for any chat AI, then paste its JSON reply below',
  aiPromptSub: 'ChatGPT/DS · Paste below',
  aiPromptSubCopied: 'Send to AI, then paste below',
  aiMcpName: '🤖 MCP Push',
  aiMcpTitle: 'Copy MCP Agent prompt for Cursor/Claude/Codex to push songs directly without pasting',
  aiMcpSub: 'Cursor/Claude · Auto-push',
  aiMcpSubCopied: 'Send to Agent to auto-play',
  copy: 'Copy',
  copied: 'Copied',
  copyFailed: 'Clipboard copy failed',
  aiTextareaPlaceholder: 'Paste AI-generated kurocat-piano-v2 JSON here…',
  aiSubmitBtn: '🎹 Import & Play Now',
  aiPasteFirstErr: 'Paste AI JSON score first',
  fileDropTitle: 'Click or drop a .mid / .json score',
  fileDropSub: 'Standard MIDI (.mid/.midi) or Little Friends JSON · Offline',
  fileDropTip: 'Pick or drop a local .mid / .midi / .json piano score',
  hintDeleted: '✓ Deleted "{title}"',
  hintMcpPushed: '✓ MCP pushed "{title}" & playing!',
  hintImported: '✓ Imported "{title}"',
  hintLearned: '✓ Learned "{title}"!',
  defaultAiPieceTitle: 'AI Piano Piece',
  defaultCustomTitle: 'Custom Piano Score',
  defaultJsonComposer: 'Custom JSON Score',
  defaultMidiTitle: 'Imported MIDI Piece',
  defaultMidiComposer: 'Local MIDI · {bpm} BPM',
  defaultArrangerComposer: 'Little Friends AI · Auto Accompaniment',

  cardModeTitle: 'Play Mode',
  cardRhythmTitle: 'Rhythm Game',
  cardStageTitle: 'Stage & Look',
  cardVolTitle: 'Piano Volume',
  volTitle: 'Piano Volume',
  modeListenLabel: '🎧 Solo',
  modeListenShort: 'Solo',
  modeListenTip: 'Cat plays solo; your typing is completely ignored while working',
  modeListenBarTip: 'Listen Only (typing ignored while working) · Click for Type-to-Play',
  modeListenFootTip: 'Listen mode · Click for Type mode',
  modeSeamlessLabel: '⌨️ Type',
  modeSeamlessShort: 'Type',
  modeSeamlessTip: 'Every keystroke advances the melody seamlessly',
  modeSeamlessBarTip: 'Type-to-Play active · Click for Listen Only (ignore typing)',
  modeSeamlessFootTip: 'Type-to-play · Click for Listen',
  modeDuetLabel: '🎵 Duet',
  modeDuetShort: 'Duet',
  modeDuetTip: 'Cat plays melody while your typing layers live harmonies',
  modeDuetBarTip: 'Duet mode · Click for Listen Only (ignore typing)',
  modeDuetFootTip: 'Duet · Click for Listen',
  modeRhythmLabel: '🎮 Game',
  modeRhythmShort: 'Game',
  modeRhythmTip: 'Desktop 4K / 2K / 6K rhythm game with exportable result poster',
  modeRhythmBarTip: 'Exit Rhythm to Listen Only mode',
  modeRhythmFootTip: 'Rhythm active · Click for Listen',
  modeFreeLabel: '🎹 Free',
  modeFreeShort: 'Free',
  modeFreeTip: "Free-play on screen keys or Home Row (A..L..;..' / Low Z-M)",
  modeFreeBarTip: 'Free Play · Click for Listen Only',
  modeFreeFootTip: 'Free · Click for Listen',

  dragPianoTip: 'Drag Piano Position',
  openRepertoireTip: 'Open Repertoire & Piano Settings',
  playPauseTip: 'Play / Pause',
  nextPieceTip: 'Next Piece',
  exitPianoTip: 'Exit Piano Hall',
  rhythmBtnLabel: 'Play',
  rhythmBtnEnterTip: 'Enter Rhythm Game Mode',
  rhythmBtnExitTip: 'Exit Rhythm Game Mode',
  rhythmTipText: '✨ Rhythm Game',
  rhythmTipHover: 'Try Rhythm Game Mode',
  dismissTip: 'Dismiss tip',
  camHall: '🎥 Hall',
  camFront: '🎥 Front',
  camTop: '🎥 Top',
  camRhythm: '🎥 Rhythm',
  camNameHall: 'Hall',
  camNameFront: 'Front',
  camNameTop: 'Top',
  camNameRhythm: 'Rhythm',
  camSwitchTip: 'Switch View ({cam}) · Left-drag moves window; Shift+drag orbits',
  orbitOn: '🔄 Orbit On',
  orbitOff: '🔄 Orbit Off',
  orbitShort: '🔄 Orbit',
  orbitTip: 'Off: drag moves window; On: drag orbits 3D camera',
  attireWhiteTie: '🎩 White Tie',
  attireWhiteTux: '🤍 White Tux',
  attireCravat: '🎀 Cravat',
  attireNone: '🐾 Plain',
  attireWhiteTieShort: '🎩 Tails',
  attireWhiteTuxShort: '🤍 Tux',
  attireCravatShort: '🎀 Cravat',
  attireNoneShort: '🐾 Plain',
  finishEbony: '🖤 Ebony',
  finishWalnut: '🤎 Walnut',
  finishEbonyShort: '🖤 Ebony',
  finishWalnutShort: '🤎 Walnut',
  nowPlayingTip: 'Now playing: {title} (click to locate)',
  freeDeckTitle: '🎹 Free Keys',
  freeDeckDefaultNote: "Main A-L-;-' · Low Z-M",
  freeKeysOn: '⌨️ Keys On',
  freeClickOnly: '🖱️ Click Only',
  freeKeysOnTip: "Keyboard play active (Home Row A..L..;..') · Click for mouse-only",
  freeClickOnlyTip: 'Mouse-only · Click to enable keyboard play',
  freeShow: 'Show',
  freeHide: 'Hide',

  lane2kChip: '2K',
  lane2kLabel: '2K Scroll',
  laneFallLabel: '{lanes}K Fall',
  lane4kTip: '4K Starlight Waterfall',
  lane2kTip: '2K Staff Scroll',
  lane6kTip: '6K Expert (SDF JKL)',
  kmDfjk: '⌨️ DFJK',
  kmQwer: '🤚 QWER',
  kmWasd: '🎮 WASD/Arrows',
  kmArrowsCompact: 'WASD/Arrows',
  kmSwitchTip: 'Switch keymap ({keymap})',
  diffEasy: '🌸 Easy',
  diffHalfbeat: '⚡ Half-Beat',
  diffNormal: '🎹 Standard',
  diffMaster: '🔥 Master',
  diffEasyShort: '🌸 Easy',
  diffHalfbeatShort: '⚡ Half',
  diffNormalShort: '🎹 Std',
  diffMasterShort: '🔥 Pro',
  diffTip: 'Difficulty: {diff}',
  clipHighlight: '⏱ Highlight',
  clipFull: '🎼 Full',
  clipHighlightShort: '⏱ Short',
  clipFullShort: '🎼 Full',
  clipTagHighlight: 'Short',
  clipTagFull: 'Full',
  clipHighlightTip: 'Highlight ({cur}) · Click for Full ({full})',
  clipShortAlreadyTip: 'Short piece ({cur}), already full length',
  clipFullTip: 'Full ({full}) · Click for Highlight',
  assistLabel: '🛡️ Assist',
  assistShort: '🛡️ Safe',
  assistTip: 'Cat auto-plays missed notes',
  restartTrackTip: 'Restart Track',
  judgeChord: 'Chord',
  judgeHold: 'Hold',
  judgeHoldClear: 'Hold Clear',
  judgeCatAssist: 'Cat Assist',
  orbChordGlyph: '2×',
  hudBlue: 'Blue',
  hudGold: 'Gold',
  hudTapOrPress: '◀ Tap L/R or press {keys}',
  hudLeftHand: 'Left',
  hudRightHand: 'Right',
  hudTapBlueGold: 'Tap Blue / Gold',
  hudPortraitTouchPrompt: '{diff} · Tap Blue / Gold pads below',
  hudPortraitKeyPrompt: '{diff} · Blue {left}  |  Gold {right}',
  hudPaused2k: '⏸ Paused · Press Space or {keys} to resume',
  hudPausedTouch: '⏸ Paused · Tap any lane to resume',
  hudPausedKeys: '⏸ Paused · Press Space or lane key to resume',

  histPlays: 'Plays',
  histTopGrade: 'Top Grade',
  histAvgAcc: 'Avg Acc',
  histFc: 'Full Combo',
  histAll: 'All',
  histThisSong: 'This Song',
  histBests: '🏆 Bests',
  histClear: 'Clear',
  histConfirmClear: 'Confirm?',
  histEmptyFilter: 'No records for this filter',
  histEmptyAll: 'No records yet — play in 🎮 Rhythm mode; unfinished runs count too (stats only, no images)',
  histEmptyInline: 'No Rhythm scores yet!',
  histRowTip: 'Open result card / poster',
  histBestBadge: '🏆 Best',
  histDelTip: 'Delete this record',
  histUnfinished: '⏸ {pct}%',
  histScoreUnit: '',
  histToday: 'Today {hm}',
  histYesterday: 'Yesterday {hm}',
  histLoading: 'Loading…',
  histInlineBtn: '🏆 Scores',
  histInlineTip: 'View Rhythm Mode history & posters',

  resultEyebrow: '🎹 Little Friends Piano · Recital Result',
  resultCloseTip: 'Close Result',
  resultShotAlt: 'Cat Piano Snapshot',
  resultStage2d: '2D Piano',
  resultStage3d: '3D Grand',
  resultStage2dPoster: '2D Piano Hall',
  resultStage3dPoster: '3D Concert Hall',
  resultAccLabel: 'ACCURACY',
  resultScoreLabel: 'SCORE',
  resultComboLabel: 'MAX COMBO',
  resultPosterFooter: 'Little Friends · Desktop Cat Piano',
  resultUntitled: 'Untitled Piece',
  resultFilenamePrefix: 'Result',
  resultFirstClear: '🎉 First clear! Saved to history',
  resultNewBest: '🏆 New best! Previous {score}',
  resultPrevBest: 'Best {score} · Saved to history',
  resultUnfinishedRibbon: '⏸ Unfinished ({pct}%)',
  resultPersonalBest: '🏆 Personal Best',
  resultRendering: '⏳ Rendering…',
  resultSavePoster: '💾 Save 9:16 Vertical Poster',
  resultSavedDesktop: '✓ Saved to Desktop: {filename}',
  resultExported: '✓ Exported: {filename}',
  resultSaveFailed: 'Save failed',
  resultCopy: '📋 Copy',
  resultCopyTip: 'Copy HD Poster to Clipboard',
  resultCopied: '✓ Poster copied / shared!',
  resultCopyFailed: 'Copy failed; use Save instead',
  resultPosterBtn: '🖼 Poster',
  resultPosterTip: 'Preview the HD result poster',
  resultPosterBack: 'Click anywhere to go back',
  resultPosterAlt: 'Result poster',
  resultPlayAgain: '🎮 Play Again',
  resultReplay: '🔁 Replay',
  resultNextPiece: '⏭ Next Piece',
  resultNotInLibrary: 'This piece is no longer in your library',
  posterPngOnlyErr: 'Only PNG images are supported',

  tileUnsupported: 'Open skins unsupported',
  tilePlaying: 'Playing · {title}',
  tilePlayingExit: 'Playing · Click to exit',
  tileSubDefault: '2D / 3D Concert Piano',
};

const UK_UA: PianoUiMessages = {
  hallTitle: '🎹 Піаніно {stage}',
  hallTitleWithCount: '🎹 Піаніно {stage} ({count})',
  countBadge: '{count}',
  navSongs: '🎵 Твори',
  navAi: '✨ ШІ',
  navStage: '⚙️ Сцена',
  navHistory: '🏆 Історія',
  closePanel: 'Закрити панель (Esc)',

  orderShuffle: '🔀 Мікс',
  orderList: '🔁 Усі',
  orderSingle: '🔂 Один',
  orderTitle: 'Змінити порядок: навмання / за списком / один твір',
  edit: 'Змінити',
  done: 'Готово',
  editTitle: 'Керувати власними творами й творами ШІ або видаляти їх',
  doneTitle: 'Вийти з режиму редагування',
  del: 'Стерти',
  delTitle: 'Видалити «{title}»',

  catAll: 'Усі',
  catClassical: 'Класика',
  catJay: 'Jay',
  catBeyond: 'Beyond',
  catDouyin: 'Хіти',
  catCpop: 'C-Pop',
  catAnime: 'OST',
  catVirtuoso: 'Віртуоз',
  catCustom: 'Мої',
  catCustomCount: 'Мої ({count})',

  searchPlaceholderCount: 'Пошук за назвою чи автором (творів: {count})…',
  searchPlaceholderSimple: 'Назва або композитор…',
  clearSearch: 'Очистити пошук',
  noMatchingPieces: 'Творів не знайдено',
  noMatchingPiecesHint: 'Творів не знайдено. Спробуйте інший запит.',

  aiGuideText: '✨ Скопіюйте запит, щоб імпортувати твори за допомогою ШІ',
  aiGuideGotIt: 'Зрозуміло',
  aiGuideDismiss: 'Сховати підказку',
  aiTabAi: '✨ Навчання з ШІ / MCP',
  aiTabAiShort: '✨ З ШІ',
  aiTabFile: '📁 З файлу',
  aiStep1Label: 'Скопіюйте запит для ШІ',
  aiStep1Meta: 'Натисніть, щоб скопіювати',
  aiStep2Label: 'Вставте ноти від ШІ',
  aiStep2Meta: 'Для MCP пропустіть',
  aiPromptName: '✨ Чат із ШІ',
  aiPromptTitle: 'Скопіюйте запит для ШІ-композитора в будь-який чат із ШІ, а нижче вставте відповідь у форматі JSON',
  aiPromptSub: 'ChatGPT/DS · Вставте нижче',
  aiPromptSubCopied: 'Надішліть ШІ й вставте відповідь',
  aiMcpName: '🤖 Через MCP',
  aiMcpTitle: 'Скопіюйте запит для агента MCP у Cursor, Claude чи Codex, щоб передавати твори напряму',
  aiMcpSub: 'Cursor/Claude · Автоматично',
  aiMcpSubCopied: 'Надішліть агенту для автовідтворення',
  copy: 'Копіювати',
  copied: 'Скопійовано',
  copyFailed: 'Не вдалося скопіювати в буфер обміну',
  aiTextareaPlaceholder: 'Вставте JSON kurocat-piano-v2 від ШІ…',
  aiSubmitBtn: '🎹 Імпортувати й зіграти',
  aiPasteFirstErr: 'Спочатку вставте ноти від ШІ у форматі JSON',
  fileDropTitle: 'Натисніть або перетягніть файл .mid чи .json',
  fileDropSub: 'Стандартний MIDI (.mid/.midi) або Little Friends JSON · Офлайн',
  fileDropTip: 'Виберіть або перетягніть локальний файл нот .mid, .midi чи .json',
  hintDeleted: '✓ Видалено «{title}»',
  hintMcpPushed: '✓ Отримано через MCP. Грає «{title}»!',
  hintImported: '✓ Імпортовано «{title}»',
  hintLearned: '✓ Вивчено «{title}»!',
  defaultAiPieceTitle: 'Твір ШІ для фортепіано',
  defaultCustomTitle: 'Власні ноти для фортепіано',
  defaultJsonComposer: 'Власні ноти JSON',
  defaultMidiTitle: 'Імпортований твір MIDI',
  defaultMidiComposer: 'Локальний MIDI · {bpm} уд/хв',
  defaultArrangerComposer: 'Little Friends ШІ · Автоакомпанемент',

  cardModeTitle: 'Режим гри',
  cardRhythmTitle: 'Ритмічна гра',
  cardStageTitle: 'Сцена й вигляд',
  cardVolTitle: 'Гучність піаніно',
  volTitle: 'Гучність піаніно',
  modeListenLabel: '🎧 Соло',
  modeListenShort: 'Соло',
  modeListenTip: 'Кіт грає сам. Друкування не впливає на музику',
  modeListenBarTip: 'Соло (без реакції на клавіші) · Натисніть, щоб грати під час друку',
  modeListenFootTip: 'Соло · Натисніть для гри під час друку',
  modeSeamlessLabel: '⌨️ Друк',
  modeSeamlessShort: 'Друк',
  modeSeamlessTip: 'Кожне натискання клавіші продовжує мелодію',
  modeSeamlessBarTip: 'Гра під час друку · Натисніть для соло без реакції на клавіші',
  modeSeamlessFootTip: 'Гра під час друку · Натисніть для соло',
  modeDuetLabel: '🎵 Дует',
  modeDuetShort: 'Дует',
  modeDuetTip: 'Кіт грає мелодію, а ваші натискання додають гармонії',
  modeDuetBarTip: 'Дует · Натисніть для соло без реакції на клавіші',
  modeDuetFootTip: 'Дует · Натисніть для соло',
  modeRhythmLabel: '🎮 Гра',
  modeRhythmShort: 'Гра',
  modeRhythmTip: 'Ритмічна гра на 4, 2 або 6 клавіш із можливістю зберегти постер із результатом',
  modeRhythmBarTip: 'Вийти з ритмічної гри й слухати соло',
  modeRhythmFootTip: 'Ритмічна гра · Натисніть для соло',
  modeFreeLabel: '🎹 Вільно',
  modeFreeShort: 'Вільно',
  modeFreeTip: "Грайте на екрані або на клавіатурі (A–L, ; та ' / низькі ноти Z–M)",
  modeFreeBarTip: 'Вільна гра · Натисніть для соло',
  modeFreeFootTip: 'Вільна гра · Натисніть для соло',

  dragPianoTip: 'Перетягнути піаніно',
  openRepertoireTip: 'Відкрити репертуар і налаштування піаніно',
  playPauseTip: 'Грати / Пауза',
  nextPieceTip: 'Наступний твір',
  exitPianoTip: 'Вийти із зали',
  rhythmBtnLabel: 'Грати',
  rhythmBtnEnterTip: 'Почати ритмічну гру',
  rhythmBtnExitTip: 'Вийти з ритмічної гри',
  rhythmTipText: '✨ Ритмічна гра',
  rhythmTipHover: 'Спробуйте ритмічну гру',
  dismissTip: 'Сховати підказку',
  camHall: '🎥 Зала',
  camFront: '🎥 Спереду',
  camTop: '🎥 Згори',
  camRhythm: '🎥 Ритм',
  camNameHall: 'Зала',
  camNameFront: 'Спереду',
  camNameTop: 'Згори',
  camNameRhythm: 'Ритм',
  camSwitchTip: 'Змінити ракурс ({cam}) · Тягніть лівою кнопкою, щоб рухати вікно, або з Shift, щоб обертати камеру',
  orbitOn: '🔄 Обертання увімк.',
  orbitOff: '🔄 Обертання вимк.',
  orbitShort: '🔄 Обертання',
  orbitTip: 'Вимкнено: перетягування рухає вікно. Увімкнено: обертає 3D-камеру',
  attireWhiteTie: '🎩 Фрак',
  attireWhiteTux: '🤍 Білий смокінг',
  attireCravat: '🎀 Краватка',
  attireNone: '🐾 Без одягу',
  attireWhiteTieShort: '🎩 Фрак',
  attireWhiteTuxShort: '🤍 Смокінг',
  attireCravatShort: '🎀 Краватка',
  attireNoneShort: '🐾 Без одягу',
  finishEbony: '🖤 Чорне дерево',
  finishWalnut: '🤎 Горіх',
  finishEbonyShort: '🖤 Чорне',
  finishWalnutShort: '🤎 Горіх',
  nowPlayingTip: 'Зараз грає: {title} (натисніть, щоб знайти у списку)',
  freeDeckTitle: '🎹 Вільна гра',
  freeDeckDefaultNote: "Основні A–L, ; та ' · Низькі Z–M",
  freeKeysOn: '⌨️ Клавіші',
  freeClickOnly: '🖱️ Лише миша',
  freeKeysOnTip: "Гра на клавіатурі (A–L, ; та ') · Натисніть, щоб грати лише мишею",
  freeClickOnlyTip: 'Лише миша · Натисніть для гри на клавіатурі',
  freeShow: 'Показати',
  freeHide: 'Сховати',

  lane2kChip: '2K',
  lane2kLabel: '2K Прокрутка',
  laneFallLabel: '{lanes}K Падіння',
  lane4kTip: '4K Зоряний водоспад',
  lane2kTip: '2K Рухомий нотний стан',
  lane6kTip: '6K Експерт (SDF JKL)',
  kmDfjk: '⌨️ DFJK',
  kmQwer: '🤚 QWER',
  kmWasd: '🎮 WASD/Стрілки',
  kmArrowsCompact: 'WASD/Стрілки',
  kmSwitchTip: 'Змінити клавіші ({keymap})',
  diffEasy: '🌸 Легко',
  diffHalfbeat: '⚡ Пів такту',
  diffNormal: '🎹 Стандарт',
  diffMaster: '🔥 Майстер',
  diffEasyShort: '🌸 Легко',
  diffHalfbeatShort: '⚡ ½',
  diffNormalShort: '🎹 Станд.',
  diffMasterShort: '🔥 Профі',
  diffTip: 'Складність: {diff}',
  clipHighlight: '⏱ Уривок',
  clipFull: '🎼 Увесь твір',
  clipHighlightShort: '⏱ Уривок',
  clipFullShort: '🎼 Увесь',
  clipTagHighlight: 'Уривок',
  clipTagFull: 'Увесь',
  clipHighlightTip: 'Уривок ({cur}) · Натисніть для повної версії ({full})',
  clipShortAlreadyTip: 'Короткий твір ({cur}), уже повна версія',
  clipFullTip: 'Увесь твір ({full}) · Натисніть для уривка',
  assistLabel: '🛡️ Допомога',
  assistShort: '🛡️ Захист',
  assistTip: 'Кіт зіграє пропущені ноти',
  restartTrackTip: 'Грати спочатку',
  judgeChord: 'Акорд',
  judgeHold: 'Тримай',
  judgeHoldClear: 'Утримано',
  judgeCatAssist: 'Кіт допоміг',
  orbChordGlyph: '2×',
  hudBlue: 'Синя',
  hudGold: 'Золота',
  hudTapOrPress: '◀ Торкніться Л/П або натисніть {keys}',
  hudLeftHand: 'Ліва',
  hudRightHand: 'Права',
  hudTapBlueGold: 'Торкніться синьої / золотої',
  hudPortraitTouchPrompt: '{diff} · Торкайтеся синьої та золотої кнопок унизу',
  hudPortraitKeyPrompt: '{diff} · Синя {left}  |  Золота {right}',
  hudPaused2k: '⏸ Пауза · Пробіл або {keys}, щоб продовжити',
  hudPausedTouch: '⏸ Пауза · Торкніться будь-якої доріжки, щоб продовжити',
  hudPausedKeys: '⏸ Пауза · Пробіл або клавіша доріжки, щоб продовжити',

  histPlays: 'Ігор',
  histTopGrade: 'Найкраща оцінка',
  histAvgAcc: 'Сер. точність',
  histFc: 'Повне комбо',
  histAll: 'Усі',
  histThisSong: 'Цей твір',
  histBests: '🏆 Рекорди',
  histClear: 'Очистити',
  histConfirmClear: 'Підтвердити?',
  histEmptyFilter: 'За цим фільтром записів немає',
  histEmptyAll: 'Записів ще немає. Спробуйте 🎮 ритмічну гру! Для незавершених спроб зберігається лише статистика без зображень.',
  histEmptyInline: 'У ритмічній грі ще немає результатів!',
  histRowTip: 'Відкрити картку результату або постер',
  histBestBadge: '🏆 Рекорд',
  histDelTip: 'Видалити цей запис',
  histUnfinished: '⏸ {pct}%',
  histScoreUnit: '',
  histToday: 'Сьогодні о {hm}',
  histYesterday: 'Учора о {hm}',
  histLoading: 'Завантаження…',
  histInlineBtn: '🏆 Бали',
  histInlineTip: 'Історія ритмічної гри й постери',

  resultEyebrow: '🎹 Піаніно Little Friends · Результат виступу',
  resultCloseTip: 'Закрити результат',
  resultShotAlt: 'Фото кота за піаніно',
  resultStage2d: '2D-піаніно',
  resultStage3d: '3D-рояль',
  resultStage2dPoster: '2D-зала з піаніно',
  resultStage3dPoster: '3D-концертна зала',
  resultAccLabel: 'ТОЧНІСТЬ',
  resultScoreLabel: 'БАЛИ',
  resultComboLabel: 'МАКС. КОМБО',
  resultPosterFooter: 'Little Friends · Котяче піаніно на робочому столі',
  resultUntitled: 'Без назви',
  resultFilenamePrefix: 'Результат',
  resultFirstClear: '🎉 Перший успішний виступ! Збережено в історії',
  resultNewBest: '🏆 Новий рекорд! Попередній: {score}',
  resultPrevBest: 'Рекорд: {score} · Збережено в історії',
  resultUnfinishedRibbon: '⏸ Не завершено ({pct}%)',
  resultPersonalBest: '🏆 Особистий рекорд',
  resultRendering: '⏳ Створення…',
  resultSavePoster: '💾 Зберегти вертикальний постер 9:16',
  resultSavedDesktop: '✓ Збережено на робочому столі: {filename}',
  resultExported: '✓ Експортовано: {filename}',
  resultSaveFailed: 'Не вдалося зберегти',
  resultCopy: '📋 Копіювати',
  resultCopyTip: 'Копіювати HD-постер у буфер обміну',
  resultCopied: '✓ Постер скопійовано або надіслано!',
  resultCopyFailed: 'Не вдалося скопіювати. Скористайтеся кнопкою збереження',
  resultPosterBtn: '🖼 Постер',
  resultPosterTip: 'Переглянути HD-постер із результатом',
  resultPosterBack: 'Натисніть будь-де, щоб повернутися',
  resultPosterAlt: 'Постер із результатом',
  resultPlayAgain: '🎮 Зіграти ще',
  resultReplay: '🔁 Повтор',
  resultNextPiece: '⏭ Наступний твір',
  resultNotInLibrary: 'Цього твору вже немає у вашій бібліотеці',
  posterPngOnlyErr: 'Підтримуються лише зображення PNG',

  tileUnsupported: 'Сторонні образи не підтримуються',
  tilePlaying: 'Грає · {title}',
  tilePlayingExit: 'Грає · Натисніть для виходу',
  tileSubDefault: 'Концертне піаніно 2D / 3D',
};

export const PIANO_UI_CATALOGS: Record<PianoLocale, PianoUiMessages> = {
  'en-US': EN_US,
  'uk-UA': UK_UA,
};

export function pt(
  key: PianoUiKey,
  locale?: string | null,
  vars?: Record<string, string | number>,
): string {
  const raw = PIANO_UI_CATALOGS[resolvePianoLocale(locale)][key];
  if (!vars) return raw;
  let out = raw;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
  }
  return out;
}

export function getLocalizedCategoryLabel(
  cat: PianoScoreCategory | 'all' | 'custom',
  locale?: string | null,
  customCount?: number,
): string {
  switch (cat) {
    case 'all':
      return pt('catAll', locale);
    case 'classical':
      return pt('catClassical', locale);
    case 'jay':
      return pt('catJay', locale);
    case 'beyond':
      return pt('catBeyond', locale);
    case 'douyin':
      return pt('catDouyin', locale);
    case 'cpop':
      return pt('catCpop', locale);
    case 'anime':
      return pt('catAnime', locale);
    case 'virtuoso':
      return pt('catVirtuoso', locale);
    case 'custom':
      return typeof customCount === 'number'
        ? pt('catCustomCount', locale, { count: customCount })
        : pt('catCustom', locale);
  }
}

export function formatPianoHistoryTime(ms: number, locale?: string | null): string {
  const d = new Date(ms);
  if (!Number.isFinite(d.getTime())) return '';
  const now = new Date();
  const pad = (n: number) => (n < 10 ? `0${n}` : String(n));
  const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const dayMs = 86_400_000;
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  if (ms >= startToday) return pt('histToday', locale, { hm });
  if (ms >= startToday - dayMs) return pt('histYesterday', locale, { hm });
  if (resolvePianoLocale(locale) === 'uk-UA') {
    const date = `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;
    return d.getFullYear() === now.getFullYear() ? `${date} ${hm}` : `${date}.${d.getFullYear()}`;
  }
  if (d.getFullYear() === now.getFullYear()) return `${d.getMonth() + 1}/${d.getDate()} ${hm}`;
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}
