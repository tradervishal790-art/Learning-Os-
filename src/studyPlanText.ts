import type { Locale } from './i18n/translations';

// Static copy for the "My files" folders plan (no AI). en / hi / hinglish.
export interface StudyPlanText {
  tabRoadmap: string;
  tabFiles: string;
  subtitle: string;
  todayTitle: string;
  tipSmall: string;
  tipCalm: string;
  tipTalk: string;
  tipChecklist: string;
  todayFolder: string;
  revisions: string;
  revisionDay: string; // {0}
  open: string;
  nothingToday: string;
  allClear: string;
  upcoming: string;
  finished: string; // {0}
  foldersTitle: string;
  newFolder: string;
  folderNamePlaceholder: string;
  save: string;
  boxCount: string; // {0}
  folderEnds: string; // {0} date
  deleteFolder: string;
  confirmRemoveFolder: string;
  addBox: string;
  boxDefault: string;
  boxNamePlaceholder: string;
  addFiles: string;
  uploadHere: string;
  removeFile: string;
  removeBox: string;
  confirmRemoveBox: string;
  splitLabel: string;
  splitBtn: string;
  parts: string; // {0}
  folderLimit: string;
  boxLimit: string;
  addFailed: string;
  splitFailed: string;
  cleared: string; // {0} = folder names
  preparing: string;
  openFailed: string;
  close: string;
  onDevice: string;
}

