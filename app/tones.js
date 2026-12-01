// Hebrew has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up.
//   { key, kind, title, words: [[Hebrew, romanization, meaning], ...] }
//   kind: throat (ch, h, k), sibilant (sh, s, ts), rl (r, l), vowel (one vowel apart)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const SOUNDS = [
    { key: 'ch-h-1', kind: 'throat', title: 'ch or h', words: [['חֵן', 'chen', 'charm'], ['הֵן', 'hen', 'they (women)']] },
    { key: 'ch-h-2', kind: 'throat', title: 'ch or h', words: [['חֶבֶל', 'chével', 'rope'], ['הֶבֶל', 'hével', 'vanity, breath']] },
    { key: 'ch-k-1', kind: 'throat', title: 'ch or k', words: [['חוֹל', 'chol', 'sand'], ['קוֹל', 'kol', 'voice']] },
    { key: 'ch-k-2', kind: 'throat', title: 'ch or k', words: [['חַם', 'cham', 'hot'], ['קַם', 'kam', 'got up']] },
    { key: 'sh-s-1', kind: 'sibilant', title: 'sh or s', words: [['שָׁם', 'sham', 'there'], ['סַם', 'sam', 'a drug, poison']] },
    { key: 'sh-s-2', kind: 'sibilant', title: 'sh or s', words: [['שִׁיר', 'shir', 'song'], ['סִיר', 'sir', 'pot']] },
    { key: 'ts-s', kind: 'sibilant', title: 'ts or s', words: [['צִיר', 'tsir', 'axis; hinge'], ['סִיר', 'sir', 'pot']] },
    { key: 'r-l', kind: 'rl', title: 'r or l', words: [['רַק', 'rak', 'only'], ['לַק', 'lak', 'nail polish']] },
    { key: 'a-e', kind: 'vowel', title: 'a or e', words: [['שָׁם', 'sham', 'there'], ['שֵׁם', 'shem', 'name']] },
    { key: 'e-a', kind: 'vowel', title: 'e or a', words: [['כֵּן', 'ken', 'yes'], ['כָּאן', 'kan', 'here']] },
    { key: 'o-a', kind: 'vowel', title: 'o or a', words: [['לוֹ', 'lo', 'to him'], ['לָהּ', 'la', 'to her']] },
    { key: 'a-i', kind: 'vowel', title: 'a or i', words: [['מָה', 'ma', 'what'], ['מִי', 'mi', 'who']] },
  ];
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
