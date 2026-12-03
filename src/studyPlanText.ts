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
    subtitle: 'Create one folder for each day’s study material. Keep each subject in a separate box. Review folders after 1, 3, 7 and 15 days. They are removed from this plan after the final review.',
    todayTitle: "Today's plan",
    tipSmall: 'Start small: even one 10-minute box today counts.',
    tipCalm: "Missed a day? That's okay. Pick up where you left off with today's plan.",
    tipTalk: 'After reviewing a topic, try explaining it aloud for two minutes.',
    tipChecklist: "Work through today's boxes from top to bottom.",
    todayFolder: "Today's folder",
    revisions: 'Review',
    revisionDay: 'Day +{0}',
    open: 'Open',
    nothingToday: 'No folder is scheduled for today yet. Create one below to get started.',
    allClear: 'You have nothing to review today.',
    upcoming: 'Coming up',
    finished: '{0} folders completed their review schedule',
    foldersTitle: 'Your folders',
    newFolder: '+ New folder',
    folderNamePlaceholder: 'Folder name',
    save: 'Save',
    boxCount: 'Boxes: {0}',
    folderEnds: 'Review schedule ends {0}',
    deleteFolder: 'Delete folder',
    confirmRemoveFolder: "Delete this folder and all the files in it? Your saved notes won't be affected.",
    addBox: '+ Add box',
    boxDefault: 'Box',
    boxNamePlaceholder: 'Subject or box name',
    addFiles: 'Add photos or PDFs',
    uploadHere: 'Upload photos or PDF files here',
    removeFile: 'Remove',
    removeBox: 'Delete box',
    confirmRemoveBox: 'Delete this box and all the files in it?',
    splitLabel: 'Split this PDF into',
    splitBtn: 'Split',
    parts: '{0} parts',
    folderLimit: 'You have reached the folder limit.',
    boxLimit: 'You have reached the box limit for this folder.',
    addFailed: 'Could not add the files. Your device may be out of storage.',
    splitFailed: 'Could not split this PDF.',
    cleared: 'The review schedule for {0} has ended. The folder and its files were removed; your saved notes are still available in Notes.',
    preparing: 'Opening your files…',
    openFailed: 'Could not open these files. Please add them again.',
    close: 'Close',
    onDevice: 'Files are saved only on this device.',
  },
  hi: {
    tabRoadmap: 'रोडमैप टॉपिक',
    tabFiles: 'मेरी फ़ाइलें',
    subtitle: 'हर दिन की पढ़ाई के लिए एक फ़ोल्डर बनाएँ। हर विषय को अलग बॉक्स में रखें। फ़ोल्डर 1, 3, 7 और 15 दिन बाद दोहराने के लिए फिर दिखेगा। इसके बाद वह इस रिवीज़न प्लान से हट जाएगा।',
    todayTitle: 'आज की योजना',
    tipSmall: 'छोटे से शुरू करें: आज सिर्फ़ 10 मिनट का एक बॉक्स भी काफ़ी है।',
    tipCalm: 'एक दिन छूट गया? कोई बात नहीं। आज की योजना से फिर शुरू करें।',
    tipTalk: 'किसी टॉपिक को दोहराने के बाद, उसे दो मिनट तक ज़ोर से समझाने की कोशिश करें।',
    tipChecklist: 'आज के बॉक्स ऊपर से नीचे तक पूरे करें।',
    todayFolder: 'आज का फ़ोल्डर',
    revisions: 'दोहराएँ',
    revisionDay: 'दिन +{0}',
    open: 'खोलें',
    nothingToday: 'आज के लिए कोई फ़ोल्डर तय नहीं है। शुरू करने के लिए नीचे नया फ़ोल्डर बनाएँ।',
    allClear: 'आज दोहराने के लिए कुछ नहीं है।',
    upcoming: 'आगे आने वाले',
    finished: '{0} फ़ोल्डरों का रिवीज़न शेड्यूल पूरा हुआ',
    foldersTitle: 'आपके फ़ोल्डर',
    newFolder: '+ नया फ़ोल्डर',
    folderNamePlaceholder: 'फ़ोल्डर का नाम',
    save: 'सेव',
    boxCount: 'बॉक्स: {0}',
    folderEnds: 'रिवीज़न शेड्यूल खत्म: {0}',
    deleteFolder: 'फ़ोल्डर हटाएँ',
    confirmRemoveFolder: 'यह फ़ोल्डर और इसमें मौजूद सभी फ़ाइलें हटाएँ? आपके सेव किए गए नोट्स पर इसका असर नहीं पड़ेगा।',
    addBox: '+ बॉक्स जोड़ें',
    boxDefault: 'बॉक्स',
    boxNamePlaceholder: 'विषय या बॉक्स का नाम',
    addFiles: 'फ़ोटो या PDF जोड़ें',
    uploadHere: 'यहाँ फ़ोटो या PDF फ़ाइलें अपलोड करें',
    removeFile: 'हटाएँ',
    removeBox: 'बॉक्स हटाएँ',
    confirmRemoveBox: 'यह बॉक्स और इसमें मौजूद सभी फ़ाइलें हटाएँ?',
    splitLabel: 'इस PDF को बाँटें',
    splitBtn: 'बाँटें',
    parts: '{0} भाग',
    folderLimit: 'फ़ोल्डर की सीमा पूरी हो गई है।',
    boxLimit: 'इस फ़ोल्डर में बॉक्स की सीमा पूरी हो गई है।',
    addFailed: 'फ़ाइलें नहीं जुड़ सकीं। आपके डिवाइस में स्टोरेज कम हो सकती है।',
    splitFailed: 'यह PDF बाँटी नहीं जा सकी।',
    cleared: '{0} का रिवीज़न शेड्यूल पूरा हो गया। फ़ोल्डर और उसकी फ़ाइलें हटा दी गई हैं। आपके सेव किए गए नोट्स, Notes में उपलब्ध रहेंगे।',
    preparing: 'आपकी फ़ाइलें खुल रही हैं…',
    openFailed: 'ये फ़ाइलें नहीं खुल पाईं। कृपया इन्हें दोबारा जोड़ें।',
    close: 'बंद करें',
    onDevice: 'फ़ाइलें सिर्फ़ इसी डिवाइस पर सेव होती हैं।',
  },
  hinglish: {
    tabRoadmap: 'Roadmap ke topics',
    tabFiles: 'Meri files',
    subtitle: 'Har din ki padhai ke liye ek folder banayein. Har subject ka material alag box mein rakhein. Folder 1, 3, 7 aur 15 din baad review ke liye dikhega. 15 din ke review ke baad folder is plan se hat jayega.',
    todayTitle: "Aaj ka plan",
    tipSmall: 'Chhoti shuruaat karein: aaj sirf 10 minute padhna bhi kaafi hai.',
    tipCalm: 'Ek din chhoot gaya? Koi baat nahi. Aaj ke plan se phir shuru karein.',
    tipTalk: 'Topic dohrane ke baad, use do minute tak bolkar samjhane ki koshish karein.',
    tipChecklist: 'Aaj ke saare boxes ek-ek karke poore karein.',
    todayFolder: 'Aaj ke folders',
    revisions: 'Dohrana hai',
    revisionDay: '{0} din baad',
    open: 'Kholein',
    nothingToday: 'Aaj ke liye koi folder schedule nahi hai. Shuru karne ke liye neeche \'Naya folder\' chunein.',
    allClear: 'Aaj dohrane ke liye kuch nahi hai.',
    upcoming: 'Aane wale reviews',
    finished: '{0} folders ka review schedule poora hua',
    foldersTitle: 'Aapke folders',
    newFolder: '+ Naya folder',
    folderNamePlaceholder: 'Folder ka naam',
    save: 'Save karein',
    boxCount: '{0} boxes',
    folderEnds: 'Aakhri review: {0}',
    deleteFolder: 'Folder hatayein',
    confirmRemoveFolder: 'Kya aap is folder aur iski sabhi files ko hatana chahte hain? Aapke Notes mein save kiye gaye notes par iska asar nahi padega.',
    addBox: '+ Box jodein',
    boxDefault: 'Box',
    boxNamePlaceholder: 'Subject ya box ka naam',
    addFiles: 'Photos ya PDF jodein',
    uploadHere: 'Yahan photos ya PDF upload karein',
    removeFile: 'Hataayein',
    removeBox: 'Box hatayein',
    confirmRemoveBox: 'Kya aap is box aur iski saari files ko delete karna chahte hain?',
    splitLabel: 'PDF ko hisson mein baantein',
    splitBtn: 'Baantein',
    parts: '{0} hisse',
    folderLimit: 'Folder limit poori ho gayi hai.',
    boxLimit: 'Is folder ki box limit poori ho gayi hai.',
    addFailed: 'Files add nahi ho sakin. Ho sakta hai aapke device mein storage kam ho.',
    splitFailed: 'Yeh PDF hisson mein nahi bant saki.',
    cleared: '{0} ka review schedule poora ho gaya. Folder aur uski files hata di gayi hain. Aapke saved notes Notes mein milte rahenge.',
    preparing: 'Aapki files taiyar ho rahi hain…',
    openFailed: 'Ye files nahi khul sakin. Kripya inhe dobara jodein.',
    close: 'Band karein',
    onDevice: 'Files sirf isi device par save hoti hain.',
  },
};
