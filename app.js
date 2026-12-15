/* ==========================================================================
   CodeQuest — Kids Visual Coding Studio (Grades 3 to 8)
   Pure Vanilla JavaScript (ES6+) · Zero External Dependencies · Offline-First
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. CONSTANTS & STORAGE SCHEMA (localStorage key: kids_coding_users_db)
     ======================================================================== */
  const DB_KEY = 'kids_coding_users_db';
  const LANG_KEY = 'codequest_lang';
  const STEP_DELAY_MS = 480;
  const MAX_EXECUTION_STEPS = 120;

  /* ========================================================================
     2. BILINGUAL UI STRINGS (English + Tamil)
     ======================================================================== */
  const I18N = {
    en: {
      navMap: 'Level Map',
      navTrack1: 'Junior Explorer',
      navTrack2: 'Code Master',
      navBonus: 'Bonus Arena',
      navCert: 'Certificate',
      switchStudent: 'Switch Student',
      saveBackup: 'Save Backup (.json)',
      saveBackupShort: 'Save Backup',
      loadBackup: 'Load Backup',
      eyebrow: 'Grades 3–8 · 16 Interactive Missions · Live Pseudo-Code · Works Offline',
      heroTitle: 'Learn to think like a programmer, one block at a time.',
      heroSubtitle:
        'Snap visual coding blocks, watch real-time pseudo-code come alive, hunt down bugs in the Bonus Arena, and earn your Junior Programmer Certificate.',
      track1Title: 'Junior Explorer',
      track1Desc: 'Grades 3–5 · Tasks 1–6 · Sequences, Repeat Loops & If Conditions',
      track2Title: 'Code Master',
      track2Desc: 'Grades 6–8 · Tasks 7–12 · Variables, If-Else, For Loops & Capstone',
      track3Title: 'Advance & Bonus Arena',
      track3Desc: 'Bonus Tasks 13–16 · Bug Hunter Debugging, Combos & Boss Challenge',
      continueLearning: 'Continue Learning',
      savedProfiles: (n) => `${n} saved ${n === 1 ? 'profile' : 'profiles'}`,
      quickPlaceholder: 'Type your name to resume saved progress...',
      resumeBtn: 'Resume',
      emptyProfiles: 'No saved students on this device yet. Create your first profile on the right to begin!',
      startAdventure: 'Start a New Adventure',
      registerSub:
        'Create your student profile to automatically save every completed level and earned star on this device.',
      studentName: 'Student Name',
      gradeLabel: 'Grade',
      chooseAvatar: 'Choose Your Avatar',
      createBegin: 'Create Profile & Begin',
      gradeHintTrack1: 'Starts in Track 1 (Tasks 1–6). Complete Track 1 or 2 to unlock the Bonus Arena.',
      gradeHintTrack2: 'Starts in Track 2 (Tasks 7–12) with Track 1 also unlocked for warm-up anytime.',
      errNameRequired: 'Please enter your name to start.',
      errProfileNotFound: 'No saved profile matched that name. Create a new profile on the right!',
      welcomeBack: (name) => `Welcome back, ${name}!`,
      mapProgress: (grade, done, stars, bonusStars) =>
        `Grade ${grade} · ${done} of 16 Tasks Completed · ${stars} / 36 Core ★ · ${bonusStars} / 12 Bonus ★`,
      filterAll: 'All 16',
      filterT1: 'Track 1 (1–6)',
      filterT2: 'Track 2 (7–12)',
      filterBonus: 'Bonus (13–16)',
      nextMission: (id, title) => `Next Mission: Task ${id} — ${title}`,
      allCompleteLabel: 'All 16 Missions Completed! View your Certificate & Bonus Badge.',
      playNextTask: 'Play Next Task',
      viewCertificate: 'View Certificate',
      zone1Kicker: 'Track 1 · Grades 3–5 · Mouse Block Snapping',
      zone1Title: 'Zone 1: Junior Explorer',
      zone2Kicker: 'Track 2 · Grades 6–8 · Variables, Loops & Logic',
      zone2Title: 'Zone 2: Code Master',
      zone3Kicker: 'Track 3 · Bonus & Boss Challenges · Debugging & Logic Combos',
      zone3Title: 'Zone 3: Advance & Bonus Arena',
      zoneStats: (done) => `${done} / 6 Completed`,
      zoneBonusStats: (done, stars) => `${done} / 4 Completed · ${stars} / 12 ★`,
      unlockBonusEarly: 'Unlock Bonus Arena',
      bonusUnlockedToast: 'Advance & Bonus Arena unlocked! Start with Task 13: Bug Hunter.',
      lockedMsg: (prev) => `Complete Task ${prev} first to unlock this level!`,
      lockedBonusMsg: 'Complete Task 6 (Track 1) or Task 12 (Track 2) — or click "Unlock Bonus Arena" to jump in!',
      backToMap: '← Back to Map',
      prevBtn: 'Prev',
      nextBtn: 'Next',
      blocksPar: (used, target) => `Blocks: ${used} · Target: ${target}`,
      storyHeading: 'Mission Story',
      goalHeading: 'Your Goal',
      checklistHeading: 'Mission Checklist',
      outcomeHeading: 'What You Will Learn',
      showHint: 'Show Step-by-Step Hint',
      hideHint: 'Hide Hint',
      toolboxTitle: 'Blocks',
      toolboxTip: 'Drag or click',
      canvasTitle: 'Your Program',
      resetCode: 'Reset Code',
      clearAllCode: 'Clear All',
      resetBuggyCode: 'Reset Buggy Code',
      pseudoTitle: 'Live Pseudo-Code',
      showCode: 'Show Code',
      hideCode: 'Hide Code',
      copyCode: 'Copy Code',
      codeCopied: 'Pseudo-code copied to clipboard!',
      pseudoEmpty: '// Snap blocks above to generate live pseudo-code...',
      pseudoLinesCount: (n) => `${n} ${n === 1 ? 'line' : 'lines'}`,
      stageTitle: 'Live Stage',
      resetStage: '↺ Reset Stage',
      runCode: '▶ Run Code',
      stopCode: '■ Stop',
      consoleLabel: 'Message Box Output',
      consoleEmpty: 'Click "Run Code" to see messages appear here.',
      msgCount: (n) => `${n} ${n === 1 ? 'message' : 'messages'}`,
      varsHeading: 'Memory Variables',
      emptyWorkspace: 'Drag blocks from the left (or click them) to assemble your program here.',
      dropInside: 'Drop blocks inside here',
      guideTitle: 'Guided Blueprint (Snap these blocks in order):',
      victoryTitle: 'Mission Complete!',
      victoryTrack1: 'Track 1 Complete! Code Master & Bonus Arena Unlocked!',
      victoryFinale: 'Core Course Mastered! Bonus Arena & Certificate Ready!',
      victoryBonus: 'Bonus Challenge Cleared! Gold Stars Awarded!',
      victoryGrandBoss: 'Grand Master Boss Defeated! Gold Bonus Champion Unlocked!',
      replayTask: 'Replay Task',
      nextTaskBtn: 'Next Task →',
      openCertBtn: 'Open Certificate →',
      practiceModeLabel: 'Practice Mode (Unlock All 16 Tasks)',
      downloadCert: 'Download Certificate (.svg)',
      printCert: 'Print / Save Certificate',
      sumCompleted: 'Tasks Completed',
      sumStars: 'Total Stars Earned',
      sumTrack1: 'Track 1 · Junior Explorer',
      sumTrack2: 'Track 2 · Code Master',
      sumBonus: 'Track 3 · Bonus Arena',
      certSubtitle: 'Certificate of Achievement',
      certTitle: 'Junior Programmer Certificate',
      certPresented: 'This certificate is proudly presented to',
      certDesc:
        'For successfully completing the CodeQuest interactive visual programming curriculum covering sequencing, loops, conditionals, variables, debugging, and algorithmic thinking.',
      certGrade: 'Grade',
      certStars: 'Stars Earned',
      certDate: 'Date',
      certSigRole: 'Visual Programming Track (Grades 3–8)',
      certVerified: 'Verified Local Progress',
      bonusBadgeText: (stars, cleared) =>
        cleared >= 4
          ? `Grand Bonus Champion Badge · ${stars} / 12 Bonus Stars`
          : `Bonus Champion Badge · ${stars} / 12 Bonus Stars`,
      replayT1: 'Replay Track 1 (Tasks 1–6)',
      replayT2: 'Replay Track 2 (Tasks 7–12)',
      replayBonus: 'Play Bonus Arena (Tasks 13–16)',
      backupSaved: 'Backup file downloaded (.json). Keep it safe to restore anytime!',
      backupLoaded: (count) => `Backup restored successfully (${count} student ${count === 1 ? 'profile' : 'profiles'}).`,
      backupError: 'Could not read that backup file. Please select a valid CodeQuest JSON backup.',
      catLabels: {
        event: 'Events',
        action: 'Actions',
        control: 'Control Loops',
        logic: 'Decisions',
        variable: 'Variables'
      },
      errNoStartTitle: 'Missing Start Block',
      errNoStartBody: 'Every program begins with a Start block at the top. Drag "Start" first!',
      errWallTitle: 'Bumped Into a Boundary',
      errWallBody: 'Your explorer stepped off the path. Check your turns and step count, then try again!',
      errRockTitle: 'Blocked by a Boulder',
      errRockBody: 'Ouch! A rock is blocking the path. Use "If Path Blocked Then Jump Over" before moving forward.',
      errLaserTitle: 'Blocked by a Laser Barrier',
      errLaserBody: 'Zap! A laser barrier blocks the path straight ahead. Check the turn direction inside your If [Laser Ahead] block!',
      errLoopLimit: 'Loop ran too many steps! Check your Repeat or For loop number.'
    },
    ta: {
      navMap: 'நிலை வரைபடம்',
      navTrack1: 'ஜூனியர் எக்ஸ்ப்ளோரர்',
      navTrack2: 'கோட் மாஸ்டர்',
      navBonus: 'போனஸ் அரங்கம்',
      navCert: 'சான்றிதழ்',
      switchStudent: 'மாணவரை மாற்று',
      saveBackup: 'பேக்கப் சேமி (.json)',
      saveBackupShort: 'பேக்கப் சேமி',
      loadBackup: 'பேக்கப் ஏற்று',
      eyebrow: '3 முதல் 8 ஆம் வகுப்பு · 16 பயிற்சிகள் · நேரடி சூடோ-கோட் · ஆஃப்லைனில் இயங்கும்',
      heroTitle: 'ஒவ்வொரு பிளாக்காக சேர்த்து கோடிங் சிந்தனையைக் கற்றுக்கொள்வோம்.',
      heroSubtitle:
        'கோடிங் பிளாக்குகளை இணைத்து, நேரடி சூடோ-கோட் உருவாவதைப் பார்த்து, போனஸ் பிழைகளைத் திருத்தி ஜூனியர் புரோகிராமர் சான்றிதழைப் பெறுங்கள்.',
      track1Title: 'ஜூனியர் எக்ஸ்ப்ளோரர்',
      track1Desc: '3–5 ஆம் வகுப்பு · பணிகள் 1–6 · வரிசைமுறை, லூப்கள் & If நிபந்தனை',
      track2Title: 'கோட் மாஸ்டர்',
      track2Desc: '6–8 ஆம் வகுப்பு · பணிகள் 7–12 · வேரியபிள், If-Else, For லூப் & இறுதிப் பணி',
      track3Title: 'சிறப்பு & போனஸ் அரங்கம்',
      track3Desc: 'போனஸ் பணிகள் 13–16 · பிழை வேட்டை, லாஜிக் காம்போ & பாஸ் சவால்',
      continueLearning: 'தொடர்ந்து கற்கவும்',
      savedProfiles: (n) => `${n} சேமிக்கப்பட்ட சுயவிவரங்கள்`,
      quickPlaceholder: 'உங்கள் பெயரை தட்டச்சு செய்து தொடரவும்...',
      resumeBtn: 'தொடர்',
      emptyProfiles: 'இன்னும் மாணவர் சுயவிவரம் இல்லை. வலதுபுறத்தில் புதிய சுயவிவரத்தை உருவாக்கவும்!',
      startAdventure: 'புதிய பயணத்தைத் தொடங்கு',
      registerSub:
        'உங்கள் முன்னேற்றமும் நட்சத்திரங்களும் இந்தக் கணினியில் தானாகச் சேமிக்கப்படும்.',
      studentName: 'மாணவர் பெயர்',
      gradeLabel: 'வகுப்பு',
      chooseAvatar: 'உங்கள் அவதாரைத் தேர்ந்தெடுக்கவும்',
      createBegin: 'சுயவிவரம் உருவாக்கித் தொடங்கு',
      gradeHintTrack1: 'டிராக் 1 (பணிகள் 1–6) இல் தொடங்கும். டிராக் 1 அல்லது 2 முடித்ததும் போனஸ் அரங்கம் திறக்கும்.',
      gradeHintTrack2: 'டிராக் 2 (பணிகள் 7–12) இல் தொடங்கும். பயிற்சிக்காக டிராக் 1-உம் திறந்திருக்கும்.',
      errNameRequired: 'தொடங்குவதற்கு உங்கள் பெயரை உள்ளிடவும்.',
      errProfileNotFound: 'இந்தப் பெயரில் சுயவிவரம் இல்லை. வலதுபுறத்தில் புதிதாக உருவாக்கவும்!',
      welcomeBack: (name) => `மீண்டும் வருக, ${name}!`,
      mapProgress: (grade, done, stars, bonusStars) =>
        `${grade} ஆம் வகுப்பு · 16 இல் ${done} பணிகள் முடிந்தன · ${stars} / 36 ★ · ${bonusStars} / 12 போனஸ் ★`,
      filterAll: 'அனைத்தும் (16)',
      filterT1: 'டிராக் 1 (1–6)',
      filterT2: 'டிராக் 2 (7–12)',
      filterBonus: 'போனஸ் (13–16)',
      nextMission: (id, title) => `அடுத்த பணி: பணி ${id} — ${title}`,
      allCompleteLabel: '16 பணிகளும் முடிந்தன! உங்கள் சான்றிதழ் & போனஸ் பதக்கத்தைப் பாருங்கள்.',
      playNextTask: 'அடுத்த பணியைத் தொடங்கு',
      viewCertificate: 'சான்றிதழைப் பார்',
      zone1Kicker: 'டிராக் 1 · 3–5 ஆம் வகுப்பு · மவுஸ் பிளாக் இணைப்பு',
      zone1Title: 'பகுதி 1: ஜூனியர் எக்ஸ்ப்ளோரர்',
      zone2Kicker: 'டிராக் 2 · 6–8 ஆம் வகுப்பு · வேரியபிள், லூப் & லாஜிக்',
      zone2Title: 'பகுதி 2: கோட் மாஸ்டர்',
      zone3Kicker: 'டிராக் 3 · போனஸ் & பாஸ் சவால்கள் · பிழை திருத்தம் & காம்போ',
      zone3Title: 'பகுதி 3: சிறப்பு & போனஸ் அரங்கம்',
      zoneStats: (done) => `${done} / 6 முடிந்தது`,
      zoneBonusStats: (done, stars) => `${done} / 4 முடிந்தது · ${stars} / 12 ★`,
      unlockBonusEarly: 'போனஸ் அரங்கத்தைத் திற',
      bonusUnlockedToast: 'போனஸ் அரங்கம் திறக்கப்பட்டது! பணி 13: பிழை வேட்டையைத் தொடங்குங்கள்.',
      lockedMsg: (prev) => `இந்த நிலையைத் திறக்க முதலில் பணி ${prev}-ஐ முடிக்கவும்!`,
      lockedBonusMsg: 'போனஸ் அரங்கத்தைத் திறக்க பணி 6 அல்லது 12-ஐ முடிக்கவும், அல்லது "போனஸ் அரங்கத்தைத் திற" என்பதை அழுத்தவும்!',
      backToMap: '← வரைபடத்திற்குத் திரும்பு',
      prevBtn: 'முந்தைய',
      nextBtn: 'அடுத்த',
      blocksPar: (used, target) => `பிளாக்குகள்: ${used} · இலக்கு: ${target}`,
      storyHeading: 'பணியின் கதை',
      goalHeading: 'உங்கள் இலக்கு',
      checklistHeading: 'பணி சரிபார்ப்புப் பட்டியல்',
      outcomeHeading: 'நீங்கள் கற்றுக்கொள்வது',
      showHint: 'படிப்படியான குறிப்பைக் காட்டு',
      hideHint: 'குறிப்பை மறை',
      toolboxTitle: 'பிளாக்குகள்',
      toolboxTip: 'இழுக்கவும் அல்லது கிளிக் செய்க',
      canvasTitle: 'உங்கள் புரோகிராம்',
      resetCode: 'கோடை அழி',
      clearAllCode: 'அனைத்தையும் அழி',
      resetBuggyCode: 'பிழை கோடை மீட்டமை',
      pseudoTitle: 'நேரடி சூடோ-கோட்',
      showCode: 'கோடை காட்டு',
      hideCode: 'கோடை மறை',
      copyCode: 'நகலெடு',
      codeCopied: 'சூடோ-கோட் நகலெடுக்கப்பட்டது!',
      pseudoEmpty: '// நேரடி சூடோ-கோட் உருவாக மேலே பிளாக்குகளை இணைக்கவும்...',
      pseudoLinesCount: (n) => `${n} வரிகள்`,
      stageTitle: 'நேரடி மேடை',
      resetStage: '↺ மேடையை மீட்டமை',
      runCode: '▶ கோடை இயக்கு',
      stopCode: '■ நிறுத்து',
      consoleLabel: 'செய்திப் பெட்டி வெளியீடு',
      consoleEmpty: 'செய்திகளைப் பார்க்க "கோடை இயக்கு" என்பதை கிளிக் செய்யவும்.',
      msgCount: (n) => `${n} செய்திகள்`,
      varsHeading: 'நினைவக வேரியபிள்கள்',
      emptyWorkspace: 'இடதுபுறத்தில் உள்ள பிளாக்குகளை இங்கே இழுத்து (அல்லது கிளிக் செய்து) இணைக்கவும்.',
      dropInside: 'பிளாக்குகளை உள்ளே இடவும்',
      guideTitle: 'வழிகாட்டி அமைப்பு (இந்த வரிசையில் இணைக்கவும்):',
      victoryTitle: 'பணி வெற்றிகரமாக முடிந்தது!',
      victoryTrack1: 'டிராக் 1 முடிந்தது! கோட் மாஸ்டர் & போனஸ் அரங்கம் திறந்தது!',
      victoryFinale: 'அனைத்தும் முடிந்தது! போனஸ் அரங்கம் & சான்றிதழ் தயார்!',
      victoryBonus: 'போனஸ் சவால் முடிந்தது! தங்க நட்சத்திரங்கள் பெற்றீர்கள்!',
      victoryGrandBoss: 'கிராண்ட் மாஸ்டர் பாஸ் வெற்றி! போனஸ் சாம்பியன் பதக்கம் திறந்தது!',
      replayTask: 'மீண்டும் விளையாடு',
      nextTaskBtn: 'அடுத்த பணி →',
      openCertBtn: 'சான்றிதழைத் திற →',
      practiceModeLabel: 'பயிற்சி முறை (அனைத்து 16 பணிகளையும் திற)',
      downloadCert: 'சான்றிதழைப் பதிவிறக்கு (.svg)',
      printCert: 'சான்றிதழை அச்சிடு / சேமி',
      sumCompleted: 'முடித்த பணிகள்',
      sumStars: 'மொத்த நட்சத்திரங்கள்',
      sumTrack1: 'டிராக் 1 · ஜூனியர் எக்ஸ்ப்ளோரர்',
      sumTrack2: 'டிராக் 2 · கோட் மாஸ்டர்',
      sumBonus: 'டிராக் 3 · போனஸ் அரங்கம்',
      certSubtitle: 'சாதனைச் சான்றிதழ்',
      certTitle: 'ஜூனியர் புரோகிராமர் சான்றிதழ்',
      certPresented: 'இந்தச் சான்றிதழ் பெருமையுடன் வழங்கப்படுபவர்',
      certDesc:
        'வரிசைமுறை, லூப்கள், நிபந்தனைகள், வேரியபிள்கள், பிழை திருத்தம் மற்றும் கணினி சிந்தனை ஆகியவற்றை உள்ளடக்கிய CodeQuest காட்சி நிரலாக்கப் பாடத்திட்டத்தை வெற்றிகரமாக முடித்தமைக்காக வழங்கப்படுகிறது.',
      certGrade: 'வகுப்பு',
      certStars: 'பெற்ற நட்சத்திரங்கள்',
      certDate: 'தேதி',
      certSigRole: 'காட்சி நிரலாக்கப் பிரிவு (3–8 ஆம் வகுப்பு)',
      certVerified: 'சரிபார்க்கப்பட்ட உள்ளூர் முன்னேற்றம்',
      bonusBadgeText: (stars, cleared) =>
        cleared >= 4
          ? `கிராண்ட் போனஸ் சாம்பியன் பதக்கம் · ${stars} / 12 போனஸ் ★`
          : `போனஸ் சாம்பியன் பதக்கம் · ${stars} / 12 போனஸ் ★`,
      replayT1: 'டிராக் 1-ஐ மீண்டும் செய் (1–6)',
      replayT2: 'டிராக் 2-ஐ மீண்டும் செய் (7–12)',
      replayBonus: 'போனஸ் அரங்கம் விளையாடு (13–16)',
      backupSaved: 'பேக்கப் கோப்பு (.json) பதிவிறக்கப்பட்டது!',
      backupLoaded: (count) => `பேக்கப் வெற்றிகரமாக மீட்டெடுக்கப்பட்டது (${count} சுயவிவரங்கள்).`,
      backupError: 'இந்தக் கோப்பைப் படிக்க முடியவில்லை. சரியான CodeQuest JSON பேக்கப்பைத் தேர்ந்தெடுக்கவும்.',
      catLabels: {
        event: 'தொடக்கம்',
        action: 'செயல்கள்',
        control: 'லூப்கள்',
        logic: 'முடிவுகள்',
        variable: 'வேரியபிள்கள்'
      },
      errNoStartTitle: 'Start பிளாக் இல்லை',
      errNoStartBody: 'ஒவ்வொரு புரோகிராமும் "Start" பிளாக்கில் தொடங்க வேண்டும். முதலில் அதை இணைக்கவும்!',
      errWallTitle: 'பாதையை விட்டு விலகிவிட்டது',
      errWallBody: 'உங்கள் கதாபாத்திரம் பாதையைத் தாண்டிச் சென்றது. படிகளையும் திருப்பங்களையும் சரிபார்த்து மீண்டும் முயற்சிக்கவும்!',
      errRockTitle: 'பாறை தடுக்கிறது',
      errRockBody: 'பாதையில் பாறை உள்ளது! நகர்வதற்கு முன் "If Path Blocked Then Jump Over" பிளாக்கைப் பயன்படுத்தவும்.',
      errLaserTitle: 'லேசர் தடை உள்ளது',
      errLaserBody: 'நேராக லேசர் தடை உள்ளது! உங்கள் If [Laser Ahead] பிளாக்கில் உள்ள திருப்பத் திசையைச் சரிபார்க்கவும்!',
      errLoopLimit: 'லூப் மிக அதிக முறை இயங்கியது! உங்கள் லூப் எண்ணைச் சரிபார்க்கவும்.'
    }
  };

  /* ========================================================================
     3. CUSTOM INLINE SVG AVATARS & STAGE ARTWORK (100% OFFLINE)
     ======================================================================== */
  const AVATARS = [
    {
      id: 'astronaut',
      label: { en: 'Astronaut', ta: 'விண்வெளி வீரர்' },
      svg: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#DBEAFE"/>
        <circle cx="32" cy="34" r="18" fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
        <rect x="20" y="25" width="24" height="15" rx="7" fill="#1E3A8A"/>
        <circle cx="27" cy="32" r="2.2" fill="#38BDF8"/>
        <circle cx="37" cy="32" r="2.2" fill="#38BDF8"/>
        <path d="M28 36c2.2 1.8 5.8 1.8 8 0" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" fill="none"/>
        <circle cx="32" cy="11" r="3" fill="#F59E0B"/>
        <line x1="32" y1="14" x2="32" y2="17" stroke="#2563EB" stroke-width="2.5"/>
      </svg>`
    },
    {
      id: 'robot',
      label: { en: 'Byte Bot', ta: 'பைட் ரோபோ' },
      svg: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#D1FAE5"/>
        <rect x="16" y="20" width="32" height="26" rx="8" fill="#059669"/>
        <rect x="21" y="26" width="22" height="11" rx="4" fill="#064E3B"/>
        <circle cx="27" cy="31.5" r="2.5" fill="#FDE047"/>
        <circle cx="37" cy="31.5" r="2.5" fill="#FDE047"/>
        <rect x="26" y="40" width="12" height="2.5" rx="1.2" fill="#A7F3D0"/>
        <line x1="32" y1="13" x2="32" y2="20" stroke="#047857" stroke-width="3"/>
        <circle cx="32" cy="12" r="3.5" fill="#F59E0B"/>
      </svg>`
    },
    {
      id: 'owl',
      label: { en: 'Wise Owl', ta: 'ஆந்தை' },
      svg: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#FEF3C7"/>
        <ellipse cx="32" cy="36" rx="17" ry="16" fill="#B45309"/>
        <circle cx="25" cy="31" r="6.5" fill="#FFFFFF"/>
        <circle cx="39" cy="31" r="6.5" fill="#FFFFFF"/>
        <circle cx="25" cy="31" r="3" fill="#1E293B"/>
        <circle cx="39" cy="31" r="3" fill="#1E293B"/>
        <polygon points="32,35 28,40 36,40" fill="#F59E0B"/>
        <polygon points="18,22 24,25 20,29" fill="#92400E"/>
        <polygon points="46,22 40,25 44,29" fill="#92400E"/>
      </svg>`
    },
    {
      id: 'fox',
      label: { en: 'Swift Fox', ta: 'நரி' },
      svg: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#FFEDD5"/>
        <polygon points="16,18 27,25 18,32" fill="#EA580C"/>
        <polygon points="48,18 37,25 46,32" fill="#EA580C"/>
        <ellipse cx="32" cy="36" rx="16" ry="14" fill="#EA580C"/>
        <path d="M18 39c4-5 10-4 14 2 4-6 10-7 14-2-3 7-9 11-14 11s-11-4-14-11Z" fill="#FFFFFF"/>
        <circle cx="26" cy="33" r="2.4" fill="#1E293B"/>
        <circle cx="38" cy="33" r="2.4" fill="#1E293B"/>
        <circle cx="32" cy="40" r="2.6" fill="#1E293B"/>
      </svg>`
    },
    {
      id: 'explorer',
      label: { en: 'Scout', ta: 'ஆய்வாளர்' },
      svg: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#E0E7FF"/>
        <circle cx="32" cy="36" r="14" fill="#FDBA74"/>
        <path d="M15 28c2-9 32-9 34 0H15Z" fill="#4F46E5"/>
        <rect x="13" y="27" width="38" height="4" rx="2" fill="#3730A3"/>
        <circle cx="27" cy="36" r="2.2" fill="#1E293B"/>
        <circle cx="37" cy="36" r="2.2" fill="#1E293B"/>
        <path d="M27 42c2.5 2.5 7.5 2.5 10 0" stroke="#9A3412" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>`
    },
    {
      id: 'scientist',
      label: { en: 'Inventor', ta: 'அறிவியலாளர்' },
      svg: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#CCFBF1"/>
        <circle cx="32" cy="35" r="15" fill="#FDE68A"/>
        <rect x="19" y="29" width="11" height="8" rx="3" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
        <rect x="34" y="29" width="11" height="8" rx="3" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
        <line x1="30" y1="33" x2="34" y2="33" stroke="#0F766E" stroke-width="2.5"/>
        <circle cx="24.5" cy="33" r="2" fill="#0F172A"/>
        <circle cx="39.5" cy="33" r="2" fill="#0F172A"/>
        <path d="M27 43c2.5 2 7.5 2 10 0" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>`
    }
  ];

  function getAvatarSvg(avatarId) {
    const found = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
    return found.svg;
  }

  function starSvg(filled, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"
        fill="${filled ? '#F59E0B' : '#CBD5E1'}" stroke="${filled ? '#D97706' : '#94A3B8'}" stroke-width="1.2"/>
    </svg>`;
  }

  function lockSvg() {
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2.5" fill="#64748B"/>
      <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#64748B" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="12" cy="16" r="1.6" fill="#E2E8F0"/>
    </svg>`;
  }

  const ENTITY_SVGS = {
    star: `<svg viewBox="0 0 40 40" width="100%" height="100%"><path d="M20 4l4.8 9.7 10.7 1.6-7.8 7.6 1.8 10.7L20 28.5 10.5 33.6l1.8-10.7-7.8-7.6 10.7-1.6L20 4Z" fill="#FACC15" stroke="#D97706" stroke-width="2"/></svg>`,
    chest: `<svg viewBox="0 0 40 40" width="100%" height="100%"><rect x="6" y="13" width="28" height="20" rx="4" fill="#B45309" stroke="#78350F" stroke-width="2"/><path d="M6 19h28" stroke="#FCD34D" stroke-width="3"/><rect x="16" y="16" width="8" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" stroke-width="1.5"/></svg>`,
    rock: `<svg viewBox="0 0 40 40" width="100%" height="100%"><path d="M7 31l4-15 10-7 10 5 3 17H7Z" fill="#64748B" stroke="#334155" stroke-width="2"/><path d="M16 14l6 4-2 8" stroke="#94A3B8" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    apple: `<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="23" r="11" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/><path d="M20 12c0-4 3-6 5-6" stroke="#78350F" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="25" cy="11" rx="4.5" ry="2.5" fill="#22C55E"/></svg>`,
    crystal: `<svg viewBox="0 0 40 40" width="100%" height="100%"><polygon points="20,4 31,18 20,36 9,18" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/><polygon points="20,4 26,18 20,36 14,18" fill="#BAE6FD" opacity="0.65"/></svg>`,
    portal: `<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="15" fill="#4F46E5" stroke="#312E81" stroke-width="2.5"/><circle cx="20" cy="20" r="9.5" fill="#818CF8"/><circle cx="20" cy="20" r="4.5" fill="#E0E7FF"/></svg>`,
    vault_portal: `<svg viewBox="0 0 40 40" width="100%" height="100%"><rect x="5" y="6" width="30" height="28" rx="6" fill="#7C3AED" stroke="#D97706" stroke-width="2.5"/><circle cx="20" cy="20" r="8" fill="#FACC15" stroke="#B45309" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="#7C3AED"/></svg>`,
    laser: `<svg viewBox="0 0 40 40" width="100%" height="100%"><rect x="6" y="4" width="6" height="32" rx="2" fill="#334155"/><rect x="28" y="4" width="6" height="32" rx="2" fill="#334155"/><line x1="12" y1="12" x2="28" y2="12" stroke="#EF4444" stroke-width="3.5"/><line x1="12" y1="20" x2="28" y2="20" stroke="#F87171" stroke-width="3.5"/><line x1="12" y1="28" x2="28" y2="28" stroke="#EF4444" stroke-width="3.5"/></svg>`,
    gem: `<svg viewBox="0 0 40 40" width="100%" height="100%"><polygon points="12,8 28,8 35,17 20,35 5,17" fill="#A855F7" stroke="#6B21A8" stroke-width="2"/><polygon points="12,8 28,8 24,17 16,17" fill="#E9D5FF" opacity="0.75"/></svg>`,
    explorer: `<svg viewBox="0 0 44 44" width="100%" height="100%">
      <circle cx="22" cy="22" r="17" fill="#2563EB" stroke="#FFFFFF" stroke-width="3"/>
      <polygon points="34,22 17,13 21,22 17,31" fill="#FFFFFF"/>
    </svg>`
  };

  /* ========================================================================
     4. BLOCK DEFINITIONS (Toolbox & Workspace Metadata)
     ======================================================================== */
  const BLOCK_CATALOG = {
    start: {
      category: 'event',
      isContainer: false,
      label: { en: 'Start', ta: 'தொடங்கு (Start)' }
    },
    show_message: {
      category: 'action',
      isContainer: false,
      label: { en: 'Show Message Box', ta: 'செய்திப் பெட்டி காட்டு' }
    },
    move_forward: {
      category: 'action',
      isContainer: false,
      label: { en: 'Move Forward', ta: 'முன்னோக்கி நகர்' }
    },
    turn_right: {
      category: 'action',
      isContainer: false,
      label: { en: 'Turn Right', ta: 'வலதுபுறம் திரும்பு' }
    },
    turn_left: {
      category: 'action',
      isContainer: false,
      label: { en: 'Turn Left', ta: 'இடதுபுறம் திரும்பு' }
    },
    jump_over: {
      category: 'action',
      isContainer: false,
      label: { en: 'Jump Over', ta: 'தாண்டிச் செல்' }
    },
    collect_item: {
      category: 'action',
      isContainer: false,
      label: { en: 'Collect Item', ta: 'சேகரி' }
    },
    repeat: {
      category: 'control',
      isContainer: true,
      hasElse: false,
      label: { en: 'Repeat', ta: 'மீண்டும் செய்' }
    },
    for_loop: {
      category: 'control',
      isContainer: true,
      hasElse: false,
      label: { en: 'For i = 1 to', ta: 'For i = 1 முதல்' }
    },
    if_then: {
      category: 'logic',
      isContainer: true,
      hasElse: false,
      label: { en: 'If', ta: 'என்றால் (If)' }
    },
    if_else: {
      category: 'logic',
      isContainer: true,
      hasElse: true,
      label: { en: 'If', ta: 'என்றால் (If)' }
    },
    set_var: {
      category: 'variable',
      isContainer: false,
      label: { en: 'Set Variable', ta: 'வேரியபிள் அமை' }
    }
  };

  const CONDITION_LABELS = {
    path_blocked: { en: 'Path Blocked', ta: 'பாதை தடைபட்டுள்ளது' },
    laser_ahead: { en: 'Laser Ahead', ta: 'முன்னால் லேசர் உள்ளது' },
    apple_here: { en: 'Apple Here', ta: 'இங்கே ஆப்பிள் உள்ளது' },
    crystal_here: { en: 'Crystal Here', ta: 'இங்கே படிகம் உள்ளது' },
    gem_here: { en: 'Gem Here', ta: 'இங்கே ரத்தினம் உள்ளது' },
    score_gt_10: { en: 'score > 10', ta: 'score > 10' },
    pin_eq_2026: { en: 'inputPIN == "2026"', ta: 'inputPIN == "2026"' },
    code_eq_999: { en: 'code == "999"', ta: 'code == "999"' }
  };

  const CONDITION_CODE_EXPR = {
    path_blocked: 'pathBlocked',
    laser_ahead: 'laserAhead',
    apple_here: 'appleHere',
    crystal_here: 'crystalHere',
    gem_here: 'gemHere',
    score_gt_10: 'score > 10',
    pin_eq_2026: 'inputPIN == "2026"',
    code_eq_999: 'code == "999"'
  };

  /* ========================================================================
     5. COMPLETE 16-LEVEL CURRICULUM DATA (COURSE_DATA v1.1)
     Track 1 (1–6), Track 2 (7–12), Track 3 Advance & Bonus Arena (13–16)
     ======================================================================== */
  const COURSE_DATA = {
    version: '1.1',
    tracks: {
      track1: {
        id: 'track1',
        name: { en: 'Junior Explorer', ta: 'ஜூனியர் எக்ஸ்ப்ளோரர்' },
        grades: 'Grades 3–5'
      },
      track2: {
        id: 'track2',
        name: { en: 'Code Master', ta: 'கோட் மாஸ்டர்' },
        grades: 'Grades 6–8'
      },
      bonus: {
        id: 'bonus',
        name: { en: 'Advance & Bonus Arena', ta: 'சிறப்பு & போனஸ் அரங்கம்' },
        grades: 'Grades 3–8'
      }
    },
    tasks: [
      /* ---------------- TASK 1 ---------------- */
      {
        id: 1,
        track: 'track1',
        mode: 'message',
        scene: 'mascot',
        guided: true,
        optimalBlocks: 2,
        title: { en: 'First Greeting (Hello World)', ta: 'முதல் வணக்கம் (Hello World)' },
        concept: { en: 'Start & Message Box', ta: 'தொடக்கம் & செய்திப் பெட்டி' },
        badge: { en: 'Guided Tutorial', ta: 'வழிகாட்டி பயிற்சி' },
        story: {
          en: 'Byte the friendly robot welcomes you to CodeQuest! Say hello to the coding world by showing your very first message on the digital screen.',
          ta: 'பைட் ரோபோ உங்களை CodeQuest உலகிற்கு வரவேற்கிறது! திரையில் உங்கள் முதல் வணக்கச் செய்தியைக் காட்டி கோடிங்கைத் தொடங்குங்கள்.'
        },
        goal: {
          en: 'Drag the Start block, snap Show Message Box ["Hello World!"] underneath it, and click Run Code.',
          ta: '"Start" பிளாக்கை இழுத்து, அதன் கீழ் "Show Message Box [Hello World!]" பிளாக்கை இணைத்து கோடை இயக்கவும்.'
        },
        outcome: {
          en: 'Program entry points (Start), sequential execution, and visual output using a Message Box.',
          ta: 'புரோகிராம் தொடங்கும் புள்ளி (Start), வரிசைமுறை இயக்கம் மற்றும் செய்திப் பெட்டி வெளியீடு.'
        },
        hints: {
          en: [
            'Drag or click the amber "Start" block from the left toolbox.',
            'Drag or click "Show Message Box" so it snaps right below Start.',
            'Click the green "▶ Run Code" button to see Byte celebrate!'
          ],
          ta: [
            'இடதுபுறத்திலிருந்து "Start" பிளாக்கை இழுக்கவும் அல்லது கிளிக் செய்யவும்.',
            'அதன் கீழ் "Show Message Box" பிளாக்கை இணைக்கவும்.',
            'பச்சை நிற "▶ கோடை இயக்கு" பொத்தானை அழுத்தவும்!'
          ]
        },
        ghostGuide: [
          { label: 'Start', indent: false },
          { label: 'Show Message Box ["Hello World!"]', indent: false }
        ],
        initialBlocks: [],
        toolbox: [
          { type: 'start', limit: 1 },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Hello World!', editable: false }
          }
        ],
        validate(ctx) {
          const matched = ctx.messages.some(
            (m) => String(m).trim().toLowerCase() === 'hello world!'
          );
          if (matched) {
            return { ok: true, sceneSuccess: true };
          }
          return {
            ok: false,
            title: { en: 'No Greeting Shown Yet', ta: 'இன்னும் வணக்கம் காட்டப்படவில்லை' },
            body: {
              en: 'Snap Show Message Box ["Hello World!"] under the Start block and run again.',
              ta: 'Start பிளாக்கின் கீழ் "Show Message Box [Hello World!]" பிளாக்கை இணைத்து மீண்டும் இயக்கவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 2 ---------------- */
      {
        id: 2,
        track: 'track1',
        mode: 'grid',
        guided: true,
        optimalBlocks: 4,
        title: { en: 'Find the Path (Step-by-Step)', ta: 'பாதையைக் கண்டுபிடி' },
        concept: { en: 'Sequencing', ta: 'வரிசைமுறை (Sequencing)' },
        badge: { en: 'Guided Tutorial', ta: 'வழிகாட்டி பயிற்சி' },
        story: {
          en: 'Your explorer stands on a sunny meadow trail, exactly 3 tiles away from a glowing golden star.',
          ta: 'உங்கள் ஆய்வாளர் புல்வெளிப் பாதையில் நிற்கிறார். ஒளிரும் நட்சத்திரம் சரியாக 3 படிகள் முன்னால் உள்ளது.'
        },
        goal: {
          en: 'Snap three Move Forward blocks in sequence under Start to reach the star.',
          ta: 'நட்சத்திரத்தை அடைய Start பிளாக்கின் கீழ் மூன்று "Move Forward" பிளாக்குகளை வரிசையாக இணைக்கவும்.'
        },
        outcome: {
          en: 'Sequencing — computers follow instructions strictly one step at a time in the exact order given.',
          ta: 'வரிசைமுறை — கணினிகள் நாம் கொடுக்கும் கட்டளைகளை அதே வரிசையில் ஒன்றன் பின் ஒன்றாகச் செயல்படுத்தும்.'
        },
        hints: {
          en: [
            'Count the tiles between your explorer and the star: 1, 2, 3.',
            'Add three "Move Forward" blocks under the Start block.',
            'Click "▶ Run Code" and watch your explorer walk step by step!'
          ],
          ta: [
            'ஆய்வாளருக்கும் நட்சத்திரத்திற்கும் இடையே உள்ள கட்டங்களை எண்ணுங்கள்: 1, 2, 3.',
            'Start கீழ் மூன்று "Move Forward" பிளாக்குகளைச் சேர்க்கவும்.',
            '"▶ கோடை இயக்கு" என்பதை அழுத்தவும்!'
          ]
        },
        ghostGuide: [
          { label: 'Start', indent: false },
          { label: 'Move Forward', indent: false },
          { label: 'Move Forward', indent: false },
          { label: 'Move Forward', indent: false }
        ],
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'move_forward' }
        ],
        grid: {
          cols: 5,
          rows: 3,
          theme: 'meadow',
          start: { x: 0, y: 1, dir: 0 }, // 0=East, 1=South, 2=West, 3=North
          goal: { x: 3, y: 1, type: 'star' },
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          const dist = Math.abs(ctx.goal.x - ctx.player.x);
          return {
            ok: false,
            title: { en: 'Almost There!', ta: 'கிட்டத்தட்ட வந்துவிட்டீர்கள்!' },
            body: {
              en:
                ctx.player.x < ctx.goal.x
                  ? `Your explorer stopped ${dist} ${dist === 1 ? 'step' : 'steps'} short of the star. Add more Move Forward blocks!`
                  : 'You walked past the star! Use exactly 3 Move Forward blocks.',
              ta:
                ctx.player.x < ctx.goal.x
                  ? `நட்சத்திரத்திற்கு ${dist} படி முன்பே நின்றுவிட்டது. இன்னும் Move Forward பிளாக் சேர்க்கவும்!`
                  : 'நட்சத்திரத்தைத் தாண்டிச் சென்றுவிட்டது! சரியாக 3 Move Forward பிளாக்குகளைப் பயன்படுத்தவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 3 ---------------- */
      {
        id: 3,
        track: 'track1',
        mode: 'grid',
        guided: true,
        optimalBlocks: 6,
        title: { en: 'Turn & Reach', ta: 'திரும்பி இலக்கை அடை' },
        concept: { en: 'Directional Logic & Debugging', ta: 'திசை தர்க்கம் & பிழை திருத்தம்' },
        badge: { en: 'Optional Hint', ta: 'விருப்பக் குறிப்பு' },
        story: {
          en: 'The golden star is tucked around an L-shaped corner in the garden maze.',
          ta: 'தங்க நட்சத்திரம் தோட்டப் பாதையின் L-வடிவ மூலையில் உள்ளது.'
        },
        goal: {
          en: 'Move forward 2 steps, turn right at the corner, then move forward 2 more steps to reach the star.',
          ta: '2 படிகள் முன்னோக்கி நகர்ந்து, வலதுபுறம் திரும்பி, மீண்டும் 2 படிகள் முன்னோக்கி நகர்ந்து நட்சத்திரத்தை அடையவும்.'
        },
        outcome: {
          en: 'Directional logic and debugging — visualizing turns from the character’s perspective.',
          ta: 'திசை தர்க்கம் — கதாபாத்திரத்தின் பார்வையிலிருந்து வலது/இடது திருப்பங்களைப் புரிந்துகொள்ளுதல்.'
        },
        hints: {
          en: [
            'Place two "Move Forward" blocks to reach the corner.',
            'Add one "Turn Right" block so your explorer faces down toward the star.',
            'Finish with two more "Move Forward" blocks.'
          ],
          ta: [
            'மூலையை அடைய இரண்டு "Move Forward" பிளாக்குகளை வைக்கவும்.',
            'கீழே திரும்ப ஒரு "Turn Right" பிளாக்கைச் சேர்க்கவும்.',
            'இறுதியாக மேலும் இரண்டு "Move Forward" பிளாக்குகளை இணைக்கவும்.'
          ]
        },
        ghostGuide: [
          { label: 'Start', indent: false },
          { label: 'Move Forward (x2)', indent: false },
          { label: 'Turn Right', indent: false },
          { label: 'Move Forward (x2)', indent: false }
        ],
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'move_forward' },
          { type: 'turn_right' },
          { type: 'turn_left' }
        ],
        grid: {
          cols: 5,
          rows: 5,
          theme: 'garden',
          start: { x: 1, y: 1, dir: 0 },
          goal: { x: 3, y: 3, type: 'star' },
          paths: [
            [1, 1],
            [2, 1],
            [3, 1],
            [3, 2],
            [3, 3]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          return {
            ok: false,
            title: { en: 'Check Your Turn!', ta: 'திருப்பத்தைச் சரிபார்க்கவும்!' },
            body: {
              en: 'Walk 2 tiles East, use Turn Right to face South, and walk 2 more tiles to reach the star.',
              ta: '2 படிகள் நேராகச் சென்று, Turn Right பயன்படுத்தி, மேலும் 2 படிகள் செல்லவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 4 ---------------- */
      {
        id: 4,
        track: 'track1',
        mode: 'grid',
        guided: false,
        optimalBlocks: 3,
        title: { en: 'Smart Shortcut (Repeat Loop)', ta: 'புத்திசாலி குறுக்குவழி (Repeat லூப்)' },
        concept: { en: 'Basic Loops (Iteration)', ta: 'அடிப்படை லூப் (Repeat)' },
        badge: { en: 'Block Limit Challenge', ta: 'பிளாக் வரம்பு சவால்' },
        story: {
          en: 'A long wooden bridge stretches 6 tiles to the star — but your toolbox only has ONE Move Forward block!',
          ta: 'நட்சத்திரத்திற்கு 6 படிகள் நீளமான பாலம் உள்ளது — ஆனால் உங்களிடம் ஒரே ஒரு "Move Forward" பிளாக் மட்டுமே உள்ளது!'
        },
        goal: {
          en: 'Use a Repeat [6] Times loop and snap your single Move Forward block inside it.',
          ta: '"Repeat [6] Times" லூப்பை எடுத்து, அதன் உள்ளே ஒரே ஒரு "Move Forward" பிளாக்கை வைக்கவும்.'
        },
        outcome: {
          en: 'Iteration (DRY principle) — using loops to repeat actions cleanly without duplicating blocks.',
          ta: 'மீண்டும் மீண்டும் செய்யும் செயல்களை லூப் மூலம் எளிமையாகவும் சுத்தமாகவும் எழுதுதல்.'
        },
        hints: {
          en: [
            'Drag "Repeat [6] Times" under Start.',
            'Drag the single "Move Forward" block INSIDE the Repeat slot.',
            'Make sure the repeat count is set to 6, then click Run!'
          ],
          ta: [
            'Start கீழ் "Repeat [6] Times" பிளாக்கை வைக்கவும்.',
            'அதன் உள்ளே "Move Forward" பிளாக்கை இழுத்துப் போடவும்.',
            'எண்ணிக்கை 6 ஆக இருப்பதை உறுதிசெய்து இயக்கவும்!'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'repeat', params: { count: 6, editable: true } },
          { type: 'move_forward', limit: 1 }
        ],
        grid: {
          cols: 7,
          rows: 3,
          theme: 'bridge',
          start: { x: 0, y: 1, dir: 0 },
          goal: { x: 6, y: 1, type: 'star' },
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          return {
            ok: false,
            title: { en: 'Use the Repeat Loop', ta: 'Repeat லூப்பைப் பயன்படுத்துங்கள்' },
            body: {
              en: 'Place Move Forward inside a Repeat [6] Times block so your explorer crosses all 6 bridge tiles.',
              ta: '6 படிகளையும் கடக்க "Repeat [6] Times" உள்ளே "Move Forward" பிளாக்கை வைக்கவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 5 ---------------- */
      {
        id: 5,
        track: 'track1',
        mode: 'grid',
        guided: false,
        optimalBlocks: 6,
        title: { en: 'Staircase Climb (Patterns)', ta: 'படிக்கட்டு ஏற்றம் (Pattern)' },
        concept: { en: 'Pattern Recognition in Loops', ta: 'லூப்பில் வடிவமைப்பு (Pattern)' },
        badge: { en: 'Pattern Puzzle', ta: 'வடிவப் புதிர்' },
        story: {
          en: 'A 3-step stone staircase climbs up to a hidden treasure chest! Spot the repeating stair pattern.',
          ta: 'புதையல் பெட்டியை நோக்கி 3 படிக்கட்டுகள் செல்கின்றன! திரும்பத் திரும்ப வரும் படிக்கட்டு வடிவத்தைக் கண்டறியுங்கள்.'
        },
        goal: {
          en: 'Wrap one stair pattern (Move Forward → Turn Left → Move Forward → Turn Right) inside Repeat [3] Times.',
          ta: 'ஒரு படிக்கட்டு வடிவத்தை (Move Forward → Turn Left → Move Forward → Turn Right) "Repeat [3] Times" உள்ளே வைக்கவும்.'
        },
        outcome: {
          en: 'Pattern recognition — breaking a complex staircase into one reusable mini-routine inside a loop.',
          ta: 'பெரிய பாதையை மீண்டும் வரும் சிறிய படிகளாகப் பிரித்து லூப்பில் அமைத்தல்.'
        },
        hints: {
          en: [
            'Place "Repeat [3] Times" under Start.',
            'Inside Repeat, snap: Move Forward → Turn Left → Move Forward → Turn Right.',
            'Watch your explorer climb all 3 stairs automatically!'
          ],
          ta: [
            'Start கீழ் "Repeat [3] Times" பிளாக்கை வைக்கவும்.',
            'உள்ளே: Move Forward → Turn Left → Move Forward → Turn Right என வரிசையாக இணைக்கவும்.',
            'இப்போது கோடை இயக்கிப் பாருங்கள்!'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'repeat', params: { count: 3, editable: true } },
          { type: 'move_forward', limit: 2 },
          { type: 'turn_left', limit: 1 },
          { type: 'turn_right', limit: 1 }
        ],
        grid: {
          cols: 5,
          rows: 5,
          theme: 'garden',
          start: { x: 1, y: 4, dir: 0 },
          goal: { x: 4, y: 1, type: 'chest' },
          paths: [
            [1, 4],
            [2, 4],
            [2, 3],
            [3, 3],
            [3, 2],
            [4, 2],
            [4, 1]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          return {
            ok: false,
            title: { en: 'Check the Stair Pattern', ta: 'படிக்கட்டு வரிசையைச் சரிபார்க்கவும்' },
            body: {
              en: 'Inside Repeat [3] Times, each stair needs: Move Forward, Turn Left, Move Forward, Turn Right.',
              ta: 'Repeat [3] உள்ளே: Move Forward, Turn Left, Move Forward, Turn Right என அமைக்கவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 6 ---------------- */
      {
        id: 6,
        track: 'track1',
        mode: 'grid',
        guided: false,
        optimalBlocks: 5,
        title: { en: 'The Rock Obstacle (If Condition)', ta: 'பாறைத் தடை (If நிபந்தனை)' },
        concept: { en: 'Conditional Execution (If)', ta: 'நிபந்தனை இயக்கம் (If)' },
        badge: { en: 'Track 1 Finale', ta: 'டிராக் 1 இறுதிப் பணி' },
        story: {
          en: 'A heavy boulder rolls onto a random tile along the trail! Your explorer must check the path ahead and jump when blocked.',
          ta: 'பாதையில் எந்த இடத்திலாவது ஒரு பெரிய பாறை தடுக்கலாம்! பாதை தடைபட்டால் தாண்டிச் செல்லும் புத்திசாலி கோடை எழுதுங்கள்.'
        },
        goal: {
          en: 'Inside a Repeat [6] Times loop, place If [Path Blocked] Then [Jump Over], followed by Move Forward.',
          ta: '"Repeat [6] Times" உள்ளே "If [Path Blocked] Then [Jump Over]" வைத்து, அதன் கீழ் "Move Forward" வைக்கவும்.'
        },
        outcome: {
          en: 'Conditional execution (If) — writing reactive programs that make smart decisions at runtime.',
          ta: 'நிபந்தனை (If) — சூழ்நிலைக்கு ஏற்ப தானாக முடிவெடுக்கும் புத்திசாலி புரோகிராம் உருவாக்குதல்.'
        },
        hints: {
          en: [
            'Place "Repeat [6] Times" under Start.',
            'Inside Repeat, place "If [Path Blocked] Then" and snap "Jump Over" inside the If block.',
            'Place "Move Forward" right below the If block (still inside Repeat).'
          ],
          ta: [
            'Start கீழ் "Repeat [6] Times" வைக்கவும்.',
            'உள்ளே "If [Path Blocked] Then" வைத்து, அதன் உள்ளே "Jump Over" இணைக்கவும்.',
            'If பிளாக்கிற்குக் கீழே (Repeat உள்ளே) "Move Forward" வைக்கவும்.'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'repeat', params: { count: 6, editable: true } },
          { type: 'if_then', params: { condition: 'path_blocked' } },
          { type: 'jump_over' },
          { type: 'move_forward' }
        ],
        grid: {
          cols: 7,
          rows: 3,
          theme: 'meadow',
          start: { x: 0, y: 1, dir: 0 },
          goal: { x: 6, y: 1, type: 'star' },
          randomRockXs: [2, 3, 4],
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          return {
            ok: false,
            title: { en: 'Keep Going to the Star!', ta: 'நட்சத்திரத்தை அடையுங்கள்!' },
            body: {
              en: 'Make sure Repeat runs enough times (5 or 6) with If [Path Blocked] Then [Jump Over] followed by Move Forward.',
              ta: 'Repeat [6] உள்ளே If [Path Blocked] Then [Jump Over] மற்றும் Move Forward இருப்பதை உறுதிசெய்யவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 7 ---------------- */
      {
        id: 7,
        track: 'track2',
        mode: 'message',
        scene: 'space_gate',
        guided: false,
        optimalBlocks: 3,
        title: { en: 'Digital Name Badge (Variables)', ta: 'டிஜிட்டல் பெயர் அட்டை (Variables)' },
        concept: { en: 'Variables & Keyboard Input', ta: 'வேரியபிள் & விசைப்பலகை உள்ளீடு' },
        badge: { en: 'Keyboard Input', ta: 'விசைப்பலகை உள்ளீடு' },
        story: {
          en: 'Welcome to Track 2: Code Master! The Space Station airlock requires your personal cadet name badge before opening.',
          ta: 'டிராக் 2 (கோட் மாஸ்டர்) உலகிற்கு வருக! விண்வெளி நிலையக் கதவு திறக்க உங்கள் பெயர் அட்டையை உருவாக்குங்கள்.'
        },
        goal: {
          en: 'Drag Set Variable [studentName], type your own name using the keyboard, then connect Show Message Box ["Welcome, " + studentName].',
          ta: '"Set Variable [studentName]" பிளாக்கில் உங்கள் பெயரை டைப் செய்து, "Show Message Box [Welcome, + studentName]" இணைக்கவும்.'
        },
        outcome: {
          en: 'Variables & string concatenation — storing text data in memory and joining it into personalized output.',
          ta: 'வேரியபிள்கள் & சொற்களை இணைத்தல் — தரவை நினைவகத்தில் சேமித்து தனிப்பயன் செய்தியாகக் காட்டுதல்.'
        },
        hints: {
          en: [
            'Add "Set Variable [studentName] = [____]" under Start.',
            'Click the white box inside the block and type your name on the keyboard.',
            'Snap Show Message Box ["Welcome, " + studentName] below it and click Run!'
          ],
          ta: [
            'Start கீழ் "Set Variable [studentName]" பிளாக்கைச் சேர்க்கவும்.',
            'அதில் உள்ள வெள்ளைப் பெட்டியில் உங்கள் பெயரை டைப் செய்யவும்.',
            'கீழே "Show Message Box [Welcome, + studentName]" இணைத்து இயக்கவும்!'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          {
            type: 'set_var',
            params: { varName: 'studentName', value: '', valueType: 'text', placeholder: 'Your Name' }
          },
          {
            type: 'show_message',
            params: { mode: 'concat', prefix: 'Welcome, ', varName: 'studentName', editable: false }
          }
        ],
        validate(ctx) {
          const nameVal = String(ctx.vars.studentName || '').trim();
          if (!nameVal) {
            return {
              ok: false,
              title: { en: 'Type Your Name First', ta: 'முதலில் உங்கள் பெயரை டைப் செய்யவும்' },
              body: {
                en: 'Click inside the Set Variable [studentName] input box and type your name using the keyboard.',
                ta: 'Set Variable [studentName] உள்ளீட்டுப் பெட்டியில் உங்கள் பெயரை டைப் செய்யவும்.'
              }
            };
          }
          const expected = `Welcome, ${nameVal}`;
          if (ctx.messages.some((m) => m === expected)) {
            return { ok: true, sceneSuccess: true };
          }
          return {
            ok: false,
            title: { en: 'Display Your Badge', ta: 'பெயர் அட்டையைக் காட்டவும்' },
            body: {
              en: 'Snap Show Message Box ["Welcome, " + studentName] after Set Variable so the gate reads your badge!',
              ta: 'Set Variable பிளாக்கிற்குக் கீழ் Show Message Box பிளாக்கை இணைக்கவும்!'
            }
          };
        }
      },

      /* ---------------- TASK 8 ---------------- */
      {
        id: 8,
        track: 'track2',
        mode: 'message',
        scene: 'theme_park',
        guided: false,
        optimalBlocks: 5,
        title: { en: 'Age Gatekeeper (If-Else Decision)', ta: 'நுழைவாயில் காவலர் (If-Else)' },
        concept: { en: 'Two-Way Branching (If-Else)', ta: 'இருவழி முடிவு (If-Else)' },
        badge: { en: 'Branching Logic', ta: 'கிளை தர்க்கம்' },
        story: {
          en: 'A theme park roller coaster checks each rider’s score (score = 12). Riders above 10 get Access Granted; others go to the Junior Ride.',
          ta: 'தீம் பார்க் ராட்டினம் ரைடரின் மதிப்பை (score = 12) சரிபார்க்கிறது. 10-க்கு மேல் இருந்தால் "Access Granted", இல்லையெனில் "Try Junior Ride" எனக் காட்ட வேண்டும்.'
        },
        goal: {
          en: 'Set score = 12, then use If [score > 10] Then show "Access Granted" Else show "Try Junior Ride".',
          ta: 'score = 12 என அமைத்து, If [score > 10] Then "Access Granted" என்றும் Else "Try Junior Ride" என்றும் காட்டவும்.'
        },
        outcome: {
          en: 'Two-way branching (If-Else) — handling both True and False logical outcomes cleanly.',
          ta: 'இருவழி நிபந்தனை (If-Else) — சரி மற்றும் தவறு ஆகிய இரு நிலைகளையும் கையாளுதல்.'
        },
        hints: {
          en: [
            'Place "Set Variable [score] = [12]" under Start.',
            'Add "If [score > 10] Then ... Else".',
            'Put Show Message Box ["Access Granted"] in Then, and Show Message Box ["Try Junior Ride"] in Else.'
          ],
          ta: [
            'Start கீழ் "Set Variable [score] = [12]" வைக்கவும்.',
            '"If [score > 10] Then ... Else" பிளாக்கை இணைக்கவும்.',
            'Then உள்ளே "Access Granted" என்றும் Else உள்ளே "Try Junior Ride" என்றும் அமைக்கவும்.'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          {
            type: 'set_var',
            params: { varName: 'score', value: '12', valueType: 'number', placeholder: '12' }
          },
          { type: 'if_else', params: { condition: 'score_gt_10' } },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Access Granted', editable: true }
          },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Try Junior Ride', editable: true }
          }
        ],
        validate(ctx) {
          const ifElse = findBlockByType(ctx.tree, 'if_else');
          if (!ifElse) {
            return {
              ok: false,
              title: { en: 'Use an If-Else Block', ta: 'If-Else பிளாக்கைப் பயன்படுத்தவும்' },
              body: {
                en: 'Add the If [score > 10] Then ... Else block so your gate handles both riders above 10 and 10 or below.',
                ta: 'இரு நிலைகளையும் கையாள "If [score > 10] Then ... Else" பிளாக்கைச் சேர்க்கவும்.'
              }
            };
          }
          const thenMsg = findBlockByType(ifElse.body || [], 'show_message');
          const elseMsg = findBlockByType(ifElse.elseBody || [], 'show_message');
          const thenOk =
            thenMsg && String(thenMsg.params.text || '').trim().toLowerCase() === 'access granted';
          const elseOk =
            elseMsg && String(elseMsg.params.text || '').trim().toLowerCase() === 'try junior ride';

          if (!thenOk || !elseOk) {
            return {
              ok: false,
              title: { en: 'Check Both Branches', ta: 'இரு கிளைகளையும் சரிபார்க்கவும்' },
              body: {
                en: 'Put "Access Granted" inside the Then slot and "Try Junior Ride" inside the Else slot.',
                ta: 'Then பகுதியில் "Access Granted" என்றும் Else பகுதியில் "Try Junior Ride" என்றும் இருக்க வேண்டும்.'
              }
            };
          }
          if (ctx.vars.score === undefined || ctx.vars.score === '') {
            return {
              ok: false,
              title: { en: 'Set the Score Variable', ta: 'score வேரியபிளை அமைக்கவும்' },
              body: {
                en: 'Place Set Variable [score] = [12] above the If-Else block.',
                ta: 'If-Else பிளாக்கிற்கு மேலே Set Variable [score] = [12] வைக்கவும்.'
              }
            };
          }
          return { ok: true, sceneSuccess: true };
        }
      },

      /* ---------------- TASK 9 ---------------- */
      {
        id: 9,
        track: 'track2',
        mode: 'message',
        scene: 'rocket',
        guided: false,
        optimalBlocks: 3,
        title: { en: 'Magic Number Counter (For Loop)', ta: 'மாய எண் எண்ணி (For லூப்)' },
        concept: { en: 'Counter Loops & Iterator (i)', ta: 'For லூப் & மாறி (i)' },
        badge: { en: 'For Loop', ta: 'For லூப்' },
        story: {
          en: 'The Space Rocket launchpad needs a counter from 1 to 5 before ignition! Watch the iterator variable i count automatically.',
          ta: 'ராக்கெட் ஏவுதளத்திற்கு 1 முதல் 5 வரை எண்களைக் காட்டும் கவுண்டர் தேவை! i என்ற மாறி தானாக எண்ணுவதைப் பாருங்கள்.'
        },
        goal: {
          en: 'Drag For i = 1 to [__], type 5 using the keyboard, and place Show Message Box [i] inside the loop.',
          ta: '"For i = 1 to [__]" பிளாக்கில் 5 என டைப் செய்து, உள்ளே "Show Message Box [i]" வைக்கவும்.'
        },
        outcome: {
          en: 'Counter-controlled For loops and understanding how the loop iterator variable (i) changes on each step.',
          ta: 'For லூப் மற்றும் ஒவ்வொரு சுற்றிலும் மாறும் எண்ணி மாறி (i) எவ்வாறு செயல்படுகிறது என்பதை அறிதல்.'
        },
        hints: {
          en: [
            'Drag "For i = 1 to [__]" under Start.',
            'Click the box inside the For block and type 5.',
            'Place "Show Message Box [i]" inside the For loop and click Run!'
          ],
          ta: [
            'Start கீழ் "For i = 1 to [__]" பிளாக்கை வைக்கவும்.',
            'வெள்ளைப் பெட்டியில் 5 என டைப் செய்யவும்.',
            'உள்ளே "Show Message Box [i]" வைத்து கோடை இயக்கவும்!'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'for_loop', params: { end: '', placeholder: '5', editable: true } },
          { type: 'show_message', params: { mode: 'var', varName: 'i', editable: false } }
        ],
        validate(ctx) {
          const expected = ['1', '2', '3', '4', '5'];
          const actual = ctx.messages.map((m) => String(m).trim());
          const usedFor = !!findBlockByType(ctx.tree, 'for_loop');
          if (usedFor && actual.length === 5 && actual.every((v, idx) => v === expected[idx])) {
            return { ok: true, sceneSuccess: true };
          }
          return {
            ok: false,
            title: { en: 'Count From 1 to 5', ta: '1 முதல் 5 வரை எண்ணவும்' },
            body: {
              en: 'Type 5 in the "For i = 1 to [5]" block and snap Show Message Box [i] inside it.',
              ta: '"For i = 1 to [5]" பெட்டியில் 5 என டைப் செய்து, உள்ளே "Show Message Box [i]" வைக்கவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 10 ---------------- */
      {
        id: 10,
        track: 'track2',
        mode: 'grid',
        guided: false,
        optimalBlocks: 5,
        title: { en: 'Orchard Harvest (Loop + Condition)', ta: 'பழத்தோட்ட அறுவடை (லூப் + If)' },
        concept: { en: 'Nested Control Structures', ta: 'உள்ளமைந்த லூப் & நிபந்தனை' },
        badge: { en: 'Automation', ta: 'தானியங்கி சவால்' },
        story: {
          en: 'Ripe red apples have fallen onto random tiles along an 8-tile orchard lane. Automate your harvest scanner!',
          ta: '8 கட்டங்கள் கொண்ட பழத்தோட்டப் பாதையில் ஆங்காங்கே ஆப்பிள்கள் உள்ளன. தானாக அனைத்தையும் சேகரிக்கும் கோடை உருவாக்குங்கள்!'
        },
        goal: {
          en: 'Use For i = 1 to 8 to Move Forward across the orchard, checking If [Apple Here] Then [Collect Apple] on every tile.',
          ta: '"For i = 1 to 8" உள்ளே "Move Forward" மற்றும் "If [Apple Here] Then [Collect Apple]" இணைத்து அனைத்து ஆப்பிள்களையும் சேகரிக்கவும்.'
        },
        outcome: {
          en: 'Nested control structures — combining loops and conditions to scan and filter items automatically.',
          ta: 'லூப் மற்றும் நிபந்தனையை இணைத்து பொருட்களைத் தானாகக் கண்டறிந்து சேகரித்தல்.'
        },
        hints: {
          en: [
            'Place "For i = 1 to [8]" under Start (type 8 in the box).',
            'Inside the For loop, add "Move Forward".',
            'Right below Move Forward (still inside For), add "If [Apple Here] Then" with "Collect Apple" inside it.'
          ],
          ta: [
            'Start கீழ் "For i = 1 to [8]" வைத்து 8 என டைப் செய்யவும்.',
            'உள்ளே "Move Forward" சேர்க்கவும்.',
            'அதன் கீழ் "If [Apple Here] Then" வைத்து, உள்ளே "Collect Apple" இணைக்கவும்.'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'for_loop', params: { end: '8', placeholder: '8', editable: true } },
          { type: 'move_forward' },
          { type: 'if_then', params: { condition: 'apple_here' } },
          { type: 'collect_item', params: { itemKind: 'apple', customLabel: { en: 'Collect Apple', ta: 'ஆப்பிள் சேகரி' } } }
        ],
        grid: {
          cols: 9,
          rows: 3,
          theme: 'orchard',
          start: { x: 0, y: 1, dir: 0 },
          goal: null,
          randomApplePool: [1, 2, 3, 4, 5, 6, 7, 8],
          appleCount: 4,
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1],
            [7, 1],
            [8, 1]
          ]
        },
        validate(ctx) {
          if (ctx.collectedCount >= ctx.totalCollectibles && ctx.totalCollectibles > 0) {
            return { ok: true };
          }
          const left = ctx.totalCollectibles - ctx.collectedCount;
          return {
            ok: false,
            title: { en: 'Apples Left in the Orchard!', ta: 'இன்னும் ஆப்பிள்கள் உள்ளன!' },
            body: {
              en: `You collected ${ctx.collectedCount} of ${ctx.totalCollectibles} apples (${left} missed). Walk all 8 tiles using For i = 1 to 8 and check If [Apple Here] Then [Collect Apple].`,
              ta: `${ctx.totalCollectibles} இல் ${ctx.collectedCount} ஆப்பிள்கள் மட்டுமே சேகரிக்கப்பட்டன. For i = 1 to 8 உள்ளே Move Forward மற்றும் If [Apple Here] Then [Collect Apple] வைக்கவும்.`
            }
          };
        }
      },

      /* ---------------- TASK 11 ---------------- */
      {
        id: 11,
        track: 'track2',
        mode: 'message',
        scene: 'vault',
        guided: false,
        optimalBlocks: 5,
        title: { en: 'Secret Vault PIN (Comparison)', ta: 'ரகசிய பெட்டக PIN (ஒப்பீடு)' },
        concept: { en: 'Equality Comparison (==)', ta: 'சமத்துவ ஒப்பீடு (==)' },
        badge: { en: 'Authentication Logic', ta: 'கடவுச்சொல் தர்க்கம்' },
        story: {
          en: 'A high-security vault only opens when the secret passcode "2026" is entered. Build the real PIN checker!',
          ta: 'ரகசியக் கடவுச்சொல் "2026" சரியாக இருந்தால் மட்டுமே பெட்டகம் திறக்கும். உண்மையான PIN சரிபார்ப்பு கோடை உருவாக்குங்கள்!'
        },
        goal: {
          en: 'Set inputPIN to "2026" using keyboard input, check If [inputPIN == "2026"], and show "Vault Unlocked!" or "Wrong PIN!".',
          ta: 'inputPIN-இல் "2026" என டைப் செய்து, If [inputPIN == "2026"] மூலம் "Vault Unlocked!" அல்லது "Wrong PIN!" எனக் காட்டவும்.'
        },
        outcome: {
          en: 'Equality comparison (==) & authentication logic — how phone lock screens and login systems verify passwords.',
          ta: 'சமத்துவ ஒப்பீடு (==) — மொபைல் பூட்டு மற்றும் உள்நுழைவு அமைப்புகள் கடவுச்சொல்லை எவ்வாறு சரிபார்க்கின்றன.'
        },
        hints: {
          en: [
            'Place "Set Variable [inputPIN] = [____]" under Start and type 2026.',
            'Add "If [inputPIN == "2026"] Then ... Else".',
            'Put "Vault Unlocked!" in Then and "Wrong PIN!" in Else.'
          ],
          ta: [
            'Start கீழ் "Set Variable [inputPIN]" வைத்து 2026 என டைப் செய்யவும்.',
            '"If [inputPIN == "2026"] Then ... Else" பிளாக்கை இணைக்கவும்.',
            'Then உள்ளே "Vault Unlocked!" என்றும் Else உள்ளே "Wrong PIN!" என்றும் வைக்கவும்.'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          {
            type: 'set_var',
            params: { varName: 'inputPIN', value: '', valueType: 'text', placeholder: '2026' }
          },
          { type: 'if_else', params: { condition: 'pin_eq_2026' } },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Vault Unlocked!', editable: true }
          },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Wrong PIN!', editable: true }
          }
        ],
        validate(ctx) {
          const ifElse = findBlockByType(ctx.tree, 'if_else');
          if (!ifElse) {
            return {
              ok: false,
              title: { en: 'Add the PIN Check', ta: 'PIN சரிபார்ப்பைச் சேர்க்கவும்' },
              body: {
                en: 'Use the If [inputPIN == "2026"] Then ... Else block to validate the passcode.',
                ta: 'கடவுச்சொல்லைச் சரிபார்க்க "If [inputPIN == "2026"] Then ... Else" பிளாக்கைப் பயன்படுத்தவும்.'
              }
            };
          }
          const thenMsg = findBlockByType(ifElse.body || [], 'show_message');
          const elseMsg = findBlockByType(ifElse.elseBody || [], 'show_message');
          const thenOk =
            thenMsg && String(thenMsg.params.text || '').trim().toLowerCase() === 'vault unlocked!';
          const elseOk =
            elseMsg && String(elseMsg.params.text || '').trim().toLowerCase() === 'wrong pin!';

          if (!thenOk || !elseOk) {
            return {
              ok: false,
              title: { en: 'Wire Both Outcomes', ta: 'இரு வெளியீடுகளையும் அமைக்கவும்' },
              body: {
                en: 'Show "Vault Unlocked!" in the Then slot and "Wrong PIN!" in the Else slot.',
                ta: 'Then உள்ளே "Vault Unlocked!" மற்றும் Else உள்ளே "Wrong PIN!" இருக்க வேண்டும்.'
              }
            };
          }
          if (String(ctx.vars.inputPIN || '').trim() !== '2026') {
            return {
              ok: false,
              title: { en: 'Vault Locked — Wrong PIN!', ta: 'பெட்டகம் பூட்டப்பட்டுள்ளது — தவறான PIN!' },
              body: {
                en: 'Your Else branch works! Now type the secret passcode 2026 into Set Variable [inputPIN] to unlock the vault.',
                ta: 'தவறான PIN செய்தி சரியாக வேலை செய்கிறது! இப்போது பெட்டகத்தைத் திறக்க inputPIN-இல் 2026 என டைப் செய்யவும்.'
              }
            };
          }
          return { ok: true, sceneSuccess: true };
        }
      },

      /* ---------------- TASK 12 ---------------- */
      {
        id: 12,
        track: 'track2',
        mode: 'dual',
        guided: false,
        optimalBlocks: 9,
        title: { en: 'Master Explorer Finale (Capstone)', ta: 'மாஸ்டர் எக்ஸ்ப்ளோரர் இறுதிச் சவால்' },
        concept: { en: 'Full Algorithm Design', ta: 'முழு அல்காரிதம் வடிவமைப்பு' },
        badge: { en: 'Capstone Challenge', ta: 'இறுதிச் சவால்' },
        story: {
          en: 'The ancient temple corridor guards 3 glowing energy crystals behind stone boulders. Collect all 3 crystals, reach the portal, and broadcast your victory message!',
          ta: 'பழங்கால கோவில் பாதையில் பாறைகளுக்கு இடையே 3 ஆற்றல் படிகங்கள் உள்ளன. மூன்றையும் சேகரித்து, போர்ட்டலை அடைந்து வெற்றிச் செய்தியைக் காட்டுங்கள்!'
        },
        goal: {
          en: 'Independently combine a Loop, If/If-Else checks for crystals and rocks, and a custom victory Message Box at the end.',
          ta: 'லூப், படிகம் & பாறைக்கான If/If-Else நிபந்தனைகள் மற்றும் இறுதியில் வெற்றிச் செய்திப் பெட்டியை நீங்களாகவே இணைத்துத் தீர்க்கவும்.'
        },
        outcome: {
          en: 'Holistic problem solving & algorithm design — combining every concept from Tasks 1–11 to earn your certificate!',
          ta: 'பணிகள் 1–11 இல் கற்ற அனைத்தையும் இணைத்து முழுமையான அல்காரிதம் வடிவமைக்கும் திறன்!'
        },
        hints: null, // Capstone: no guided hints per curriculum! Uses objective checklist instead.
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'for_loop', params: { end: '8', placeholder: '8', editable: true } },
          { type: 'repeat', params: { count: 8, editable: true } },
          { type: 'if_then', params: { condition: 'crystal_here' } },
          { type: 'collect_item', params: { itemKind: 'crystal', customLabel: { en: 'Collect Crystal', ta: 'படிகம் சேகரி' } } },
          { type: 'if_else', params: { condition: 'path_blocked' } },
          { type: 'if_then', params: { condition: 'path_blocked' } },
          { type: 'jump_over' },
          { type: 'move_forward' },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Portal Unlocked!', editable: true }
          }
        ],
        grid: {
          cols: 9,
          rows: 3,
          theme: 'temple',
          start: { x: 0, y: 1, dir: 0 },
          goal: { x: 8, y: 1, type: 'portal', allowPostLoop: true },
          rocks: [
            [2, 1],
            [5, 1]
          ],
          crystals: [
            [1, 1],
            [4, 1],
            [7, 1]
          ],
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1],
            [7, 1],
            [8, 1]
          ]
        },
        validate(ctx) {
          const allCrystals = ctx.collectedCount >= 3;
          const atPortal = ctx.reachedGoal;
          const hasMessage = ctx.messages.some((m) => String(m).trim().length > 0);
          if (allCrystals && atPortal && hasMessage) {
            return { ok: true };
          }
          const missing = [];
          if (!allCrystals) missing.push(`crystals (${ctx.collectedCount}/3)`);
          if (!atPortal) missing.push('reach the portal');
          if (!hasMessage) missing.push('show a victory Message Box');
          return {
            ok: false,
            title: { en: 'Capstone Objectives Remaining', ta: 'இன்னும் சில இலக்குகள் மீதமுள்ளன' },
            body: {
              en: `Still needed: ${missing.join(', ')}. Check the Mission Checklist on the left and refine your algorithm!`,
              ta: `இன்னும் தேவை: ${ctx.collectedCount}/3 படிகங்கள், போர்ட்டலை அடைதல், மற்றும் வெற்றிச் செய்திப் பெட்டி.`
            }
          };
        }
      },

      /* ---------------- TASK 13 (BONUS LEVEL 1: DEBUG) ---------------- */
      {
        id: 13,
        track: 'bonus',
        isBonus: true,
        isDebugTask: true,
        mode: 'grid',
        guided: false,
        optimalBlocks: 3,
        title: { en: 'Bug Hunter — Broken Loop', ta: 'பிழை வேட்டை — உடைந்த லூப்' },
        concept: { en: 'Debugging & Code Reading', ta: 'பிழை திருத்தம் & கோட் வாசிப்பு' },
        badge: { en: 'Bonus Debug #1', ta: 'போனஸ் பிழை திருத்தம் #1' },
        story: {
          en: 'A junior coder tried to make the robot walk 5 steps to the glowing crystal, but the robot stops too early! Pre-loaded buggy blocks are already waiting in your workspace.',
          ta: 'ஒரு ஜூனியர் கோடர் ரோபோவை 5 படிகள் நகர்த்தி படிகத்தை அடைய முயற்சித்தார், ஆனால் அது முன்பே நின்றுவிடுகிறது! பிழையான பிளாக்குகள் ஏற்கனவே இங்கே உள்ளன.'
        },
        goal: {
          en: 'Run the pre-loaded buggy code to see the bug, then fix the Repeat number from 3 to 5 so the robot reaches the crystal.',
          ta: 'முதலில் பிழையான கோடை இயக்கிப் பார்த்து, Repeat எண்ணை 3-இலிருந்து 5 ஆக மாற்றிப் படிகத்தை அடையுங்கள்.'
        },
        outcome: {
          en: 'Debugging & Code Reading — reading existing logic and fixing errors rather than starting from scratch.',
          ta: 'பிழை திருத்தம் — ஏற்கனவே உள்ள கோடைப் படித்துத் தவறைக் கண்டறிந்து சரி செய்தல்.'
        },
        hints: {
          en: [
            'Click "▶ Run Code" first and watch how many steps short the robot stops.',
            'Look at the Live Pseudo-Code panel: REPEAT 3 TIMES only moves 3 tiles.',
            'Click the white number box inside Repeat [3] Times, change 3 to 5, and run again!'
          ],
          ta: [
            'முதலில் "▶ கோடை இயக்கு" அழுத்தி ரோபோ எங்கே நிற்கிறது எனப் பாருங்கள்.',
            'நேரடி சூடோ-கோடில் REPEAT 3 TIMES என இருப்பதைக் கவனிக்கவும்.',
            'Repeat பிளாக்கில் உள்ள 3-ஐ 5 என மாற்றி மீண்டும் இயக்கவும்!'
          ]
        },
        initialBlocks: [
          { type: 'start', params: {} },
          {
            type: 'repeat',
            params: { count: 3, editable: true },
            children: [{ type: 'move_forward', params: {} }]
          }
        ],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'repeat', params: { count: 5, editable: true } },
          { type: 'move_forward' }
        ],
        grid: {
          cols: 7,
          rows: 3,
          theme: 'bonus',
          start: { x: 0, y: 1, dir: 0 },
          goal: { x: 5, y: 1, type: 'crystal' },
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          const dist = Math.abs(ctx.goal.x - ctx.player.x);
          return {
            ok: false,
            title: { en: 'Bug Still Active!', ta: 'பிழை இன்னும் உள்ளது!' },
            body: {
              en:
                ctx.player.x < ctx.goal.x
                  ? `The robot stopped ${dist} ${dist === 1 ? 'tile' : 'tiles'} short of the crystal. Check the Repeat count in the pre-loaded loop!`
                  : 'Oops! The robot overshot the crystal. Set the Repeat count to exactly 5.',
              ta:
                ctx.player.x < ctx.goal.x
                  ? `படிகத்திற்கு ${dist} கட்டம் முன்பே நின்றுவிட்டது. Repeat எண்ணை 5 ஆக மாற்றுங்கள்!`
                  : 'படிகத்தைத் தாண்டிச் சென்றுவிட்டது! Repeat எண்ணை 5 ஆக அமைக்கவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 14 (BONUS LEVEL 2: DEBUG) ---------------- */
      {
        id: 14,
        track: 'bonus',
        isBonus: true,
        isDebugTask: true,
        mode: 'grid',
        guided: false,
        optimalBlocks: 5,
        title: { en: 'Bug Hunter — Wrong Turn', ta: 'பிழை வேட்டை — தவறான திருப்பம்' },
        concept: { en: 'Trace Execution & Logical Debugging', ta: 'இயக்கத்தைக் கண்காணித்து பிழை திருத்தம்' },
        badge: { en: 'Bonus Debug #2', ta: 'போனஸ் பிழை திருத்தம் #2' },
        story: {
          en: 'A red laser barrier blocks the hallway ahead! The pre-loaded code detects the laser, but turns the WRONG way and crashes.',
          ta: 'முன்னால் சிவப்பு லேசர் தடை உள்ளது! ஏற்கனவே உள்ள கோட் லேசரைக் கண்டறிந்தாலும், தவறான திசையில் திரும்பி மோதுகிறது.'
        },
        goal: {
          en: 'Run the buggy code to trace which line fails in Live Pseudo-Code, then swap Turn Left for Turn Right inside the If [Laser Ahead] block.',
          ta: 'முதலில் பிழை கோடை இயக்கிப் பார்த்து, If [Laser Ahead] உள்ளே உள்ள Turn Left-ஐ நீக்கி Turn Right வைக்கவும்.'
        },
        outcome: {
          en: 'Trace Execution & Logical Debugging — connecting a visual crash directly to the faulty line of pseudo-code.',
          ta: 'நேரடி சூடோ-கோட் வரியுடன் காட்சிப் பிழையை இணைத்துப் பிழை திருத்தும் திறன்.'
        },
        hints: {
          en: [
            'Click "▶ Run Code" first to watch what happens when the robot reaches the laser.',
            'Notice turnLeft(); turns UP into the wall instead of DOWN toward the golden star.',
            'Click × on Turn Left inside If [Laser Ahead], then snap Turn Right into that slot!'
          ],
          ta: [
            'முதலில் "▶ கோடை இயக்கு" அழுத்தி ரோபோ எங்கே மோதுகிறது எனப் பாருங்கள்.',
            'turnLeft(); மேலே சுவரை நோக்கித் திருப்புகிறது; நட்சத்திரம் கீழே உள்ளது.',
            'Turn Left-ஐ நீக்கி விட்டு Turn Right பிளாக்கை If [Laser Ahead] உள்ளே வைக்கவும்!'
          ]
        },
        initialBlocks: [
          { type: 'start', params: {} },
          {
            type: 'repeat',
            params: { count: 4, editable: true },
            children: [
              {
                type: 'if_then',
                params: { condition: 'laser_ahead' },
                children: [{ type: 'turn_left', params: {} }]
              },
              { type: 'move_forward', params: {} }
            ]
          }
        ],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'repeat', params: { count: 4, editable: true } },
          { type: 'if_then', params: { condition: 'laser_ahead' } },
          { type: 'turn_right' },
          { type: 'turn_left' },
          { type: 'move_forward' }
        ],
        grid: {
          cols: 5,
          rows: 5,
          theme: 'bonus',
          start: { x: 0, y: 1, dir: 0 },
          goal: { x: 2, y: 3, type: 'star' },
          lasers: [[3, 1]],
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [2, 2],
            [2, 3]
          ]
        },
        validate(ctx) {
          if (ctx.reachedGoal) return { ok: true };
          return {
            ok: false,
            title: { en: 'Trace the Turn Direction', ta: 'திருப்பத் திசையைச் சரிபார்க்கவும்' },
            body: {
              en: 'Inside If [Laser Ahead] Then, replace Turn Left with Turn Right so the robot turns down toward the star.',
              ta: 'If [Laser Ahead] உள்ளே Turn Left-க்கு பதிலாக Turn Right வைக்கவும்.'
            }
          };
        }
      },

      /* ---------------- TASK 15 (BONUS LEVEL 3: COMBO) ---------------- */
      {
        id: 15,
        track: 'bonus',
        isBonus: true,
        isDebugTask: false,
        mode: 'grid',
        guided: false,
        optimalBlocks: 6,
        title: { en: 'Smart Collector Combo', ta: 'புத்திசாலி சேகரிப்பு காம்போ' },
        concept: { en: 'Nested Loop + If-Else', ta: 'For லூப் + If-Else காம்போ' },
        badge: { en: 'Bonus Level #3', ta: 'போனஸ் நிலை #3' },
        story: {
          en: 'A cosmic space bridge holds shimmering Energy Gems and dangerous Meteor Rocks! Handle both automatically in one clean loop.',
          ta: 'விண்வெளிப் பாலத்தில் ஆற்றல் ரத்தினங்களும் விண்கல் பாறைகளும் உள்ளன! ஒரே லூப்பில் இரண்டையும் புத்திசாலித்தனமாகக் கையாளுங்கள்.'
        },
        goal: {
          en: 'Use For i = 1 to 6 containing Move Forward and If [Gem Here] Then [Collect Gem] Else [Jump Over] to collect all 4 gems and clear every meteor.',
          ta: '"For i = 1 to 6" உள்ளே "Move Forward" மற்றும் "If [Gem Here] Then [Collect Gem] Else [Jump Over]" இணைத்து 4 ரத்தினங்களையும் சேகரிக்கவும்.'
        },
        outcome: {
          en: 'Compound Control Flow — handling two different dynamic events cleanly inside a single iteration loop.',
          ta: 'ஒரே லூப்பிற்குள் இரு வேறு நிகழ்வுகளை If-Else மூலம் சுத்தமாகக் கையாளுதல்.'
        },
        hints: {
          en: [
            'Place "For i = 1 to [6]" under Start.',
            'Inside For, add "Move Forward" first.',
            'Right below Move Forward (still inside For), add "If [Gem Here] Then ... Else" with Collect Gem in Then and Jump Over in Else!'
          ],
          ta: [
            'Start கீழ் "For i = 1 to [6]" வைக்கவும்.',
            'உள்ளே முதலில் "Move Forward" சேர்க்கவும்.',
            'அதன் கீழ் "If [Gem Here] Then ... Else" வைத்து Then-இல் Collect Gem, Else-இல் Jump Over வைக்கவும்!'
          ]
        },
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          { type: 'for_loop', params: { end: '6', placeholder: '6', editable: true } },
          { type: 'move_forward' },
          { type: 'if_else', params: { condition: 'gem_here' } },
          { type: 'collect_item', params: { itemKind: 'gem', customLabel: { en: 'Collect Gem', ta: 'ரத்தினம் சேகரி' } } },
          { type: 'jump_over' }
        ],
        grid: {
          cols: 11,
          rows: 3,
          theme: 'bonus',
          start: { x: 0, y: 1, dir: 0 },
          goal: null,
          rocks: [
            [4, 1],
            [8, 1]
          ],
          gems: [
            [1, 1],
            [2, 1],
            [6, 1],
            [10, 1]
          ],
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1],
            [7, 1],
            [8, 1],
            [9, 1],
            [10, 1]
          ]
        },
        validate(ctx) {
          if (ctx.collectedCount >= ctx.totalCollectibles && ctx.totalCollectibles > 0) {
            return { ok: true };
          }
          return {
            ok: false,
            title: { en: 'Collect All Energy Gems!', ta: 'அனைத்து ரத்தினங்களையும் சேகரிக்கவும்!' },
            body: {
              en: `Collected ${ctx.collectedCount} of ${ctx.totalCollectibles} gems. Inside For i = 1 to 6, put Move Forward followed by If [Gem Here] Then [Collect Gem] Else [Jump Over].`,
              ta: `${ctx.totalCollectibles} இல் ${ctx.collectedCount} ரத்தினங்கள் சேகரிக்கப்பட்டன. For i = 1 to 6 உள்ளே Move Forward மற்றும் If [Gem Here] Then [Collect Gem] Else [Jump Over] வைக்கவும்.`
            }
          };
        }
      },

      /* ---------------- TASK 16 (BONUS LEVEL 4: GRAND BOSS) ---------------- */
      {
        id: 16,
        track: 'bonus',
        isBonus: true,
        isDebugTask: false,
        mode: 'dual',
        guided: false,
        optimalBlocks: 7,
        title: { en: 'Grand Master Boss Challenge', ta: 'கிராண்ட் மாஸ்டர் பாஸ் சவால்' },
        concept: { en: 'Full-Stack Logical Synthesis', ta: 'முழு லாஜிக் ஒருங்கிணைப்பு' },
        badge: { en: 'Final Boss Arena', ta: 'இறுதி பாஸ் அரங்கம்' },
        story: {
          en: 'Welcome to the Final Boss Arena! Authenticate with secret code "999", patrol 5 tiles using a For loop to reach the Master Vault, and announce your victory with your name!',
          ta: 'இறுதி பாஸ் அரங்கத்திற்கு வருக! "999" என்ற ரகசியக் குறியீட்டைச் சரிபார்த்து, For லூப் மூலம் 5 படிகள் கடந்து மாஸ்டர் பெட்டகத்தைத் திறந்து உங்கள் பெயருடன் வெற்றிச் செய்தி காட்டுங்கள்!'
        },
        goal: {
          en: 'Independently combine Set Variable [code = "999"], Set Variable [heroName], If [code == "999"], a For i = 1 to 5 patrol loop, and a custom victory Message Box.',
          ta: 'code = "999", heroName, If [code == "999"], For i = 1 to 5 லூப் மற்றும் வெற்றிச் செய்திப் பெட்டியை நீங்களாகவே இணைத்து வெல்லுங்கள்.'
        },
        outcome: {
          en: 'Full-Stack Logical Synthesis — uniting variables, comparison, loops, conditionals, and output to earn the Gold Bonus Champion Badge!',
          ta: 'வேரியபிள், ஒப்பீடு, லூப், நிபந்தனை மற்றும் வெளியீடு அனைத்தையும் இணைக்கும் முழு நிரலாக்கத் திறன்!'
        },
        hints: null, // Final Boss: zero guided hints per curriculum_updates.md!
        initialBlocks: [{ type: 'start', params: {} }],
        toolbox: [
          { type: 'start', limit: 1 },
          {
            type: 'set_var',
            params: { varName: 'code', value: '', valueType: 'text', placeholder: '999' }
          },
          {
            type: 'set_var',
            params: { varName: 'heroName', value: '', valueType: 'text', placeholder: 'Your Name' }
          },
          { type: 'if_then', params: { condition: 'code_eq_999' } },
          { type: 'for_loop', params: { end: '5', placeholder: '5', editable: true } },
          { type: 'move_forward' },
          {
            type: 'show_message',
            params: { mode: 'concat', prefix: 'Master Vault Opened: ', varName: 'heroName', editable: false }
          },
          {
            type: 'show_message',
            params: { mode: 'literal', text: 'Champion Victory!', editable: true }
          }
        ],
        grid: {
          cols: 6,
          rows: 3,
          theme: 'bonus',
          start: { x: 0, y: 1, dir: 0 },
          goal: { x: 5, y: 1, type: 'vault_portal', allowPostLoop: true },
          paths: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1]
          ]
        },
        validate(ctx) {
          const hasPinCheck = !!findBlockByType(ctx.tree, 'if_then') || !!findBlockByType(ctx.tree, 'if_else');
          const pinValid = String(ctx.vars.code || '').trim() === '999' && hasPinCheck;
          const usedFor = !!findBlockByType(ctx.tree, 'for_loop');
          const reachedVault = ctx.reachedGoal;
          const hasVictoryMsg = ctx.messages.some((m) => String(m).trim().length > 0);

          if (pinValid && usedFor && reachedVault && hasVictoryMsg) {
            return { ok: true };
          }
          const missing = [];
          if (!pinValid) missing.push('Set code = "999" and check If [code == "999"]');
          if (!usedFor) missing.push('use a For loop patrol');
          if (!reachedVault) missing.push('reach the Master Vault (5 steps)');
          if (!hasVictoryMsg) missing.push('show a victory Message Box');

          return {
            ok: false,
            title: { en: 'Boss Vault Still Sealed', ta: 'மாஸ்டர் பெட்டகம் இன்னும் திறக்கவில்லை' },
            body: {
              en: `Still needed: ${missing.join(', ')}. Check the Mission Checklist on the left!`,
              ta: `இன்னும் தேவை: code = "999" + If சரிபார்ப்பு, For லூப் (5 படிகள்), மற்றும் வெற்றிச் செய்திப் பெட்டி.`
            }
          };
        }
      }
    ]
  };

  /* ========================================================================
     6. APPLICATION STATE
     ======================================================================== */
  const state = {
    lang: localStorage.getItem(LANG_KEY) === 'ta' ? 'ta' : 'en',
    currentView: 'onboarding', // 'onboarding' | 'map' | 'workspace' | 'closing'
    currentUserId: null,
    selectedAvatar: 'astronaut',
    trackFilter: 'all', // 'all' | 'track1' | 'track2' | 'bonus'
    practiceMode: false,

    // Active Workspace State
    currentTaskId: 1,
    workspaceBlocks: [],
    activeSlot: { parentId: 'root', branch: 'body' },
    hintOpen: false,
    pseudoCodeOpen: true,
    latestPseudoCodePlain: '',
    nextBlockUid: 1,

    // Live Stage Simulation State
    isRunning: false,
    runToken: 0,
    stage: {
      player: { x: 0, y: 0, dir: 0 },
      rocks: [],
      lasers: [],
      collectibles: [], // { x, y, kind, collected }
      messages: [],
      vars: {},
      reachedGoal: false,
      sceneSuccess: false
    },

    // Drag-and-Drop Payload
    dragPayload: null
  };

  /* ========================================================================
     7. UTILITY HELPERS & DATABASE (JSON-FIRST localStorage)
     ======================================================================== */
  function t(key, ...args) {
    const dict = I18N[state.lang] || I18N.en;
    const val = dict[key] !== undefined ? dict[key] : I18N.en[key];
    return typeof val === 'function' ? val(...args) : val;
  }

  function loc(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.en || '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function normalizeUserRecord(u) {
    if (!u || typeof u !== 'object') return u;
    if (!u.progress || typeof u.progress !== 'object') {
      u.progress = { unlockedLevel: 1, totalStars: 0, bonusStars: 0, completedLevels: {} };
    }
    if (!u.progress.completedLevels || typeof u.progress.completedLevels !== 'object') {
      u.progress.completedLevels = {};
    }
    const completed = u.progress.completedLevels;
    let coreStars = 0;
    let bonusStars = 0;
    let highestBonusDone = 12;

    Object.entries(completed).forEach(([idStr, info]) => {
      const id = Number(idStr);
      const stars = Number(info && info.stars) || 0;
      if (id >= 1 && id <= 12) coreStars += stars;
      if (id >= 13 && id <= 16) {
        bonusStars += stars;
        if (id > highestBonusDone) highestBonusDone = id;
      }
    });

    u.progress.totalStars = coreStars;
    u.progress.bonusStars = bonusStars;
    u.progress.unlockedLevel = Math.max(1, Math.min(12, Number(u.progress.unlockedLevel) || 1));

    const autoBonusAccess = Boolean(completed['6'] || completed['12'] || u.progress.bonusUnlocked);
    u.progress.bonusUnlocked = autoBonusAccess;
    u.progress.bonusUnlockedLevel = autoBonusAccess
      ? Math.max(13, Math.min(16, Math.max(Number(u.progress.bonusUnlockedLevel) || 13, highestBonusDone + 1)))
      : 12;
    return u;
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) return { users: [] };
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.users)) return { users: [] };
      parsed.users = parsed.users.map(normalizeUserRecord);
      return parsed;
    } catch (_e) {
      return { users: [] };
    }
  }

  function saveDB(db) {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (_e) {
      showToast('Storage quota exceeded on this browser.');
    }
  }

  function getCurrentUser() {
    if (!state.currentUserId) return null;
    const db = loadDB();
    return db.users.find((u) => u.userId === state.currentUserId) || null;
  }

  function updateCurrentUser(mutator) {
    const db = loadDB();
    const idx = db.users.findIndex((u) => u.userId === state.currentUserId);
    if (idx === -1) return null;
    mutator(db.users[idx]);
    normalizeUserRecord(db.users[idx]);
    db.users[idx].lastActive = new Date().toISOString();
    saveDB(db);
    return db.users[idx];
  }

  function getTaskById(id) {
    return COURSE_DATA.tasks.find((task) => task.id === Number(id)) || COURSE_DATA.tasks[0];
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  /* ========================================================================
     8. BLOCK TREE UTILITIES
     ======================================================================== */
  function createBlockNode(type, params = {}) {
    const cat = BLOCK_CATALOG[type];
    const uid = `blk_${state.nextBlockUid++}_${Date.now().toString(36)}`;
    const node = {
      uid,
      type,
      params: Object.assign({}, params)
    };
    if (cat && cat.isContainer) {
      node.body = [];
      if (cat.hasElse) node.elseBody = [];
    }
    return node;
  }

  function cloneBlockTreeWithFreshIds(list) {
    if (!Array.isArray(list)) return [];
    return list.map((b) => {
      const mergedParams = Object.assign({}, b.params || {});
      // Support flat schema shorthand (e.g. { type: 'repeat', count: 3, children: [...] })
      if (b.count !== undefined && mergedParams.count === undefined) mergedParams.count = b.count;
      const copy = createBlockNode(b.type, mergedParams);
      const innerBody = Array.isArray(b.body) ? b.body : Array.isArray(b.children) ? b.children : null;
      if (innerBody) copy.body = cloneBlockTreeWithFreshIds(innerBody);
      if (Array.isArray(b.elseBody)) copy.elseBody = cloneBlockTreeWithFreshIds(b.elseBody);
      return copy;
    });
  }

  function countBlocks(list) {
    let total = 0;
    for (const b of list) {
      total += 1;
      if (Array.isArray(b.body)) total += countBlocks(b.body);
      if (Array.isArray(b.elseBody)) total += countBlocks(b.elseBody);
    }
    return total;
  }

  function countBlocksByType(list, type) {
    let total = 0;
    for (const b of list) {
      if (b.type === type) total += 1;
      if (Array.isArray(b.body)) total += countBlocksByType(b.body, type);
      if (Array.isArray(b.elseBody)) total += countBlocksByType(b.elseBody, type);
    }
    return total;
  }

  function findBlockByType(list, type) {
    for (const b of list) {
      if (b.type === type) return b;
      if (Array.isArray(b.body)) {
        const hit = findBlockByType(b.body, type);
        if (hit) return hit;
      }
      if (Array.isArray(b.elseBody)) {
        const hit = findBlockByType(b.elseBody, type);
        if (hit) return hit;
      }
    }
    return null;
  }

  function findBlockByUid(list, uid) {
    for (const b of list) {
      if (b.uid === uid) return b;
      if (Array.isArray(b.body)) {
        const hit = findBlockByUid(b.body, uid);
        if (hit) return hit;
      }
      if (Array.isArray(b.elseBody)) {
        const hit = findBlockByUid(b.elseBody, uid);
        if (hit) return hit;
      }
    }
    return null;
  }

  function containsUid(node, targetUid) {
    if (!node) return false;
    if (node.uid === targetUid) return true;
    if (Array.isArray(node.body) && node.body.some((c) => containsUid(c, targetUid))) return true;
    if (Array.isArray(node.elseBody) && node.elseBody.some((c) => containsUid(c, targetUid))) return true;
    return false;
  }

  function removeBlockByUid(list, uid) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].uid === uid) {
        return list.splice(i, 1)[0];
      }
      if (Array.isArray(list[i].body)) {
        const removed = removeBlockByUid(list[i].body, uid);
        if (removed) return removed;
      }
      if (Array.isArray(list[i].elseBody)) {
        const removed = removeBlockByUid(list[i].elseBody, uid);
        if (removed) return removed;
      }
    }
    return null;
  }

  function getTargetArray(parentId, branch) {
    if (parentId === 'root') return state.workspaceBlocks;
    const parent = findBlockByUid(state.workspaceBlocks, parentId);
    if (!parent) return state.workspaceBlocks;
    if (branch === 'elseBody' && Array.isArray(parent.elseBody)) return parent.elseBody;
    if (Array.isArray(parent.body)) return parent.body;
    return state.workspaceBlocks;
  }

  function moveBlockRelative(uid, delta) {
    function helper(arr) {
      const idx = arr.findIndex((b) => b.uid === uid);
      if (idx !== -1) {
        const target = idx + delta;
        if (target >= 0 && target < arr.length) {
          const item = arr.splice(idx, 1)[0];
          arr.splice(target, 0, item);
        }
        return true;
      }
      for (const b of arr) {
        if (Array.isArray(b.body) && helper(b.body)) return true;
        if (Array.isArray(b.elseBody) && helper(b.elseBody)) return true;
      }
      return false;
    }
    helper(state.workspaceBlocks);
  }

  /* ========================================================================
     9. BACKUP EXPORT & IMPORT (.json)
     ======================================================================== */
  function exportBackupJson() {
    const db = loadDB();
    const payload = JSON.stringify(db, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `codequest_backup_${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t('backupSaved'));
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result || ''));
        if (!imported || !Array.isArray(imported.users)) {
          throw new Error('Invalid schema');
        }
        const current = loadDB();
        const byId = new Map(current.users.map((u) => [u.userId, u]));
        let validCount = 0;

        for (const u of imported.users) {
          if (!u || !u.userId || !u.name || !u.progress) continue;
          byId.set(u.userId, u);
          validCount++;
        }

        if (validCount === 0) throw new Error('No users found');
        saveDB({ users: Array.from(byId.values()) });
        showToast(t('backupLoaded', validCount));

        if (state.currentView === 'onboarding') {
          renderOnboarding();
        } else {
          renderHeader();
          if (state.currentView === 'map') renderSagaMap();
          if (state.currentView === 'closing') renderClosingView();
        }
      } catch (_err) {
        showToast(t('backupError'));
      }
    };
    reader.readAsText(file);
  }

  /* ========================================================================
     10. VIEW ROUTING & LANGUAGE UPDATES
     ======================================================================== */
  function setLanguage(lang) {
    state.lang = lang === 'ta' ? 'ta' : 'en';
    localStorage.setItem(LANG_KEY, state.lang);
    document.documentElement.lang = state.lang === 'ta' ? 'ta' : 'en';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    applyStaticTranslations();
    renderHeader();

    if (state.currentView === 'onboarding') renderOnboarding();
    if (state.currentView === 'map') renderSagaMap();
    if (state.currentView === 'workspace') renderWorkspace();
    if (state.currentView === 'closing') renderClosingView();
  }

  function applyStaticTranslations() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    setText('nav-map', t('navMap'));
    setText('nav-track1', t('navTrack1'));
    setText('nav-track2', t('navTrack2'));
    setText('nav-bonus', t('navBonus'));
    setText('nav-certificate', t('navCert'));
    setText('btn-switch-student', t('switchStudent'));
    setText('btn-export-backup-home', t('saveBackup'));
    setText('btn-import-backup-home', t('loadBackup'));
    setText('onboarding-eyebrow', t('eyebrow'));
    setText('welcome-heading', t('heroTitle'));
    setText('welcome-subtitle', t('heroSubtitle'));
    setText('overview-track1-title', t('track1Title'));
    setText('overview-track1-desc', t('track1Desc'));
    setText('overview-track2-title', t('track2Title'));
    setText('overview-track2-desc', t('track2Desc'));
    setText('overview-track3-title', t('track3Title'));
    setText('overview-track3-desc', t('track3Desc'));
    setText('returning-heading', t('continueLearning'));
    setText('btn-quick-resume', t('resumeBtn'));
    setText('register-heading', t('startAdventure'));
    setText('register-subtext', t('registerSub'));
    setText('label-reg-name', t('studentName'));
    setText('label-reg-grade', t('gradeLabel'));
    setText('label-reg-avatar', t('chooseAvatar'));
    setText('btn-start-adventure', t('createBegin'));

    const quickInput = document.getElementById('input-quick-name');
    if (quickInput) quickInput.placeholder = t('quickPlaceholder');

    setText('btn-export-backup-map', t('saveBackupShort'));
    setText('btn-import-backup-map', t('loadBackup'));
    setText('zone1-kicker', t('zone1Kicker'));
    setText('zone1-title', t('zone1Title'));
    setText('zone2-kicker', t('zone2Kicker'));
    setText('zone2-title', t('zone2Title'));
    setText('zone3-kicker', t('zone3Kicker'));
    setText('zone3-title', t('zone3Title'));
    setText('btn-unlock-bonus-early', t('unlockBonusEarly'));

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      const f = btn.dataset.trackFilter;
      if (f === 'all') btn.textContent = t('filterAll');
      if (f === 'track1') btn.textContent = t('filterT1');
      if (f === 'track2') btn.textContent = t('filterT2');
      if (f === 'bonus') btn.textContent = t('filterBonus');
    });

    setText('btn-back-to-map', t('backToMap'));
    setText('btn-prev-level', t('prevBtn'));
    setText('btn-next-level-nav', t('nextBtn'));
    setText('brief-story-heading', t('storyHeading'));
    setText('brief-goal-heading', t('goalHeading'));
    setText('brief-checklist-heading', t('checklistHeading'));
    setText('brief-outcome-heading', t('outcomeHeading'));
    setText('toolbox-heading', t('toolboxTitle'));
    setText('toolbox-tip', t('toolboxTip'));
    setText('canvas-heading', t('canvasTitle'));
    setText('btn-reset-buggy', t('resetBuggyCode'));
    setText('pseudocode-title', t('pseudoTitle'));
    setText('btn-copy-pseudocode', t('copyCode'));
    setText('btn-toggle-pseudocode', state.pseudoCodeOpen ? t('hideCode') : t('showCode'));
    setText('stage-heading', t('stageTitle'));
    setText('btn-reset-stage', t('resetStage'));
    setText('console-label', t('consoleLabel'));
    setText('vars-heading', t('varsHeading'));

    setText('btn-victory-replay', t('replayTask'));
    setText('btn-victory-map', t('navMap'));
    setText('btn-closing-back-map', t('backToMap'));
    setText('practice-mode-text', t('practiceModeLabel'));
    setText('btn-download-cert-svg', t('downloadCert'));
    setText('btn-print-cert', t('printCert'));
    setText('sum-label-completed', t('sumCompleted'));
    setText('sum-label-stars', t('sumStars'));
    setText('sum-label-track1', t('sumTrack1'));
    setText('sum-label-track2', t('sumTrack2'));
    setText('sum-label-bonus', t('sumBonus'));
    setText('cert-subtitle', t('certSubtitle'));
    setText('cert-main-title', t('certTitle'));
    setText('cert-presented-to', t('certPresented'));
    setText('cert-achievement-text', t('certDesc'));
    setText('cert-label-grade', t('certGrade'));
    setText('cert-label-stars', t('certStars'));
    setText('cert-label-date', t('certDate'));
    setText('cert-sig-role', t('certSigRole'));
    setText('cert-status-label', t('certVerified'));
    setText('btn-replay-track1', t('replayT1'));
    setText('btn-replay-track2', t('replayT2'));
    setText('btn-replay-bonus', t('replayBonus'));
  }

  function showView(viewName) {
    stopExecution();
    state.currentView = viewName;

    const header = document.getElementById('app-header');
    header.classList.toggle('hidden', viewName === 'onboarding');

    ['onboarding', 'map', 'workspace', 'closing'].forEach((name) => {
      const el = document.getElementById(`view-${name}`);
      if (el) el.classList.toggle('hidden', name !== viewName);
    });

    updateHeaderNavActive();
    renderHeader();

    if (viewName === 'onboarding') renderOnboarding();
    if (viewName === 'map') renderSagaMap();
    if (viewName === 'workspace') renderWorkspace();
    if (viewName === 'closing') renderClosingView();

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateHeaderNavActive() {
    document.getElementById('nav-map').classList.toggle(
      'active',
      state.currentView === 'map' && state.trackFilter === 'all'
    );
    document.getElementById('nav-track1').classList.toggle(
      'active',
      state.currentView === 'map' && state.trackFilter === 'track1'
    );
    document.getElementById('nav-track2').classList.toggle(
      'active',
      state.currentView === 'map' && state.trackFilter === 'track2'
    );
    document.getElementById('nav-bonus').classList.toggle(
      'active',
      state.currentView === 'map' && state.trackFilter === 'bonus'
    );
    document.getElementById('nav-certificate').classList.toggle(
      'active',
      state.currentView === 'closing'
    );
  }

  function renderHeader() {
    const user = getCurrentUser();
    if (!user) return;
    document.getElementById('header-avatar').innerHTML = getAvatarSvg(user.avatar);
    document.getElementById('header-student-name').textContent = user.name;
    const totalEarned = (user.progress.totalStars || 0) + (user.progress.bonusStars || 0);
    document.getElementById('header-student-meta').textContent = `${totalEarned} / 48 ★`;
  }

  /* ========================================================================
     11. PHASE 1: ONBOARDING & RETURNING STUDENT LOGIN
     ======================================================================== */
  function renderOnboarding() {
    const db = loadDB();
    const users = [...db.users].sort((a, b) =>
      String(b.lastActive || '').localeCompare(String(a.lastActive || ''))
    );

    const countEl = document.getElementById('saved-count-label');
    countEl.textContent = t('savedProfiles', users.length);

    const grid = document.getElementById('saved-profiles-grid');
    grid.innerHTML = '';

    if (users.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-profiles-note';
      empty.textContent = t('emptyProfiles');
      grid.appendChild(empty);
    } else {
      users.forEach((u) => {
        const doneCount = Object.keys(u.progress.completedLevels || {}).length;
        const pct = Math.round((doneCount / COURSE_DATA.tasks.length) * 100);
        const allStars = (u.progress.totalStars || 0) + (u.progress.bonusStars || 0);

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'profile-card';
        card.innerHTML = `
          <span class="profile-avatar-lg">${getAvatarSvg(u.avatar)}</span>
          <span class="profile-card-info">
            <span class="profile-card-name">${escapeHtml(u.name)}</span>
            <span class="profile-card-meta tabular-nums">Grade ${u.grade} · ${pct}% · ${allStars} ★</span>
            <span class="profile-mini-bar"><span class="profile-mini-fill" style="width:${pct}%"></span></span>
          </span>
        `;
        card.addEventListener('click', () => loginAsUser(u.userId));
        grid.appendChild(card);
      });
    }

    renderAvatarPicker();
    updateGradeHint();
  }

  function renderAvatarPicker() {
    const picker = document.getElementById('avatar-picker');
    picker.innerHTML = '';
    AVATARS.forEach((av) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `avatar-option ${state.selectedAvatar === av.id ? 'selected' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(state.selectedAvatar === av.id));
      btn.innerHTML = `
        ${av.svg}
        <span class="avatar-option-label">${escapeHtml(loc(av.label))}</span>
      `;
      btn.addEventListener('click', () => {
        state.selectedAvatar = av.id;
        renderAvatarPicker();
      });
      picker.appendChild(btn);
    });
  }

  function updateGradeHint() {
    const gradeSelect = document.getElementById('reg-grade');
    const hint = document.getElementById('grade-track-note');
    if (!gradeSelect || !hint) return;
    const grade = Number(gradeSelect.value);
    hint.textContent = grade >= 6 ? t('gradeHintTrack2') : t('gradeHintTrack1');
  }

  function loginAsUser(userId) {
    const db = loadDB();
    const user = db.users.find((u) => u.userId === userId);
    if (!user) return;
    user.lastActive = new Date().toISOString();
    saveDB(db);
    state.currentUserId = user.userId;
    state.trackFilter = user.grade >= 6 && Object.keys(user.progress.completedLevels || {}).length === 0
      ? 'track2'
      : 'all';
    showView('map');
  }

  function handleRegisterSubmit(e) {
    e.preventDefault();
    const nameInput = document.getElementById('reg-name');
    const gradeSelect = document.getElementById('reg-grade');
    const errEl = document.getElementById('reg-error');

    const cleanName = nameInput.value.trim();
    if (!cleanName) {
      errEl.textContent = t('errNameRequired');
      errEl.classList.remove('hidden');
      nameInput.focus();
      return;
    }
    errEl.classList.add('hidden');

    const grade = Number(gradeSelect.value) || 5;
    const db = loadDB();

    // If same name already exists (case-insensitive), resume directly for kid-friendly ease
    const existing = db.users.find((u) => u.name.toLowerCase() === cleanName.toLowerCase());
    if (existing) {
      loginAsUser(existing.userId);
      return;
    }

    const now = new Date().toISOString();
    const newUser = {
      userId: `stu_${Date.now()}`,
      name: cleanName,
      grade,
      avatar: state.selectedAvatar,
      createdAt: now,
      lastActive: now,
      progress: {
        // Grades 6-8 start ready for Track 2 (level 7 unlocked + Track 1 accessible for review)
        unlockedLevel: grade >= 6 ? 7 : 1,
        totalStars: 0,
        completedLevels: {}
      }
    };

    db.users.push(newUser);
    saveDB(db);

    nameInput.value = '';
    state.currentUserId = newUser.userId;
    state.trackFilter = grade >= 6 ? 'track2' : 'all';
    showView('map');
  }

  function handleQuickLogin(e) {
    e.preventDefault();
    const input = document.getElementById('input-quick-name');
    const query = input.value.trim().toLowerCase();
    if (!query) return;

    const db = loadDB();
    const match = db.users.find((u) => u.name.toLowerCase() === query) ||
      db.users.find((u) => u.name.toLowerCase().includes(query));

    if (match) {
      input.value = '';
      loginAsUser(match.userId);
    } else {
      showToast(t('errProfileNotFound'));
    }
  }

  /* ========================================================================
     12. PHASE 2: GAMIFIED SAGA LEVEL MAP (TRACKS 1, 2 & BONUS ARENA)
     ======================================================================== */
  function isBonusArenaAccessible(user) {
    if (state.practiceMode) return true;
    const completed = user.progress.completedLevels || {};
    return Boolean(user.progress.bonusUnlocked || completed['6'] || completed['12']);
  }

  function isLevelUnlocked(user, levelId) {
    if (state.practiceMode) return true;
    if (levelId >= 13) {
      if (!isBonusArenaAccessible(user)) return false;
      return levelId <= (user.progress.bonusUnlockedLevel || 13);
    }
    return levelId <= (user.progress.unlockedLevel || 1);
  }

  function getNextPlayableLevel(user) {
    const completed = user.progress.completedLevels || {};
    const unlockedCore = state.practiceMode ? 12 : user.progress.unlockedLevel || 1;
    const startSearch = user.grade >= 6 ? 7 : 1;
    for (let id = startSearch; id <= unlockedCore; id++) {
      if (!completed[String(id)]) return id;
    }
    for (let id = 1; id <= unlockedCore; id++) {
      if (!completed[String(id)]) return id;
    }
    if (isBonusArenaAccessible(user)) {
      const unlockedBonus = state.practiceMode ? 16 : user.progress.bonusUnlockedLevel || 13;
      for (let id = 13; id <= unlockedBonus; id++) {
        if (!completed[String(id)]) return id;
      }
    }
    return Math.min(16, isBonusArenaAccessible(user) ? 16 : unlockedCore);
  }

  function renderSagaMap() {
    const user = getCurrentUser();
    if (!user) {
      showView('onboarding');
      return;
    }

    const completed = user.progress.completedLevels || {};
    const completedIds = Object.keys(completed).map(Number);
    const doneCount = completedIds.length;
    const pct = Math.round((doneCount / COURSE_DATA.tasks.length) * 100);

    document.getElementById('map-greeting').textContent = t('welcomeBack', user.name);
    document.getElementById('map-progress-meta').textContent = t(
      'mapProgress',
      user.grade,
      doneCount,
      user.progress.totalStars || 0,
      user.progress.bonusStars || 0
    );
    document.getElementById('map-progress-fill').style.width = `${pct}%`;

    const nextId = getNextPlayableLevel(user);
    const nextTask = getTaskById(nextId);
    const playNextBtn = document.getElementById('btn-play-next-level');
    if (doneCount >= COURSE_DATA.tasks.length) {
      document.getElementById('map-next-label').textContent = t('allCompleteLabel');
      playNextBtn.textContent = t('viewCertificate');
      playNextBtn.onclick = () => showView('closing');
    } else {
      document.getElementById('map-next-label').textContent = t(
        'nextMission',
        nextTask.id,
        loc(nextTask.title)
      );
      playNextBtn.textContent = t('playNextTask');
      playNextBtn.onclick = () => openTask(nextId);
    }

    // Filter buttons & zones visibility
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.trackFilter === state.trackFilter);
    });
    document.getElementById('zone-track1').classList.toggle(
      'hidden',
      state.trackFilter !== 'all' && state.trackFilter !== 'track1'
    );
    document.getElementById('zone-track2').classList.toggle(
      'hidden',
      state.trackFilter !== 'all' && state.trackFilter !== 'track2'
    );
    document.getElementById('zone-bonus').classList.toggle(
      'hidden',
      state.trackFilter !== 'all' && state.trackFilter !== 'bonus'
    );

    const t1Done = completedIds.filter((id) => id >= 1 && id <= 6).length;
    const t2Done = completedIds.filter((id) => id >= 7 && id <= 12).length;
    const bonusDone = completedIds.filter((id) => id >= 13 && id <= 16).length;
    document.getElementById('zone1-stats').textContent = t('zoneStats', t1Done);
    document.getElementById('zone2-stats').textContent = t('zoneStats', t2Done);
    document.getElementById('zone3-stats').textContent = t(
      'zoneBonusStats',
      bonusDone,
      user.progress.bonusStars || 0
    );

    const unlockEarlyBtn = document.getElementById('btn-unlock-bonus-early');
    unlockEarlyBtn.classList.toggle('hidden', isBonusArenaAccessible(user));

    document.getElementById('map-lock-notice').classList.add('hidden');

    renderSagaZone('saga-board-track1', COURSE_DATA.tasks.slice(0, 6), user, nextId, '#10B981', false);
    renderSagaZone('saga-board-track2', COURSE_DATA.tasks.slice(6, 12), user, nextId, '#6366F1', false);
    renderSagaZone('saga-board-bonus', COURSE_DATA.tasks.slice(12, 16), user, nextId, '#9333EA', true);
    updateHeaderNavActive();
  }

  function renderSagaZone(containerId, tasks, user, currentPlayNextId, trailColor, isBonusZone) {
    const board = document.getElementById(containerId);
    board.innerHTML = '';

    const trailSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    trailSvg.setAttribute('class', 'saga-trail-svg');

    if (isBonusZone) {
      trailSvg.setAttribute('viewBox', '0 0 900 150');
      trailSvg.setAttribute('preserveAspectRatio', 'none');
      trailSvg.innerHTML = `
        <path d="M 110 56 C 260 18, 360 94, 480 56 C 600 18, 700 84, 790 56"
          fill="none" stroke="${trailColor}" stroke-opacity="0.24" stroke-width="14" stroke-linecap="round" />
        <path d="M 110 56 C 260 18, 360 94, 480 56 C 600 18, 700 84, 790 56"
          fill="none" stroke="#D97706" stroke-opacity="0.65" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round" />
      `;
    } else {
      trailSvg.setAttribute('viewBox', '0 0 900 280');
      trailSvg.setAttribute('preserveAspectRatio', 'none');
      trailSvg.innerHTML = `
        <path d="M 150 56 L 750 56 C 835 56, 835 212, 750 212 L 150 212"
          fill="none" stroke="${trailColor}" stroke-opacity="0.26" stroke-width="14" stroke-linecap="round" />
        <path d="M 150 56 L 750 56 C 835 56, 835 212, 750 212 L 150 212"
          fill="none" stroke="${trailColor}" stroke-opacity="0.6" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round" />
      `;
    }
    board.appendChild(trailSvg);

    const grid = document.createElement('div');
    grid.className = `saga-nodes-grid ${isBonusZone ? 'saga-nodes-grid-bonus' : ''}`;

    const visualOrder = isBonusZone
      ? tasks
      : [tasks[0], tasks[1], tasks[2], tasks[5], tasks[4], tasks[3]];

    visualOrder.forEach((task) => {
      const completedInfo = (user.progress.completedLevels || {})[String(task.id)];
      const unlocked = isLevelUnlocked(user, task.id);
      const isCurrent = unlocked && task.id === currentPlayNextId && !completedInfo;

      let stateClass = 'state-locked';
      if (completedInfo) stateClass = 'state-completed';
      else if (isCurrent) stateClass = 'state-current';
      else if (unlocked) stateClass = 'state-unlocked';

      const slot = document.createElement('div');
      slot.className = 'saga-node-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `saga-node-btn ${isBonusZone ? 'bonus-node' : ''} ${stateClass}`;
      btn.setAttribute('aria-label', `Task ${task.id}: ${loc(task.title)}`);
      btn.innerHTML = unlocked ? `${task.id}` : lockSvg();

      btn.addEventListener('click', () => {
        if (!unlocked) {
          btn.classList.remove('node-shake');
          void btn.offsetWidth;
          btn.classList.add('node-shake');
          const notice = document.getElementById('map-lock-notice');
          notice.textContent =
            task.isBonus && !isBonusArenaAccessible(user)
              ? t('lockedBonusMsg')
              : t('lockedMsg', task.id - 1);
          notice.classList.remove('hidden');
          return;
        }
        openTask(task.id);
      });

      const starsRow = document.createElement('div');
      starsRow.className = 'node-stars-row';
      const earned = completedInfo ? completedInfo.stars : 0;
      for (let s = 1; s <= 3; s++) {
        starsRow.innerHTML += starSvg(s <= earned, 16);
      }

      const titleEl = document.createElement('div');
      titleEl.className = 'node-title';
      titleEl.textContent = `${task.id}. ${loc(task.title)}`;

      const conceptEl = document.createElement('div');
      conceptEl.className = 'node-concept';
      conceptEl.textContent = loc(task.concept);

      slot.appendChild(btn);
      slot.appendChild(starsRow);
      slot.appendChild(titleEl);
      slot.appendChild(conceptEl);
      grid.appendChild(slot);
    });

    board.appendChild(grid);
  }

  /* ========================================================================
     13. PHASE 3: INTERACTIVE CODING WORKSPACE & DRAG-AND-DROP BLOCKS
     ======================================================================== */
  function openTask(taskId) {
    const user = getCurrentUser();
    if (!user) return;
    if (!isLevelUnlocked(user, taskId)) {
      const task = getTaskById(taskId);
      showToast(task.isBonus && !isBonusArenaAccessible(user) ? t('lockedBonusMsg') : t('lockedMsg', taskId - 1));
      return;
    }

    state.currentTaskId = Number(taskId);
    const task = getTaskById(state.currentTaskId);

    // Restore student's saved blocks if completed, else load task initialBlocks (including pre-loaded buggy code!)
    const saved = (user.progress.completedLevels || {})[String(task.id)];
    if (saved && Array.isArray(saved.savedBlocks) && saved.savedBlocks.length > 0) {
      state.workspaceBlocks = cloneBlockTreeWithFreshIds(saved.savedBlocks);
    } else {
      state.workspaceBlocks = cloneBlockTreeWithFreshIds(task.initialBlocks || []);
    }

    state.hintOpen = Boolean(task.guided);
    state.activeSlot = { parentId: 'root', branch: 'body' };
    resetStageState();
    showView('workspace');
  }

  function renderWorkspace() {
    const user = getCurrentUser();
    const task = getTaskById(state.currentTaskId);
    if (!user || !task) return;

    // Subbar & navigation
    document.getElementById('ws-level-crumb').textContent = `Task ${task.id} · ${loc(task.title)}`;
    const usedBlocks = countBlocks(state.workspaceBlocks);
    document.getElementById('ws-block-par').textContent = t('blocksPar', usedBlocks, task.optimalBlocks);

    const prevBtn = document.getElementById('btn-prev-level');
    const nextBtn = document.getElementById('btn-next-level-nav');
    prevBtn.disabled = task.id <= 1 || !isLevelUnlocked(user, task.id - 1);
    nextBtn.disabled = task.id >= COURSE_DATA.tasks.length || !isLevelUnlocked(user, task.id + 1);

    // Debug Task controls: show "Reset Buggy Code" alongside "Clear All"
    const resetBuggyBtn = document.getElementById('btn-reset-buggy');
    const resetCodeBtn = document.getElementById('btn-reset-code');
    if (task.isDebugTask) {
      resetBuggyBtn.classList.remove('hidden');
      resetBuggyBtn.textContent = t('resetBuggyCode');
      resetCodeBtn.textContent = t('clearAllCode');
    } else {
      resetBuggyBtn.classList.add('hidden');
      resetCodeBtn.textContent = t('resetCode');
    }

    // Left panel: Mission Brief
    const trackInfo = COURSE_DATA.tracks[task.track];
    document.getElementById('ws-track-meta').textContent =
      `${loc(trackInfo.name)} · ${loc(task.badge)}`;
    document.getElementById('ws-task-title').textContent = `Task ${task.id}: ${loc(task.title)}`;
    document.getElementById('ws-story-text').textContent = loc(task.story);
    document.getElementById('ws-goal-text').textContent = loc(task.goal);
    document.getElementById('ws-outcome-text').textContent = loc(task.outcome);

    // Capstone / Final Boss checklist (Tasks 12 & 16)
    renderChecklist(task);

    // Hint Section
    const hintSection = document.getElementById('ws-hint-section');
    const hintToggle = document.getElementById('btn-toggle-hint');
    const hintContent = document.getElementById('ws-hint-content');
    const hintSteps = document.getElementById('ws-hint-steps');

    if (task.hints) {
      hintSection.classList.remove('hidden');
      hintToggle.textContent = state.hintOpen ? t('hideHint') : t('showHint');
      hintContent.classList.toggle('hidden', !state.hintOpen);
      hintSteps.innerHTML = '';
      (task.hints[state.lang] || task.hints.en).forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        hintSteps.appendChild(li);
      });
    } else {
      hintSection.classList.add('hidden');
    }

    renderToolbox(task);
    renderWorkspaceCanvas(task);
    renderPseudoCode();
    renderStage(task);
    updateRunButtonUi();
  }

  function renderChecklist(task) {
    const box = document.getElementById('ws-checklist-box');
    const list = document.getElementById('ws-checklist-list');
    if (task.id !== 12 && task.id !== 16) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');

    let items = [];
    if (task.id === 12) {
      const collected = state.stage.collectibles.filter((c) => c.collected).length;
      items = [
        {
          done: collected >= 3,
          text:
            state.lang === 'ta'
              ? `3 ஆற்றல் படிகங்களைச் சேகரி (${collected}/3)`
              : `Collect 3 Energy Crystals (${collected}/3)`
        },
        {
          done: state.stage.reachedGoal,
          text: state.lang === 'ta' ? 'போர்ட்டலை அடை' : 'Reach the Temple Portal'
        },
        {
          done: state.stage.messages.length > 0,
          text: state.lang === 'ta' ? 'வெற்றிச் செய்திப் பெட்டியைக் காட்டு' : 'Display a Victory Message Box'
        }
      ];
    } else {
      const codeOk = String(state.stage.vars.code || '').trim() === '999';
      const hasFor = !!findBlockByType(state.workspaceBlocks, 'for_loop');
      items = [
        {
          done: codeOk,
          text: state.lang === 'ta' ? 'ரகசியக் குறியீடு code = "999" அமை' : 'Verify Secret Code (code == "999")'
        },
        {
          done: hasFor && state.stage.reachedGoal,
          text: state.lang === 'ta' ? 'For லூப் மூலம் மாஸ்டர் பெட்டகத்தை அடை' : 'Patrol to Master Vault with a For Loop'
        },
        {
          done: state.stage.messages.length > 0,
          text: state.lang === 'ta' ? 'தனிப்பயன் வெற்றிச் செய்தி காட்டு' : 'Show Custom Victory Message Box'
        }
      ];
    }

    list.innerHTML = items
      .map(
        (it) =>
          `<li class="${it.done ? 'done' : ''}"><span>${it.done ? '✓' : '○'}</span><span>${escapeHtml(it.text)}</span></li>`
      )
      .join('');
  }

  function renderToolbox(task) {
    const container = document.getElementById('toolbox-list');
    container.innerHTML = '';

    // Group toolbox entries by category for Scratch-style clarity
    const order = ['event', 'variable', 'control', 'logic', 'action'];
    const grouped = new Map();
    task.toolbox.forEach((def, idx) => {
      const cat = BLOCK_CATALOG[def.type].category;
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push({ def, idx });
    });

    order.forEach((cat) => {
      if (!grouped.has(cat)) return;
      const groupEl = document.createElement('div');
      groupEl.className = 'toolbox-group';

      const labelEl = document.createElement('div');
      labelEl.className = 'toolbox-group-label';
      labelEl.textContent = t('catLabels')[cat];
      groupEl.appendChild(labelEl);

      grouped.get(cat).forEach(({ def, idx }) => {
        const used = countBlocksByType(state.workspaceBlocks, def.type);
        const hasLimit = typeof def.limit === 'number';
        const remaining = hasLimit ? Math.max(0, def.limit - used) : Infinity;
        const depleted = remaining <= 0;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `toolbox-block cat-${cat} ${depleted ? 'is-depleted' : ''}`;
        btn.draggable = !depleted;
        btn.disabled = depleted;

        const titleSpan = document.createElement('span');
        titleSpan.textContent = getToolboxDisplayLabel(def);
        btn.appendChild(titleSpan);

        if (hasLimit) {
          const lim = document.createElement('span');
          lim.className = 'toolbox-limit';
          lim.textContent = `${remaining}/${def.limit}`;
          btn.appendChild(lim);
        }

        // Drag start from toolbox
        btn.addEventListener('dragstart', (ev) => {
          if (depleted) {
            ev.preventDefault();
            return;
          }
          state.dragPayload = { source: 'toolbox', toolboxIdx: idx };
          ev.dataTransfer.effectAllowed = 'copy';
          ev.dataTransfer.setData('text/plain', `toolbox:${idx}`);
        });

        btn.addEventListener('dragend', () => {
          state.dragPayload = null;
          clearAllDragHighlights();
        });

        // One-click snap for touch / accessibility / young learners
        btn.addEventListener('click', () => {
          if (depleted || state.isRunning) return;
          const targetParent =
            state.activeSlot.parentId !== 'root' &&
            findBlockByUid(state.workspaceBlocks, state.activeSlot.parentId)
              ? state.activeSlot.parentId
              : 'root';
          const targetBranch = targetParent === 'root' ? 'body' : state.activeSlot.branch;
          addBlockFromToolbox(def, targetParent, targetBranch, null);
        });

        groupEl.appendChild(btn);
      });

      container.appendChild(groupEl);
    });
  }

  function getToolboxDisplayLabel(def) {
    const base = loc(BLOCK_CATALOG[def.type].label);
    const p = def.params || {};
    if (def.type === 'show_message') {
      if (p.mode === 'concat') return `${base} ["${p.prefix}" + ${p.varName}]`;
      if (p.mode === 'var') return `${base} [${p.varName}]`;
      return `${base} ["${p.text}"]`;
    }
    if (def.type === 'repeat') return `${base} [${p.count || 3}]`;
    if (def.type === 'for_loop') return `${base} [${p.end || 'N'}]`;
    if (def.type === 'if_then') return `${base} [${loc(CONDITION_LABELS[p.condition])}]`;
    if (def.type === 'if_else') return `${base} [${loc(CONDITION_LABELS[p.condition])}] Else`;
    if (def.type === 'set_var') return `${base} [${p.varName}]`;
    if (def.type === 'collect_item' && p.customLabel) return loc(p.customLabel);
    return base;
  }

  function addBlockFromToolbox(def, parentId, branch, insertIndex) {
    // Enforce block limit
    if (typeof def.limit === 'number') {
      const used = countBlocksByType(state.workspaceBlocks, def.type);
      if (used >= def.limit) return;
    }

    const newNode = createBlockNode(def.type, def.params || {});
    if (def.type === 'start') {
      // Start block always snaps neatly to the top of the program
      state.workspaceBlocks.unshift(newNode);
    } else {
      const arr = getTargetArray(parentId, branch);
      if (typeof insertIndex === 'number' && insertIndex >= 0 && insertIndex <= arr.length) {
        arr.splice(insertIndex, 0, newNode);
      } else {
        arr.push(newNode);
      }
    }

    // If a container block was just added, focus its inner slot for effortless click-snapping
    const meta = BLOCK_CATALOG[def.type];
    if (meta && meta.isContainer) {
      state.activeSlot = { parentId: newNode.uid, branch: 'body' };
    }
    renderWorkspace();
  }

  function renderWorkspaceCanvas(task) {
    const container = document.getElementById('workspace-blocks');
    container.innerHTML = '';

    if (state.workspaceBlocks.length === 0) {
      const hint = document.createElement('div');
      hint.className = 'workspace-empty-hint';
      hint.textContent = t('emptyWorkspace');
      container.appendChild(hint);
    } else {
      renderBlockList(state.workspaceBlocks, container, 'root', 'body');
    }

    // Guided Tutorial Ghost Outline (Tasks 1–3 when hint is open)
    const ghostWrap = document.getElementById('ghost-guide-container');
    if (task.guided && task.ghostGuide && state.hintOpen) {
      ghostWrap.classList.remove('hidden');
      ghostWrap.innerHTML = `<div class="ghost-guide-title">${escapeHtml(t('guideTitle'))}</div>`;
      task.ghostGuide.forEach((g) => {
        const gb = document.createElement('div');
        gb.className = `ghost-block ${g.indent ? 'ghost-indent' : ''}`;
        gb.textContent = g.label;
        ghostWrap.appendChild(gb);
      });
    } else {
      ghostWrap.classList.add('hidden');
    }
  }

  function renderBlockList(list, parentDom, parentId, branch) {
    list.forEach((block, index) => {
      // Gap drop target before each block for crisp drag reordering
      const gapBefore = createDropGap(parentId, branch, index);
      parentDom.appendChild(gapBefore);

      const blockEl = renderSingleBlock(block, index, list.length);
      parentDom.appendChild(blockEl);
    });

    // Final gap drop target at the end of this list
    const gapEnd = createDropGap(parentId, branch, list.length);
    parentDom.appendChild(gapEnd);
  }

  function createDropGap(parentId, branch, insertIndex) {
    const gap = document.createElement('div');
    gap.className = 'drop-gap-target';
    gap.addEventListener('dragover', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      gap.classList.add('drag-over');
    });
    gap.addEventListener('dragleave', () => {
      gap.classList.remove('drag-over');
    });
    gap.addEventListener('drop', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      clearAllDragHighlights();
      handleDropAt(parentId, branch, insertIndex);
    });
    return gap;
  }

  function renderSingleBlock(block, index, siblingCount) {
    const meta = BLOCK_CATALOG[block.type];
    const el = document.createElement('div');
    el.className = `ws-block cat-${meta.category} block-type-${block.type} ${
      meta.isContainer ? 'ws-block-container' : ''
    }`;
    el.dataset.uid = block.uid;
    el.draggable = true;

    el.addEventListener('dragstart', (ev) => {
      // Don't hijack drag when user is selecting text inside an input
      if (ev.target && ev.target.tagName === 'INPUT') {
        ev.preventDefault();
        return;
      }
      ev.stopPropagation();
      state.dragPayload = { source: 'workspace', uid: block.uid };
      el.classList.add('is-dragging');
      ev.dataTransfer.effectAllowed = 'move';
      ev.dataTransfer.setData('text/plain', `workspace:${block.uid}`);
    });

    el.addEventListener('dragend', () => {
      el.classList.remove('is-dragging');
      state.dragPayload = null;
      clearAllDragHighlights();
    });

    // Header row inside block
    const row = document.createElement('div');
    row.className = 'ws-block-row';

    const grip = document.createElement('span');
    grip.className = 'block-drag-grip';
    grip.textContent = '⋮⋮';
    grip.setAttribute('aria-hidden', 'true');
    row.appendChild(grip);

    const labelWrap = document.createElement('div');
    labelWrap.className = 'block-label-text';
    populateBlockHeaderContent(block, labelWrap);
    row.appendChild(labelWrap);

    // Inline Reorder & Delete Controls
    const ctrls = document.createElement('div');
    ctrls.className = 'block-controls';

    if (index > 0) {
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'block-ctrl-btn';
      upBtn.title = 'Move Up';
      upBtn.textContent = '↑';
      upBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (state.isRunning) return;
        moveBlockRelative(block.uid, -1);
        renderWorkspace();
      });
      ctrls.appendChild(upBtn);
    }

    if (index < siblingCount - 1) {
      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'block-ctrl-btn';
      downBtn.title = 'Move Down';
      downBtn.textContent = '↓';
      downBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (state.isRunning) return;
        moveBlockRelative(block.uid, 1);
        renderWorkspace();
      });
      ctrls.appendChild(downBtn);
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'block-ctrl-btn btn-del';
    delBtn.title = 'Delete Block';
    delBtn.textContent = '×';
    delBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (state.isRunning) return;
      removeBlockByUid(state.workspaceBlocks, block.uid);
      renderWorkspace();
    });
    ctrls.appendChild(delBtn);

    row.appendChild(ctrls);
    el.appendChild(row);

    // Nested C-Block Body Slot(s)
    if (meta.isContainer) {
      const bodySlot = createNestedSlot(block.uid, 'body', block.body || []);
      el.appendChild(bodySlot);

      if (meta.hasElse) {
        const elseBar = document.createElement('div');
        elseBar.className = 'block-else-bar';
        elseBar.textContent = state.lang === 'ta' ? 'இல்லையெனில் (Else)' : 'Else';
        el.appendChild(elseBar);

        const elseSlot = createNestedSlot(block.uid, 'elseBody', block.elseBody || []);
        el.appendChild(elseSlot);
      }

      const cap = document.createElement('div');
      cap.className = 'block-footer-cap';
      el.appendChild(cap);
    }

    return el;
  }

  function createNestedSlot(parentUid, branch, children) {
    const slot = document.createElement('div');
    const isActive =
      state.activeSlot.parentId === parentUid && state.activeSlot.branch === branch;
    slot.className = `block-nested-slot ${isActive ? 'is-active-slot' : ''}`;
    slot.dataset.parentId = parentUid;
    slot.dataset.branch = branch;

    slot.addEventListener('click', (ev) => {
      ev.stopPropagation();
      state.activeSlot = { parentId: parentUid, branch };
      renderWorkspace();
    });

    slot.addEventListener('dragover', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      slot.classList.add('drag-over');
    });

    slot.addEventListener('dragleave', (ev) => {
      if (!slot.contains(ev.relatedTarget)) {
        slot.classList.remove('drag-over');
      }
    });

    slot.addEventListener('drop', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      clearAllDragHighlights();
      handleDropAt(parentUid, branch, null);
    });

    if (children.length === 0) {
      const ph = document.createElement('span');
      ph.className = 'slot-placeholder';
      ph.textContent = t('dropInside');
      slot.appendChild(ph);
    } else {
      renderBlockList(children, slot, parentUid, branch);
    }

    return slot;
  }

  function populateBlockHeaderContent(block, container) {
    const p = block.params || {};
    const addSpan = (text, cls) => {
      const s = document.createElement('span');
      if (cls) s.className = cls;
      s.textContent = text;
      container.appendChild(s);
    };

    const addInput = (value, type, placeholder, isSmall, onChange) => {
      const inp = document.createElement('input');
      inp.type = type;
      inp.className = `block-inline-input ${isSmall ? 'input-sm' : ''}`;
      inp.value = value !== undefined && value !== null ? String(value) : '';
      if (placeholder) inp.placeholder = placeholder;
      if (type === 'number') {
        inp.min = '1';
        inp.max = '20';
      }
      inp.addEventListener('mousedown', (e) => e.stopPropagation());
      inp.addEventListener('click', (e) => e.stopPropagation());
      inp.addEventListener('input', (e) => {
        onChange(e.target.value);
        // Instantly refresh Live Pseudo-Code without losing keyboard focus!
        renderPseudoCode();
      });
      container.appendChild(inp);
    };

    switch (block.type) {
      case 'start':
        addSpan(loc(BLOCK_CATALOG.start.label));
        break;

      case 'move_forward':
      case 'turn_left':
      case 'turn_right':
      case 'jump_over':
        addSpan(loc(BLOCK_CATALOG[block.type].label));
        break;

      case 'collect_item':
        addSpan(p.customLabel ? loc(p.customLabel) : loc(BLOCK_CATALOG.collect_item.label));
        break;

      case 'repeat':
        addSpan(state.lang === 'ta' ? 'மீண்டும்' : 'Repeat');
        if (p.editable !== false) {
          addInput(p.count ?? 3, 'number', '3', true, (val) => {
            block.params.count = val;
          });
        } else {
          addSpan(String(p.count ?? 3), 'block-var-chip');
        }
        addSpan(state.lang === 'ta' ? 'முறை' : 'Times');
        break;

      case 'for_loop':
        addSpan('For');
        addSpan('i = 1', 'block-var-chip');
        addSpan(state.lang === 'ta' ? 'முதல்' : 'to');
        addInput(p.end ?? '', 'number', p.placeholder || '5', true, (val) => {
          block.params.end = val;
        });
        break;

      case 'if_then':
      case 'if_else':
        addSpan('If');
        addSpan(loc(CONDITION_LABELS[p.condition] || { en: p.condition }), 'block-var-chip');
        addSpan('Then');
        break;

      case 'set_var':
        addSpan(state.lang === 'ta' ? 'அமை' : 'Set');
        addSpan(p.varName || 'x', 'block-var-chip');
        addSpan('=');
        addInput(
          p.value ?? '',
          p.valueType === 'number' ? 'number' : 'text',
          p.placeholder || '...',
          p.valueType === 'number',
          (val) => {
            block.params.value = val;
          }
        );
        break;

      case 'show_message':
        addSpan(state.lang === 'ta' ? 'செய்தி' : 'Message');
        if (p.mode === 'concat') {
          addSpan(`"${p.prefix}" + ${p.varName}`, 'block-var-chip');
        } else if (p.mode === 'var') {
          addSpan(p.varName || 'i', 'block-var-chip');
        } else if (p.editable) {
          addInput(p.text ?? '', 'text', 'Message...', false, (val) => {
            block.params.text = val;
          });
        } else {
          addSpan(`"${p.text || ''}"`, 'block-var-chip');
        }
        break;
    }
  }

  /* ========================================================================
     13B. REAL-TIME LIVE PSEUDO-CODE TRANSLATOR (v1.1)
     Strictly follows curriculum_updates.md Section 3 translation rules
     ======================================================================== */
  function generatePseudoCodeLines(blocks, indentLevel = 0, out = []) {
    const pad = '  '.repeat(indentLevel);

    for (const block of blocks) {
      const p = block.params || {};
      switch (block.type) {
        case 'start':
          out.push({
            uid: block.uid,
            plain: `${pad}BEGIN PROGRAM`,
            html: `${pad}<span class="pc-kw">BEGIN PROGRAM</span>`
          });
          break;

        case 'move_forward':
          out.push({
            uid: block.uid,
            plain: `${pad}moveForward();`,
            html: `${pad}<span class="pc-fn">moveForward</span>();`
          });
          break;

        case 'turn_left':
          out.push({
            uid: block.uid,
            plain: `${pad}turnLeft();`,
            html: `${pad}<span class="pc-fn">turnLeft</span>();`
          });
          break;

        case 'turn_right':
          out.push({
            uid: block.uid,
            plain: `${pad}turnRight();`,
            html: `${pad}<span class="pc-fn">turnRight</span>();`
          });
          break;

        case 'jump_over':
          out.push({
            uid: block.uid,
            plain: `${pad}jumpOver();`,
            html: `${pad}<span class="pc-fn">jumpOver</span>();`
          });
          break;

        case 'collect_item':
          out.push({
            uid: block.uid,
            plain: `${pad}collectItem();`,
            html: `${pad}<span class="pc-fn">collectItem</span>();`
          });
          break;

        case 'show_message': {
          let argPlain = '';
          let argHtml = '';
          if (p.mode === 'concat') {
            argPlain = `"${p.prefix || ''}" + ${p.varName || ''}`;
            argHtml = `<span class="pc-str">"${escapeHtml(p.prefix || '')}"</span> + ${escapeHtml(p.varName || '')}`;
          } else if (p.mode === 'var') {
            argPlain = `${p.varName || 'i'}`;
            argHtml = `${escapeHtml(p.varName || 'i')}`;
          } else {
            argPlain = `"${p.text ?? ''}"`;
            argHtml = `<span class="pc-str">"${escapeHtml(p.text ?? '')}"</span>`;
          }
          out.push({
            uid: block.uid,
            plain: `${pad}showMessage(${argPlain});`,
            html: `${pad}<span class="pc-fn">showMessage</span>(${argHtml});`
          });
          break;
        }

        case 'set_var': {
          const isNum = p.valueType === 'number' && String(p.value ?? '').trim() !== '';
          const valPlain = isNum ? String(p.value) : `"${p.value ?? ''}"`;
          const valHtml = isNum
            ? `<span class="pc-num">${escapeHtml(String(p.value))}</span>`
            : `<span class="pc-str">"${escapeHtml(String(p.value ?? ''))}"</span>`;
          out.push({
            uid: block.uid,
            plain: `${pad}LET ${p.varName || 'x'} = ${valPlain};`,
            html: `${pad}<span class="pc-kw">LET</span> ${escapeHtml(p.varName || 'x')} = ${valHtml};`
          });
          break;
        }

        case 'repeat': {
          const countStr = String(p.count ?? '').trim() || '0';
          out.push({
            uid: block.uid,
            plain: `${pad}REPEAT ${countStr} TIMES {`,
            html: `${pad}<span class="pc-kw">REPEAT</span> <span class="pc-num">${escapeHtml(countStr)}</span> <span class="pc-kw">TIMES</span> {`
          });
          if (Array.isArray(block.body) && block.body.length > 0) {
            generatePseudoCodeLines(block.body, indentLevel + 1, out);
          } else {
            out.push({
              uid: null,
              plain: `${pad}  // inner blocks`,
              html: `${pad}  <span class="pc-cmt">// inner blocks</span>`
            });
          }
          out.push({ uid: null, plain: `${pad}}`, html: `${pad}}` });
          break;
        }

        case 'for_loop': {
          const endStr = String(p.end ?? '').trim() || '?';
          out.push({
            uid: block.uid,
            plain: `${pad}FOR (i = 1; i <= ${endStr}; i++) {`,
            html: `${pad}<span class="pc-kw">FOR</span> (i = <span class="pc-num">1</span>; i &lt;= <span class="pc-num">${escapeHtml(endStr)}</span>; i++) {`
          });
          if (Array.isArray(block.body) && block.body.length > 0) {
            generatePseudoCodeLines(block.body, indentLevel + 1, out);
          } else {
            out.push({
              uid: null,
              plain: `${pad}  // inner blocks`,
              html: `${pad}  <span class="pc-cmt">// inner blocks</span>`
            });
          }
          out.push({ uid: null, plain: `${pad}}`, html: `${pad}}` });
          break;
        }

        case 'if_then': {
          const cond = CONDITION_CODE_EXPR[p.condition] || p.condition || 'condition';
          out.push({
            uid: block.uid,
            plain: `${pad}IF (${cond}) {`,
            html: `${pad}<span class="pc-kw">IF</span> (${escapeHtml(cond)}) {`
          });
          if (Array.isArray(block.body) && block.body.length > 0) {
            generatePseudoCodeLines(block.body, indentLevel + 1, out);
          } else {
            out.push({
              uid: null,
              plain: `${pad}  // true branch`,
              html: `${pad}  <span class="pc-cmt">// true branch</span>`
            });
          }
          out.push({ uid: null, plain: `${pad}}`, html: `${pad}}` });
          break;
        }

        case 'if_else': {
          const cond = CONDITION_CODE_EXPR[p.condition] || p.condition || 'condition';
          out.push({
            uid: block.uid,
            plain: `${pad}IF (${cond}) {`,
            html: `${pad}<span class="pc-kw">IF</span> (${escapeHtml(cond)}) {`
          });
          if (Array.isArray(block.body) && block.body.length > 0) {
            generatePseudoCodeLines(block.body, indentLevel + 1, out);
          } else {
            out.push({
              uid: null,
              plain: `${pad}  // true branch`,
              html: `${pad}  <span class="pc-cmt">// true branch</span>`
            });
          }
          out.push({
            uid: null,
            plain: `${pad}} ELSE {`,
            html: `${pad}} <span class="pc-kw">ELSE</span> {`
          });
          if (Array.isArray(block.elseBody) && block.elseBody.length > 0) {
            generatePseudoCodeLines(block.elseBody, indentLevel + 1, out);
          } else {
            out.push({
              uid: null,
              plain: `${pad}  // false branch`,
              html: `${pad}  <span class="pc-cmt">// false branch</span>`
            });
          }
          out.push({ uid: null, plain: `${pad}}`, html: `${pad}}` });
          break;
        }
      }
    }

    return out;
  }

  function renderPseudoCode() {
    const drawer = document.getElementById('pseudocode-drawer');
    const linesEl = document.getElementById('pseudocode-lines');
    const countEl = document.getElementById('pseudocode-line-count');
    const toggleBtn = document.getElementById('btn-toggle-pseudocode');
    if (!drawer || !linesEl) return;

    drawer.classList.toggle('is-collapsed', !state.pseudoCodeOpen);
    toggleBtn.textContent = state.pseudoCodeOpen ? t('hideCode') : t('showCode');
    toggleBtn.setAttribute('aria-expanded', String(state.pseudoCodeOpen));

    const lines = generatePseudoCodeLines(state.workspaceBlocks, 0, []);
    state.latestPseudoCodePlain = lines.map((l) => l.plain).join('\n');
    countEl.textContent = t('pseudoLinesCount', lines.length);

    if (lines.length === 0) {
      linesEl.innerHTML = `<div class="pc-empty">${escapeHtml(t('pseudoEmpty'))}</div>`;
      return;
    }

    linesEl.innerHTML = lines
      .map(
        (line, idx) =>
          `<div class="pc-line" ${line.uid ? `data-uid="${escapeHtml(line.uid)}"` : ''}>` +
          `<span class="pc-line-num tabular-nums">${idx + 1}</span>` +
          `<span class="pc-line-code">${line.html}</span>` +
          `</div>`
      )
      .join('');
  }

  function copyPseudoCodeToClipboard() {
    const text = state.latestPseudoCodePlain;
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(t('codeCopied')))
        .catch(() => fallbackCopyText(text));
    } else {
      fallbackCopyText(text);
    }
  }

  function fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(t('codeCopied'));
    } catch (_e) {
      // Ignore if copy blocked
    }
    ta.remove();
  }

  function handleDropAt(parentId, branch, insertIndex) {
    if (state.isRunning || !state.dragPayload) return;
    const task = getTaskById(state.currentTaskId);

    if (state.dragPayload.source === 'toolbox') {
      const def = task.toolbox[state.dragPayload.toolboxIdx];
      if (!def) return;
      addBlockFromToolbox(def, parentId, branch, insertIndex);
      return;
    }

    if (state.dragPayload.source === 'workspace') {
      const draggedUid = state.dragPayload.uid;
      const draggedNode = findBlockByUid(state.workspaceBlocks, draggedUid);
      if (!draggedNode) return;

      // Prevent dropping a container inside itself or its own children
      if (parentId !== 'root' && containsUid(draggedNode, parentId)) {
        return;
      }

      // Start block stays at root
      if (draggedNode.type === 'start' && parentId !== 'root') {
        return;
      }

      const oldArr = getTargetArray(parentId, branch);
      const oldIdx = oldArr.findIndex((b) => b.uid === draggedUid);

      const removed = removeBlockByUid(state.workspaceBlocks, draggedUid);
      if (!removed) return;

      const targetArr = getTargetArray(parentId, branch);
      if (typeof insertIndex === 'number') {
        let adjusted = insertIndex;
        if (oldIdx !== -1 && oldIdx < insertIndex) adjusted -= 1;
        adjusted = Math.max(0, Math.min(targetArr.length, adjusted));
        targetArr.splice(adjusted, 0, removed);
      } else {
        targetArr.push(removed);
      }

      renderWorkspace();
    }
  }

  function clearAllDragHighlights() {
    document.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
  }

  /* ========================================================================
     14. LIVE STAGE RENDERER (GRID CANVAS + MESSAGE BOX SIMULATOR)
     ======================================================================== */
  function resetStageState() {
    const task = getTaskById(state.currentTaskId);
    const st = {
      player: { x: 0, y: 0, dir: 0 },
      rocks: [],
      lasers: [],
      collectibles: [],
      messages: [],
      vars: {},
      reachedGoal: false,
      sceneSuccess: false
    };

    if (task.grid) {
      st.player = { ...task.grid.start };

      if (Array.isArray(task.grid.rocks)) {
        st.rocks = task.grid.rocks.map(([x, y]) => ({ x, y }));
      } else if (Array.isArray(task.grid.randomRockXs)) {
        const rx =
          task.grid.randomRockXs[Math.floor(Math.random() * task.grid.randomRockXs.length)];
        st.rocks = [{ x: rx, y: 1 }];
      }

      if (Array.isArray(task.grid.lasers)) {
        st.lasers = task.grid.lasers.map(([x, y]) => ({ x, y }));
      }

      if (Array.isArray(task.grid.crystals)) {
        st.collectibles = task.grid.crystals.map(([x, y]) => ({
          x,
          y,
          kind: 'crystal',
          collected: false
        }));
      } else if (Array.isArray(task.grid.gems)) {
        st.collectibles = task.grid.gems.map(([x, y]) => ({
          x,
          y,
          kind: 'gem',
          collected: false
        }));
      } else if (Array.isArray(task.grid.randomApplePool)) {
        const pool = [...task.grid.randomApplePool];
        const count = task.grid.appleCount || 4;
        const picked = [];
        while (picked.length < count && pool.length > 0) {
          const i = Math.floor(Math.random() * pool.length);
          picked.push(pool.splice(i, 1)[0]);
        }
        picked.sort((a, b) => a - b);
        st.collectibles = picked.map((x) => ({
          x,
          y: 1,
          kind: 'apple',
          collected: false
        }));
      }
    }

    state.stage = st;
    hideFeedback();
  }

  function renderStage(task) {
    const gridWrap = document.getElementById('stage-grid-wrap');
    const msgWrap = document.getElementById('stage-message-wrap');
    const varsWrap = document.getElementById('stage-variables-wrap');
    const popupWrap = document.getElementById('stage-popup-message');

    const showGrid = task.mode === 'grid' || task.mode === 'dual';
    const showMsg = task.mode === 'message';

    gridWrap.classList.toggle('hidden', !showGrid);
    msgWrap.classList.toggle('hidden', !showMsg);

    if (showGrid) {
      renderGridStage(task);
    }
    if (showMsg) {
      renderMessageStage(task);
    }

    // Dual mode popup banner (Tasks 12 & 16)
    if (task.mode === 'dual' && state.stage.messages.length > 0) {
      popupWrap.classList.remove('hidden');
      document.getElementById('popup-msg-text').textContent =
        state.stage.messages[state.stage.messages.length - 1];
    } else {
      popupWrap.classList.add('hidden');
    }

    // Variable memory watch (Track 2 & Bonus Arena)
    const varEntries = Object.entries(state.stage.vars);
    if ((task.track === 'track2' || task.track === 'bonus') && varEntries.length > 0) {
      varsWrap.classList.remove('hidden');
      document.getElementById('stage-variables-list').innerHTML = varEntries
        .map(
          ([k, v]) =>
            `<span class="var-entry"><strong>${escapeHtml(k)}</strong> = ${escapeHtml(
              JSON.stringify(v)
            )}</span>`
        )
        .join(' · ');
    } else {
      varsWrap.classList.add('hidden');
    }

    renderChecklist(task);
  }

  function renderGridStage(task) {
    const g = task.grid;
    const gridEl = document.getElementById('stage-grid');
    const hudEl = document.getElementById('stage-grid-hud');

    // Collectibles HUD if applicable
    if (state.stage.collectibles.length > 0) {
      const done = state.stage.collectibles.filter((c) => c.collected).length;
      const kind = state.stage.collectibles[0].kind;
      const label =
        kind === 'apple'
          ? state.lang === 'ta'
            ? 'சேகரித்த ஆப்பிள்கள்'
            : 'Apples Harvested'
          : kind === 'gem'
            ? state.lang === 'ta'
              ? 'ஆற்றல் ரத்தினங்கள்'
              : 'Energy Gems'
            : state.lang === 'ta'
              ? 'ஆற்றல் படிகங்கள்'
              : 'Energy Crystals';
      hudEl.classList.remove('hidden');
      hudEl.innerHTML = `<span>${escapeHtml(label)}</span><span class="tabular-nums">${done} / ${state.stage.collectibles.length}</span>`;
    } else {
      hudEl.classList.add('hidden');
    }

    gridEl.className = `stage-grid theme-${g.theme || 'meadow'}`;
    gridEl.style.gridTemplateColumns = `repeat(${g.cols}, minmax(0, 1fr))`;
    gridEl.innerHTML = '';

    const pathSet = new Set(g.paths.map(([x, y]) => `${x},${y}`));

    for (let y = 0; y < g.rows; y++) {
      for (let x = 0; x < g.cols; x++) {
        const cell = document.createElement('div');
        const isPath = pathSet.has(`${x},${y}`);
        cell.className = `grid-cell ${isPath ? 'cell-path' : 'cell-wall'}`;

        // Render goal
        if (g.goal && g.goal.x === x && g.goal.y === y) {
          const ent = document.createElement('div');
          ent.className = 'grid-entity';
          ent.innerHTML = ENTITY_SVGS[g.goal.type || 'star'];
          cell.appendChild(ent);
        }

        // Render rock
        if (state.stage.rocks.some((r) => r.x === x && r.y === y)) {
          const ent = document.createElement('div');
          ent.className = 'grid-entity';
          ent.innerHTML = ENTITY_SVGS.rock;
          cell.appendChild(ent);
        }

        // Render laser barrier (Task 14)
        if (state.stage.lasers.some((l) => l.x === x && l.y === y)) {
          const ent = document.createElement('div');
          ent.className = 'grid-entity';
          ent.innerHTML = ENTITY_SVGS.laser;
          cell.appendChild(ent);
        }

        // Render collectible
        const col = state.stage.collectibles.find((c) => !c.collected && c.x === x && c.y === y);
        if (col) {
          const ent = document.createElement('div');
          ent.className = 'grid-entity';
          ent.innerHTML = ENTITY_SVGS[col.kind] || ENTITY_SVGS.apple;
          cell.appendChild(ent);
        }

        gridEl.appendChild(cell);
      }
    }

    // Explorer character overlay positioned smoothly over its tile
    const charEl = document.createElement('div');
    charEl.id = 'stage-character';
    charEl.className = 'grid-character';
    charEl.style.width = `calc((100% - 20px - ${(g.cols - 1) * 4}px) / ${g.cols})`;
    charEl.style.height = `calc((100% - 20px - ${(g.rows - 1) * 4}px) / ${g.rows})`;
    charEl.style.left = '10px';
    charEl.style.top = '10px';
    charEl.style.transform = `translate(calc(${state.stage.player.x} * (100% + 4px)), calc(${state.stage.player.y} * (100% + 4px)))`;

    const inner = document.createElement('div');
    inner.className = 'grid-character-inner';
    inner.style.transform = `rotate(${state.stage.player.dir * 90}deg)`;
    inner.innerHTML = ENTITY_SVGS.explorer;

    charEl.appendChild(inner);
    gridEl.appendChild(charEl);
  }

  function renderMessageStage(task) {
    const artEl = document.getElementById('stage-scene-art');
    const outList = document.getElementById('message-output-list');
    const countEl = document.getElementById('console-count');

    artEl.innerHTML = buildSceneArtSvg(task.scene, state.stage);
    countEl.textContent = t('msgCount', state.stage.messages.length);

    if (state.stage.messages.length === 0) {
      outList.innerHTML = `<div class="console-empty">${escapeHtml(t('consoleEmpty'))}</div>`;
    } else {
      outList.innerHTML = state.stage.messages
        .map(
          (msg, idx) =>
            `<div class="msg-bubble"><span class="msg-bubble-index">#${idx + 1}</span>${escapeHtml(msg)}</div>`
        )
        .join('');
      outList.scrollTop = outList.scrollHeight;
    }
  }

  function buildSceneArtSvg(scene, st) {
    const active = st.sceneSuccess;
    if (scene === 'mascot') {
      return `
        <svg width="110" height="96" viewBox="0 0 110 96" aria-hidden="true">
          <rect x="25" y="24" width="60" height="50" rx="14" fill="${active ? '#059669' : '#2563EB'}"/>
          <rect x="35" y="36" width="40" height="20" rx="6" fill="#0F172A"/>
          <circle cx="46" cy="46" r="3.5" fill="${active ? '#FACC15' : '#38BDF8'}"/>
          <circle cx="64" cy="46" r="3.5" fill="${active ? '#FACC15' : '#38BDF8'}"/>
          <line x1="55" y1="12" x2="55" y2="24" stroke="#475569" stroke-width="4"/>
          <circle cx="55" cy="10" r="5" fill="#F59E0B"/>
          <path d="M44 64c4 4 18 4 22 0" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/>
        </svg>
        <div class="scene-status-caption">${active ? 'Byte says: Hello, Coder!' : 'Byte is waiting for your greeting...'}</div>
      `;
    }
    if (scene === 'space_gate') {
      const badgeName = st.vars.studentName ? String(st.vars.studentName) : '---';
      return `
        <svg width="140" height="92" viewBox="0 0 140 92" aria-hidden="true">
          <rect x="10" y="10" width="120" height="72" rx="10" fill="#1E293B" stroke="#475569" stroke-width="2.5"/>
          <rect x="${active ? 14 : 20}" y="18" width="${active ? 22 : 48}" height="56" rx="4" fill="#334155"/>
          <rect x="${active ? 104 : 72}" y="18" width="${active ? 22 : 48}" height="56" rx="4" fill="#334155"/>
          <circle cx="70" cy="46" r="14" fill="${active ? '#10B981' : '#F59E0B'}"/>
          <text x="70" y="50" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">${active ? 'OPEN' : 'ID'}</text>
        </svg>
        <div class="scene-status-caption">Cadet Badge: ${escapeHtml(badgeName)}</div>
      `;
    }
    if (scene === 'theme_park') {
      const score = st.vars.score !== undefined ? st.vars.score : '?';
      return `
        <svg width="140" height="92" viewBox="0 0 140 92" aria-hidden="true">
          <path d="M20 76 V28 A50 42 0 0 1 120 28 V76" fill="none" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>
          <rect x="44" y="42" width="52" height="30" rx="6" fill="${active ? '#059669' : '#E2E8F0'}"/>
          <text x="70" y="61" text-anchor="middle" fill="${active ? '#FFFFFF' : '#1E293B'}" font-size="12" font-weight="700">score: ${escapeHtml(String(score))}</text>
        </svg>
        <div class="scene-status-caption">${active ? 'Gatekeeper Decision Verified!' : 'Theme Park Ride Gate'}</div>
      `;
    }
    if (scene === 'rocket') {
      const count = st.messages.length;
      const liftY = active ? -12 : 0;
      return `
        <svg width="120" height="98" viewBox="0 0 120 98" aria-hidden="true">
          <g transform="translate(0, ${liftY})">
            <path d="M60 14 C72 28 74 48 74 62 H46 C46 48 48 28 60 14 Z" fill="#2563EB"/>
            <circle cx="60" cy="40" r="7" fill="#BAE6FD"/>
            <polygon points="46,52 34,68 46,64" fill="#EA580C"/>
            <polygon points="74,52 86,68 74,64" fill="#EA580C"/>
            ${count > 0 ? '<polygon points="52,64 60,84 68,64" fill="#FACC15"/>' : ''}
          </g>
          <rect x="20" y="84" width="80" height="6" rx="3" fill="#94A3B8"/>
        </svg>
        <div class="scene-status-caption">${active ? 'Liftoff! Count 1 → 5 Complete!' : `Launch Counter: ${count} / 5`}</div>
      `;
    }
    // Vault scene
    return `
      <svg width="120" height="94" viewBox="0 0 120 94" aria-hidden="true">
        <rect x="20" y="12" width="80" height="70" rx="12" fill="#334155" stroke="#0F172A" stroke-width="3"/>
        <circle cx="60" cy="47" r="20" fill="${active ? '#059669' : '#64748B'}" stroke="#CBD5E1" stroke-width="3"/>
        <line x1="60" y1="33" x2="60" y2="61" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <line x1="46" y1="47" x2="74" y2="47" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      </svg>
      <div class="scene-status-caption">${active ? 'Vault Unlocked!' : 'Secret Digital Vault (Locked)'}</div>
    `;
  }

  function showFeedback(type, title, body) {
    const box = document.getElementById('stage-feedback');
    box.className = `stage-feedback type-${type}`;
    const icons = { error: '⚠', info: 'ℹ', success: '✓' };
    document.getElementById('feedback-icon').textContent = icons[type] || 'ℹ';
    document.getElementById('feedback-title').textContent = title;
    document.getElementById('feedback-body').textContent = body;
  }

  function hideFeedback() {
    document.getElementById('stage-feedback').classList.add('hidden');
  }

  function updateRunButtonUi() {
    const btn = document.getElementById('btn-run-code');
    if (!btn) return;
    btn.textContent = state.isRunning ? t('stopCode') : t('runCode');
    btn.classList.toggle('is-running', state.isRunning);
  }

  /* ========================================================================
     15. STEP-BY-STEP VISUAL BLOCK EXECUTION ENGINE
     ======================================================================== */
  function stopExecution() {
    state.runToken += 1;
    state.isRunning = false;
    clearExecutingHighlights();
    updateRunButtonUi();
  }

  function clearExecutingHighlights() {
    document.querySelectorAll('.block-executing').forEach((el) => el.classList.remove('block-executing'));
    document.querySelectorAll('.pc-line-active').forEach((el) => el.classList.remove('pc-line-active'));
  }

  function highlightBlock(uid) {
    clearExecutingHighlights();
    const el = document.querySelector(`.ws-block[data-uid="${uid}"]`);
    if (el) {
      el.classList.add('block-executing');
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    // Synchronize active line highlighting in the Live Pseudo-Code panel
    const pcLine = document.querySelector(`.pc-line[data-uid="${uid}"]`);
    if (pcLine) {
      pcLine.classList.add('pc-line-active');
      if (state.pseudoCodeOpen) {
        pcLine.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function getForwardVector(dir) {
    const dirs = [
      { dx: 1, dy: 0 }, // 0 East
      { dx: 0, dy: 1 }, // 1 South
      { dx: -1, dy: 0 }, // 2 West
      { dx: 0, dy: -1 } // 3 North
    ];
    return dirs[((dir % 4) + 4) % 4];
  }

  function isTileOnPath(task, x, y) {
    return task.grid.paths.some(([px, py]) => px === x && py === y);
  }

  function hasRockAt(x, y) {
    return state.stage.rocks.some((r) => r.x === x && r.y === y);
  }

  function hasLaserAt(x, y) {
    return state.stage.lasers.some((l) => l.x === x && l.y === y);
  }

  function evaluateCondition(condition, task) {
    const st = state.stage;
    switch (condition) {
      case 'path_blocked': {
        const v = getForwardVector(st.player.dir);
        return hasRockAt(st.player.x + v.dx, st.player.y + v.dy);
      }
      case 'laser_ahead': {
        const v = getForwardVector(st.player.dir);
        return hasLaserAt(st.player.x + v.dx, st.player.y + v.dy);
      }
      case 'apple_here':
        return st.collectibles.some(
          (c) => !c.collected && c.kind === 'apple' && c.x === st.player.x && c.y === st.player.y
        );
      case 'crystal_here':
        return st.collectibles.some(
          (c) => !c.collected && c.kind === 'crystal' && c.x === st.player.x && c.y === st.player.y
        );
      case 'gem_here':
        return st.collectibles.some(
          (c) => !c.collected && c.kind === 'gem' && c.x === st.player.x && c.y === st.player.y
        );
      case 'score_gt_10':
        return Number(st.vars.score) > 10;
      case 'pin_eq_2026':
        return String(st.vars.inputPIN || '').trim() === '2026';
      case 'code_eq_999':
        return String(st.vars.code || '').trim() === '999';
      default:
        return false;
    }
  }

  async function runProgram() {
    if (state.isRunning) {
      stopExecution();
      return;
    }

    const task = getTaskById(state.currentTaskId);
    const startIdx = state.workspaceBlocks.findIndex((b) => b.type === 'start');
    if (startIdx === -1) {
      showFeedback('error', t('errNoStartTitle'), t('errNoStartBody'));
      return;
    }

    resetStageState();
    renderStage(task);

    const myToken = ++state.runToken;
    state.isRunning = true;
    updateRunButtonUi();

    let stepsExecuted = 0;
    let runtimeError = null;
    let stopEarlyOnGoal = false;

    const programSlice = state.workspaceBlocks.slice(startIdx);

    async function executeList(blocks) {
      for (const block of blocks) {
        if (state.runToken !== myToken || runtimeError || stopEarlyOnGoal) return;

        stepsExecuted++;
        if (stepsExecuted > MAX_EXECUTION_STEPS) {
          runtimeError = { title: 'Loop Limit Reached', body: t('errLoopLimit') };
          return;
        }

        highlightBlock(block.uid);
        await sleep(STEP_DELAY_MS);
        if (state.runToken !== myToken) return;

        const p = block.params || {};

        switch (block.type) {
          case 'start':
            break;

          case 'set_var': {
            const rawVal = p.value !== undefined ? String(p.value) : '';
            state.stage.vars[p.varName] =
              p.valueType === 'number' && rawVal !== '' ? Number(rawVal) : rawVal;
            renderStage(task);
            break;
          }

          case 'show_message': {
            let output = '';
            if (p.mode === 'concat') {
              output = `${p.prefix || ''}${state.stage.vars[p.varName] ?? ''}`;
            } else if (p.mode === 'var') {
              output = String(state.stage.vars[p.varName] ?? '');
            } else {
              output = String(p.text ?? '');
            }
            state.stage.messages.push(output);
            renderStage(task);
            break;
          }

          case 'turn_right':
            state.stage.player.dir = (state.stage.player.dir + 1) % 4;
            renderStage(task);
            break;

          case 'turn_left':
            state.stage.player.dir = (state.stage.player.dir + 3) % 4;
            renderStage(task);
            break;

          case 'move_forward': {
            if (!task.grid) break;
            // In Task 12 dual mode, if already standing on portal, wait gently for loop to finish so post-loop Message Box runs!
            if (task.grid.goal && task.grid.goal.allowPostLoop && state.stage.reachedGoal) {
              break;
            }
            const v = getForwardVector(state.stage.player.dir);
            const nx = state.stage.player.x + v.dx;
            const ny = state.stage.player.y + v.dy;

            if (hasLaserAt(nx, ny)) {
              triggerCharacterAnim('is-bumped');
              runtimeError = { title: t('errLaserTitle'), body: t('errLaserBody') };
              return;
            }
            if (hasRockAt(nx, ny)) {
              triggerCharacterAnim('is-bumped');
              runtimeError = { title: t('errRockTitle'), body: t('errRockBody') };
              return;
            }
            if (!isTileOnPath(task, nx, ny)) {
              triggerCharacterAnim('is-bumped');
              runtimeError = { title: t('errWallTitle'), body: t('errWallBody') };
              return;
            }

            state.stage.player.x = nx;
            state.stage.player.y = ny;
            renderStage(task);

            if (task.grid.goal && nx === task.grid.goal.x && ny === task.grid.goal.y) {
              state.stage.reachedGoal = true;
              renderStage(task);
              if (!task.grid.goal.allowPostLoop) {
                stopEarlyOnGoal = true;
              }
            }
            break;
          }

          case 'jump_over': {
            if (!task.grid) break;
            if (task.grid.goal && task.grid.goal.allowPostLoop && state.stage.reachedGoal) {
              break;
            }
            const v = getForwardVector(state.stage.player.dir);
            const midX = state.stage.player.x + v.dx;
            const midY = state.stage.player.y + v.dy;
            const landX = state.stage.player.x + v.dx * 2;
            const landY = state.stage.player.y + v.dy * 2;

            // Jump leaps 2 tiles over an obstacle (or 1 tile if landing tile is out of bounds)
            const targetX = isTileOnPath(task, landX, landY) ? landX : midX;
            const targetY = isTileOnPath(task, landX, landY) ? landY : midY;

            if (!isTileOnPath(task, targetX, targetY) || hasRockAt(targetX, targetY)) {
              triggerCharacterAnim('is-bumped');
              runtimeError = { title: t('errWallTitle'), body: t('errWallBody') };
              return;
            }

            state.stage.player.x = targetX;
            state.stage.player.y = targetY;
            renderStage(task);
            triggerCharacterAnim('is-jumping');

            if (task.grid.goal && targetX === task.grid.goal.x && targetY === task.grid.goal.y) {
              state.stage.reachedGoal = true;
              renderStage(task);
              if (!task.grid.goal.allowPostLoop) {
                stopEarlyOnGoal = true;
              }
            }
            break;
          }

          case 'collect_item': {
            const col = state.stage.collectibles.find(
              (c) => !c.collected && c.x === state.stage.player.x && c.y === state.stage.player.y
            );
            if (col) {
              col.collected = true;
              renderStage(task);
            }
            break;
          }

          case 'repeat': {
            const count = Math.max(0, Math.min(20, parseInt(p.count, 10) || 0));
            for (let k = 0; k < count; k++) {
              await executeList(block.body || []);
              if (state.runToken !== myToken || runtimeError || stopEarlyOnGoal) return;
            }
            break;
          }

          case 'for_loop': {
            const end = Math.max(0, Math.min(20, parseInt(p.end, 10) || 0));
            for (let i = 1; i <= end; i++) {
              state.stage.vars.i = i;
              renderStage(task);
              await executeList(block.body || []);
              if (state.runToken !== myToken || runtimeError || stopEarlyOnGoal) return;
            }
            break;
          }

          case 'if_then': {
            if (evaluateCondition(p.condition, task)) {
              await executeList(block.body || []);
            }
            break;
          }

          case 'if_else': {
            if (evaluateCondition(p.condition, task)) {
              await executeList(block.body || []);
            } else {
              await executeList(block.elseBody || []);
            }
            break;
          }
        }
      }
    }

    await executeList(programSlice);
    if (state.runToken !== myToken) return;

    state.isRunning = false;
    clearExecutingHighlights();
    updateRunButtonUi();

    if (runtimeError) {
      showFeedback('error', runtimeError.title, runtimeError.body);
      return;
    }

    // Validate Task Goal
    const validation = task.validate({
      tree: programSlice,
      player: state.stage.player,
      goal: task.grid ? task.grid.goal : null,
      reachedGoal: state.stage.reachedGoal,
      messages: state.stage.messages,
      vars: state.stage.vars,
      collectedCount: state.stage.collectibles.filter((c) => c.collected).length,
      totalCollectibles: state.stage.collectibles.length
    });

    if (validation.ok) {
      if (validation.sceneSuccess) {
        state.stage.sceneSuccess = true;
        renderStage(task);
      }
      handleTaskVictory(task);
    } else {
      showFeedback('error', loc(validation.title), loc(validation.body));
    }
  }

  function triggerCharacterAnim(className) {
    const el = document.getElementById('stage-character');
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  /* ========================================================================
     16. PHASE 4: VICTORY MODAL, CONFETTI, PROGRESS SAVE & CERTIFICATE
     ======================================================================== */
  function calculateStars(usedBlocks, optimalBlocks) {
    if (usedBlocks <= optimalBlocks) return 3;
    if (usedBlocks <= optimalBlocks + 2) return 2;
    return 1;
  }

  function handleTaskVictory(task) {
    const usedBlocks = countBlocks(state.workspaceBlocks);
    const earnedStars = calculateStars(usedBlocks, task.optimalBlocks);

    // Save progress immediately to localStorage JSON store (backward-compatible v1.1 schema)
    updateCurrentUser((user) => {
      const prev = user.progress.completedLevels[String(task.id)];
      const bestStars = prev ? Math.max(prev.stars, earnedStars) : earnedStars;
      user.progress.completedLevels[String(task.id)] = {
        stars: bestStars,
        savedBlocks: JSON.parse(JSON.stringify(state.workspaceBlocks))
      };

      if (task.id >= 1 && task.id < 12) {
        user.progress.unlockedLevel = Math.max(user.progress.unlockedLevel || 1, task.id + 1);
      } else if (task.id === 12) {
        user.progress.unlockedLevel = 12;
      }

      // Completing Level 6 or Level 12 automatically unlocks Bonus Arena (Task 13+)
      if (task.id === 6 || task.id === 12) {
        user.progress.bonusUnlocked = true;
        user.progress.bonusUnlockedLevel = Math.max(user.progress.bonusUnlockedLevel || 13, 13);
      }

      if (task.id >= 13 && task.id < 16) {
        user.progress.bonusUnlocked = true;
        user.progress.bonusUnlockedLevel = Math.max(user.progress.bonusUnlockedLevel || 13, task.id + 1);
      } else if (task.id === 16) {
        user.progress.bonusUnlocked = true;
        user.progress.bonusUnlockedLevel = 16;
      }
    });

    renderHeader();

    // Update modal UI
    const starsContainer = document.getElementById('victory-stars');
    starsContainer.innerHTML = '';
    for (let s = 1; s <= 3; s++) {
      starsContainer.innerHTML += starSvg(s <= earnedStars, 36);
    }

    let heading = t('victoryTitle');
    if (task.id === 6) heading = t('victoryTrack1');
    if (task.id === 12) heading = t('victoryFinale');
    if (task.id >= 13 && task.id <= 15) heading = t('victoryBonus');
    if (task.id === 16) heading = t('victoryGrandBoss');

    document.getElementById('victory-title').textContent = heading;
    document.getElementById('victory-message').textContent =
      state.lang === 'ta'
        ? `பணி ${task.id} முடிந்தது! ${usedBlocks} பிளாக்குகளில் ${earnedStars}/3 நட்சத்திரங்கள் பெற்றீர்கள்.`
        : `Task ${task.id} solved in ${usedBlocks} blocks — you earned ${earnedStars} out of 3 ${task.isBonus ? 'bonus gold ' : ''}stars!`;
    document.getElementById('victory-outcome').textContent = loc(task.outcome);

    const nextBtn = document.getElementById('btn-victory-next');
    if (task.id === 16) {
      nextBtn.textContent = t('openCertBtn');
      nextBtn.onclick = () => {
        closeVictoryModal();
        showView('closing');
      };
    } else if (task.id === 12) {
      nextBtn.textContent = t('openCertBtn');
      nextBtn.onclick = () => {
        closeVictoryModal();
        showView('closing');
      };
    } else {
      nextBtn.textContent = t('nextTaskBtn');
      nextBtn.onclick = () => {
        closeVictoryModal();
        openTask(task.id + 1);
      };
    }

    document.getElementById('modal-victory').classList.remove('hidden');
    launchConfetti();
  }

  function closeVictoryModal() {
    document.getElementById('modal-victory').classList.add('hidden');
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#2563EB', '#059669', '#F59E0B', '#EA580C', '#4F46E5', '#EC4899'];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 3.5,
      vy: 3 + Math.random() * 4.2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (frame < 120 && !document.getElementById('modal-victory').classList.contains('hidden')) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function renderClosingView() {
    const user = getCurrentUser();
    if (!user) {
      showView('onboarding');
      return;
    }

    const completedIds = Object.keys(user.progress.completedLevels || {}).map(Number);
    const t1Done = completedIds.filter((id) => id >= 1 && id <= 6).length;
    const t2Done = completedIds.filter((id) => id >= 7 && id <= 12).length;
    const bonusDone = completedIds.filter((id) => id >= 13 && id <= 16).length;
    const totalStarsAll = (user.progress.totalStars || 0) + (user.progress.bonusStars || 0);
    const today = new Date().toISOString().slice(0, 10);

    document.getElementById('sum-val-completed').textContent = `${completedIds.length} / 16`;
    document.getElementById('sum-val-stars').textContent = `${totalStarsAll} / 48`;
    document.getElementById('sum-val-track1').textContent = `${t1Done} / 6`;
    document.getElementById('sum-val-track2').textContent = `${t2Done} / 6`;
    document.getElementById('sum-val-bonus').textContent = `${bonusDone} / 4`;

    document.getElementById('cert-student-name').textContent = user.name;
    document.getElementById('cert-val-grade').textContent = `Grade ${user.grade}`;
    document.getElementById('cert-val-stars').textContent = `${totalStarsAll} / 48 ★`;
    document.getElementById('cert-val-date').textContent = today;

    // Bonus Champion Badge on Certificate whenever any Bonus Level is cleared
    const badgeEl = document.getElementById('cert-bonus-badge');
    if (bonusDone > 0) {
      badgeEl.classList.remove('hidden');
      document.getElementById('cert-bonus-badge-text').textContent = t(
        'bonusBadgeText',
        user.progress.bonusStars || 0,
        bonusDone
      );
    } else {
      badgeEl.classList.add('hidden');
    }

    const toggle = document.getElementById('toggle-practice-mode');
    toggle.checked = state.practiceMode;
  }

  function downloadCertificateSvg() {
    const user = getCurrentUser();
    if (!user) return;
    const today = new Date().toISOString().slice(0, 10);
    const completedIds = Object.keys(user.progress.completedLevels || {}).map(Number);
    const bonusDone = completedIds.filter((id) => id >= 13 && id <= 16).length;
    const totalStarsAll = (user.progress.totalStars || 0) + (user.progress.bonusStars || 0);
    const bonusSvgRibbon =
      bonusDone > 0
        ? `<rect x="270" y="478" width="460" height="38" rx="10" fill="#F3E8FF" stroke="#D97706" stroke-width="2"/>
  <text x="500" y="503" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#6D28D9">★ BONUS CHAMPION BADGE · ${user.progress.bonusStars || 0} / 12 BONUS STARS</text>`
        : '';

    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700">
  <rect width="1000" height="700" fill="#FFFFFF"/>
  <rect x="24" y="24" width="952" height="652" rx="18" fill="#FFFDF7" stroke="#CBD5E1" stroke-width="4"/>
  <rect x="44" y="44" width="912" height="612" rx="10" fill="none" stroke="#D97706" stroke-width="5"/>
  <text x="500" y="110" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#2563EB" letter-spacing="3">CODEQUEST ACADEMY</text>
  <text x="500" y="152" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#64748B">Certificate of Achievement</text>
  <text x="500" y="208" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="700" fill="#14213D">Junior Programmer Certificate</text>
  <text x="500" y="272" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#475569">This certificate is proudly presented to</text>
  <text x="500" y="344" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700" fill="#2563EB">${escapeHtml(user.name)}</text>
  <line x1="280" y1="364" x2="720" y2="364" stroke="#CBD5E1" stroke-width="2"/>
  <text x="500" y="410" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#475569">For completing the CodeQuest visual coding curriculum covering sequencing,</text>
  <text x="500" y="438" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#475569">loops, conditionals, variables, debugging, and algorithmic problem solving.</text>
  ${bonusSvgRibbon}
  <text x="230" y="562" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#64748B">Grade</text>
  <text x="230" y="590" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#14213D">Grade ${user.grade}</text>
  <text x="500" y="562" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#64748B">Stars Earned</text>
  <text x="500" y="590" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#D97706">${totalStarsAll} / 48 ★</text>
  <text x="770" y="562" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#64748B">Date</text>
  <text x="770" y="590" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#14213D">${today}</text>
</svg>`;
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CodeQuest_Certificate_${user.name.replace(/[^a-z0-9]/gi, '_')}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* ========================================================================
     17. EVENT LISTENERS & INITIALIZATION
     ======================================================================== */
  function bindEvents() {
    // Language switchers
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    // Backup Export & Import
    const fileInput = document.getElementById('input-import-backup');
    ['btn-export-backup-home', 'btn-export-backup-map'].forEach((id) => {
      document.getElementById(id).addEventListener('click', exportBackupJson);
    });
    ['btn-import-backup-home', 'btn-import-backup-map'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => {
        fileInput.value = '';
        fileInput.click();
      });
    });
    fileInput.addEventListener('change', (ev) => {
      if (ev.target.files && ev.target.files[0]) {
        handleImportFile(ev.target.files[0]);
      }
    });

    // Onboarding forms
    document.getElementById('form-register').addEventListener('submit', handleRegisterSubmit);
    document.getElementById('form-quick-login').addEventListener('submit', handleQuickLogin);
    document.getElementById('reg-grade').addEventListener('change', updateGradeHint);

    // Header navigation
    document.getElementById('btn-brand-home').addEventListener('click', () => {
      state.trackFilter = 'all';
      showView('map');
    });
    document.getElementById('nav-map').addEventListener('click', () => {
      state.trackFilter = 'all';
      showView('map');
    });
    document.getElementById('nav-track1').addEventListener('click', () => {
      state.trackFilter = 'track1';
      showView('map');
    });
    document.getElementById('nav-track2').addEventListener('click', () => {
      state.trackFilter = 'track2';
      showView('map');
    });
    document.getElementById('nav-bonus').addEventListener('click', () => {
      state.trackFilter = 'bonus';
      showView('map');
    });
    document.getElementById('nav-certificate').addEventListener('click', () => showView('closing'));
    document.getElementById('btn-switch-student').addEventListener('click', () => {
      state.currentUserId = null;
      showView('onboarding');
    });

    // Map segmented filter & Bonus Arena early unlock
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.trackFilter = btn.dataset.trackFilter;
        renderSagaMap();
      });
    });

    document.getElementById('btn-unlock-bonus-early').addEventListener('click', () => {
      updateCurrentUser((user) => {
        user.progress.bonusUnlocked = true;
        user.progress.bonusUnlockedLevel = Math.max(user.progress.bonusUnlockedLevel || 13, 13);
      });
      showToast(t('bonusUnlockedToast'));
      renderSagaMap();
    });

    // Workspace controls
    document.getElementById('btn-back-to-map').addEventListener('click', () => showView('map'));
    document.getElementById('btn-prev-level').addEventListener('click', () => {
      const user = getCurrentUser();
      if (user && state.currentTaskId > 1 && isLevelUnlocked(user, state.currentTaskId - 1)) {
        openTask(state.currentTaskId - 1);
      }
    });
    document.getElementById('btn-next-level-nav').addEventListener('click', () => {
      const user = getCurrentUser();
      if (user && state.currentTaskId < COURSE_DATA.tasks.length && isLevelUnlocked(user, state.currentTaskId + 1)) {
        openTask(state.currentTaskId + 1);
      }
    });

    document.getElementById('btn-toggle-hint').addEventListener('click', () => {
      state.hintOpen = !state.hintOpen;
      renderWorkspace();
    });

    // Reset to Initial Buggy Code (Debug Tasks 13 & 14)
    document.getElementById('btn-reset-buggy').addEventListener('click', () => {
      stopExecution();
      const task = getTaskById(state.currentTaskId);
      state.workspaceBlocks = cloneBlockTreeWithFreshIds(task.initialBlocks || []);
      state.activeSlot = { parentId: 'root', branch: 'body' };
      resetStageState();
      renderWorkspace();
    });

    // Reset Code (or Clear All on Debug Tasks)
    document.getElementById('btn-reset-code').addEventListener('click', () => {
      stopExecution();
      const task = getTaskById(state.currentTaskId);
      if (task.isDebugTask) {
        state.workspaceBlocks = cloneBlockTreeWithFreshIds([{ type: 'start', params: {} }]);
      } else {
        state.workspaceBlocks = cloneBlockTreeWithFreshIds(task.initialBlocks || []);
      }
      state.activeSlot = { parentId: 'root', branch: 'body' };
      resetStageState();
      renderWorkspace();
    });

    // Live Pseudo-Code Drawer toggle & Copy button
    document.getElementById('btn-toggle-pseudocode').addEventListener('click', () => {
      state.pseudoCodeOpen = !state.pseudoCodeOpen;
      renderPseudoCode();
    });
    document.getElementById('btn-copy-pseudocode').addEventListener('click', copyPseudoCodeToClipboard);

    document.getElementById('btn-reset-stage').addEventListener('click', () => {
      stopExecution();
      resetStageState();
      renderStage(getTaskById(state.currentTaskId));
    });

    document.getElementById('btn-run-code').addEventListener('click', runProgram);

    // Root workspace dropzone (accept drops anywhere in the open canvas area)
    const rootDrop = document.getElementById('workspace-dropzone');
    rootDrop.addEventListener('click', (ev) => {
      if (ev.target === rootDrop || ev.target.id === 'workspace-blocks') {
        state.activeSlot = { parentId: 'root', branch: 'body' };
        renderWorkspace();
      }
    });
    rootDrop.addEventListener('dragover', (ev) => {
      ev.preventDefault();
      rootDrop.classList.add('drag-over');
    });
    rootDrop.addEventListener('dragleave', (ev) => {
      if (!rootDrop.contains(ev.relatedTarget)) {
        rootDrop.classList.remove('drag-over');
      }
    });
    rootDrop.addEventListener('drop', (ev) => {
      ev.preventDefault();
      clearAllDragHighlights();
      handleDropAt('root', 'body', null);
    });

    // Victory Modal buttons
    document.getElementById('btn-victory-replay').addEventListener('click', () => {
      closeVictoryModal();
      resetStageState();
      renderStage(getTaskById(state.currentTaskId));
    });
    document.getElementById('btn-victory-map').addEventListener('click', () => {
      closeVictoryModal();
      showView('map');
    });

    // Closing & Certificate View buttons
    document.getElementById('btn-closing-back-map').addEventListener('click', () => showView('map'));
    document.getElementById('btn-print-cert').addEventListener('click', () => window.print());
    document.getElementById('btn-download-cert-svg').addEventListener('click', downloadCertificateSvg);
    document.getElementById('toggle-practice-mode').addEventListener('change', (ev) => {
      state.practiceMode = Boolean(ev.target.checked);
      showToast(
        state.practiceMode
          ? 'Practice Mode ON — all 16 tasks unlocked on the Level Map!'
          : 'Practice Mode OFF — standard level progression active.'
      );
    });
    document.getElementById('btn-replay-track1').addEventListener('click', () => {
      state.trackFilter = 'track1';
      showView('map');
    });
    document.getElementById('btn-replay-track2').addEventListener('click', () => {
      state.trackFilter = 'track2';
      showView('map');
    });
    document.getElementById('btn-replay-bonus').addEventListener('click', () => {
      state.trackFilter = 'bonus';
      showView('map');
    });
  }

  function init() {
    bindEvents();
    setLanguage(state.lang);
    showView('onboarding');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
