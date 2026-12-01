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
    // Hebrew as it is usually printed: without vowel points, in everyday spelling. Dropping the points
    // is not quite enough: where a word has o (cholam) or u (kubutz) without a vav, everyday spelling
    // adds one (בֹּקֶר is printed בוקר). Not before alef (לֹא, רֹאשׁ), not before a final he (אֵיפֹה), and
    // not in כֹּל, all, which is usually printed כל.
    stripPoints(s) {
      return s.split(/(\s+)/).map(word => {
        const chars = [...word];
        let out = '';
        for (let i = 0; i < chars.length; i++) {
          const c = chars[i];
          if (/[\u0591-\u05C7]/.test(c)) continue;
          out += c;
          if (!/[\u05D0-\u05EA]/.test(c) || c === '\u05D5') continue;
          let j = i + 1;
          const marks = [];
          while (j < chars.length && /[\u0591-\u05C7]/.test(chars[j])) marks.push(chars[j++]);
          const next = chars.slice(j).find(x => /[\u05D0-\u05EA]/.test(x));
          const lastLetter = !chars.slice(j).some(x => /[\u05D0-\u05EA]/.test(x) && x !== next) && next === '\u05D4';
          const bare = word.replace(/[^\u05D0-\u05EA]/g, '');
          if (marks.includes('\u05BB') && next !== '\u05D5') out += '\u05D5';
          else if (marks.includes('\u05B9') && next && next !== '\u05D0' && next !== '\u05D5' && !lastLetter && !/^[\u05D5\u05D4\u05D1\u05DC\u05DE\u05E9]*\u05DB\u05DC$/.test(bare)) out += '\u05D5';
        }
        return out;
      }).join('');
    },
    // Words the computer voices say wrongly, and a spelling they say right, sent to the voice only (the
    // screen keeps the real spelling). Both voices add a vowel after a final ךְ in these feminine forms,
    // so shloméch came out as shlomécha; with these spellings they end in a plain ch. Found by
    // measuring the recordings (does the word end in a vowel, or in the hiss of ch?). After changing
    // this list: python tools/generate_audio.py --redo-say
    say: {
      'שְׁלוֹמֵךְ': 'שלומייך',
      'לָךְ': 'לָח',
      'אִתָּךְ': 'אִתָּח',
      'אוֹתָךְ': 'אוֹתָח',
      'שֶׁלָּךְ': 'שֶׁלָּח',
      'אֵלַיִךְ': 'אלייך',
      'עָלַיִךְ': 'עלייך',
    },
    // The text to send to a voice: every word in say replaced by its spelling for the voice.
    spoken(text) {
      return text.replace(/[\u0591-\u05F4\uFB1D-\uFB4F]+/g, w => api.say[w] || w);
    },
    // Where synced progress is stored. Empty: sync is off. Deploy worker/ (see its README) and put its URL here.
    syncUrl: 'https://learn-hebrew-sync.businessempire767.workers.dev',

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