export const studyPlanText: Record<Locale, StudyPlanText> = {
  en: {
    tabRoadmap: 'Roadmap topics',
    tabFiles: 'My files',
    subtitle: "One folder = one day's content. Put each subject in its own box. The folder comes back on Day +1, +3, +7 and +15, then clears itself.",
    todayTitle: "Today's plan",
    tipSmall: 'Start small: even one 10-minute box today counts.',
    tipCalm: "Missed a day? That's fine. Just pick up from today's folder.",
    tipTalk: 'After you revise, explain it out loud to someone for 2 minutes.',
    tipChecklist: "Work through today's boxes top to bottom.",
    todayFolder: "Today's folder",
    revisions: 'Revise',
    revisionDay: 'Day +{0}',
    open: 'Open',
    nothingToday: 'No folder for today yet. Make one below.',
    allClear: 'Nothing to revise today.',
    upcoming: 'Coming up',
    finished: '{0} folders ended',
    foldersTitle: 'Your folders',
    newFolder: '+ New folder',
    folderNamePlaceholder: 'Folder name',
    save: 'Save',
    boxCount: '{0} box(es)',
    folderEnds: 'Ends {0}',
    deleteFolder: 'Delete folder',
    confirmRemoveFolder: 'Delete this folder and all its files? Your notes stay in Notes.',
    addBox: '+ Add box',
    boxDefault: 'Box',
    boxNamePlaceholder: 'Subject / name',
    addFiles: 'Add photos / PDFs',
    uploadHere: 'Add anything here: photos, PDFs',
    removeFile: 'Remove',
    removeBox: 'Delete box',
    confirmRemoveBox: 'Delete this box and its files?',
    splitLabel: 'Split this PDF into',
    splitBtn: 'Split',
    parts: '{0} parts',
    folderLimit: 'Folder limit reached.',
    boxLimit: 'Box limit reached for this folder.',
    addFailed: 'Could not add the files. Storage may be full.',
    splitFailed: 'Could not split this PDF.',
    cleared: '{0} ended and was cleared. Your notes are still in Notes.',
    preparing: 'Opening your files…',
    openFailed: 'Could not open these files. Please add them again.',
    close: 'Close',
    onDevice: 'Files are saved on this device only.',
  },
  hi: {
    tabRoadmap: 'रोडमैप टॉपिक',
    tabFiles: 'मेरी फ़ाइलें',
    subtitle: 'एक फ़ोल्डर = एक दिन का कंटेंट। हर विषय को उसके अपने बॉक्स में रखें। फ़ोल्डर दिन +1, +3, +7 और +15 पर लौटता है, फिर अपने आप हट जाता है।',
    todayTitle: 'आज की योजना',
    tipSmall: 'छोटे से शुरू करें: आज सिर्फ़ 10 मिनट का एक बॉक्स भी काफ़ी है।',
    tipCalm: 'एक दिन छूट गया? कोई बात नहीं। आज के फ़ोल्डर से फिर शुरू करें।',
    tipTalk: 'रिवीज़न के बाद किसी को 2 मिनट ज़ोर से समझाकर देखें।',
    tipChecklist: 'आज के बॉक्स ऊपर से नीचे पूरे करें।',
    todayFolder: 'आज का फ़ोल्डर',
    revisions: 'दोहराएँ',
    revisionDay: 'दिन +{0}',
    open: 'खोलें',
    nothingToday: 'आज का कोई फ़ोल्डर अभी नहीं है। नीचे बनाएँ।',
    allClear: 'आज दोहराने के लिए कुछ नहीं।',
    upcoming: 'आगे आने वाले',
    finished: '{0} फ़ोल्डर पूरे हुए',
    foldersTitle: 'आपके फ़ोल्डर',
    newFolder: '+ नया फ़ोल्डर',
    folderNamePlaceholder: 'फ़ोल्डर का नाम',
    save: 'सेव',
    boxCount: '{0} बॉक्स',
    folderEnds: 'खत्म: {0}',
    deleteFolder: 'फ़ोल्डर हटाएँ',
    confirmRemoveFolder: 'यह फ़ोल्डर और उसकी सारी फ़ाइलें हटाएँ? आपके नोट्स, Notes में बने रहेंगे।',
    addBox: '+ बॉक्स जोड़ें',
    boxDefault: 'बॉक्स',
    boxNamePlaceholder: 'विषय / नाम',
    addFiles: 'फ़ोटो / PDF जोड़ें',
    uploadHere: 'यहाँ कुछ भी डालें: फ़ोटो, PDF',
    removeFile: 'हटाएँ',
    removeBox: 'बॉक्स हटाएँ',
    confirmRemoveBox: 'यह बॉक्स और उसकी फ़ाइलें हटाएँ?',
    splitLabel: 'इस PDF को बाँटें',
    splitBtn: 'बाँटें',
    parts: '{0} भाग',
    folderLimit: 'फ़ोल्डर की सीमा पूरी हो गई।',
    boxLimit: 'इस फ़ोल्डर में बॉक्स की सीमा पूरी हो गई।',
    addFailed: 'फ़ाइलें नहीं जुड़ सकीं। स्टोरेज भरा हो सकता है।',
    splitFailed: 'यह PDF बाँटी नहीं जा सकी।',
    cleared: '{0} की अवधि पूरी हुई और हट गया। आपके नोट्स, Notes में बने हैं।',
    preparing: 'आपकी फ़ाइलें खुल रही हैं…',
    openFailed: 'ये फ़ाइलें नहीं खुल पाईं। कृपया दोबारा जोड़ें।',
    close: 'बंद करें',
    onDevice: 'फ़ाइलें सिर्फ़ इसी डिवाइस पर सेव रहती हैं।',
  },
  hinglish: {
    tabRoadmap: 'Roadmap topics',
    tabFiles: 'My files',
    subtitle: 'Ek folder = ek din ka content. Har subject ko uske apne box mein rakho. Folder Day +1, +3, +7 aur +15 pe wapas aata hai, phir khud hat jata hai.',
    todayTitle: 'Aaj ka plan',
    tipSmall: 'Chhote se shuru karo: aaj sirf 10 minute ka ek box bhi kaafi hai.',
    tipCalm: 'Ek din chhoot gaya? Koi baat nahi. Aaj ke folder se phir shuru karo.',
    tipTalk: 'Revise karne ke baad kisi ko 2 minute zor se samjhao.',
    tipChecklist: 'Aaj ke boxes upar se neeche tak karo.',
    todayFolder: 'Aaj ka folder',
    revisions: 'Revise',
    revisionDay: 'Day +{0}',
    open: 'Open',
    nothingToday: 'Aaj ka folder abhi nahi hai. Neeche banao.',
    allClear: 'Aaj revise karne ko kuch nahi.',
    upcoming: 'Aage aane wale',
    finished: '{0} folders pure hue',
    foldersTitle: 'Tumhare folders',
    newFolder: '+ Naya folder',
    folderNamePlaceholder: 'Folder ka naam',
    save: 'Save',
    boxCount: '{0} box',
    folderEnds: 'Khatam: {0}',
    deleteFolder: 'Folder hatao',
    confirmRemoveFolder: 'Ye folder aur uski saari files hata dein? Tumhare notes, Notes mein rahenge.',
    addBox: '+ Box jodo',
    boxDefault: 'Box',
    boxNamePlaceholder: 'Subject / naam',
    addFiles: 'Photos / PDF jodo',
    uploadHere: 'Yahan kuch bhi daalo: photos, PDF',
    removeFile: 'Hatao',
    removeBox: 'Box hatao',
    confirmRemoveBox: 'Ye box aur uski files hata dein?',
    splitLabel: 'Is PDF ko baato',
    splitBtn: 'Baato',
    parts: '{0} parts',
    folderLimit: 'Folder ki limit poori ho gayi.',
    boxLimit: 'Is folder mein box ki limit poori ho gayi.',
    addFailed: 'Files add nahi ho payi. Storage full ho sakta hai.',
    splitFailed: 'Ye PDF baati nahi ja saki.',
    cleared: '{0} ki date poori hui aur hat gaya. Tumhare notes, Notes mein hain.',
    preparing: 'Aapki files khul rahi hain…',
    openFailed: 'Ye files khul nahi payi. Dobara add karo.',
    close: 'Close',
    onDevice: 'Files sirf isi device pe save rehti hain.',
  },
};
