// The language this app teaches. Everything the engine (app.js) needs to know about Hebrew is here.
(function () {
  const api = {
    code: 'he',
    bcp47: 'he-IL',           // browser speech and speech recognition
    name: 'Hebrew',
    dir: 'rtl',
    // The two people in every conversation, named after the voices (Avri and Hila, Microsoft neural voices).
    speakers: { male: 'Avi', female: 'Noa' },
    testPhrase: 'שָׁלוֹם, מָה נִשְׁמָע?',
    // Anything that is not part of a Hebrew word: letters, vowel points (niqqud) and the maqaf stay.
    notLetters: /[^֑-״יִ-ﭏ]/g,
    // Where synced progress is stored. Empty: sync is off. Deploy worker/ (see its README) and put its URL here.
    syncUrl: '',

    // Gendered words, written inline in the course text:
    //   {רוֹצֶה|רוֹצָה}  the speaker's form: male | female
    //   {>אַתָּה|אַתְּ}  the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. Romanization uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
