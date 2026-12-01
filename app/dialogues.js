// One short conversation per unit (keyed by the unit's key in course.js), used by the Pimsleur-style lessons.
//   who: 'A' = the learner (voiced to match the learner's gender), 'B' = the other person (the other voice)
//   Gendered words use the same marks as course.js: {m|f} for the speaker of the line, {>m|f} for the
//   person they are talking to. A talks to B and B talks to A, so each line fills in by itself.
//   en: meaning, shown on screen and used as the role-play prompt for A's lines.
window.DIALOGUES = {
  'greetings': {
    scene: 'You meet someone at a café in Tel Aviv.', you: 'the visitor',
    lines: [
      { who: 'B', th: 'שָׁלוֹם!', rom: 'shalóm!', en: 'Hello!' },
      { who: 'A', th: 'שָׁלוֹם! מָה {>שְׁלוֹמְךָ|שְׁלוֹמֵךְ}?', rom: 'shalóm! ma {>shlomchá|shloméch}?', en: 'Hello! How are you?' },
      { who: 'B', th: 'בָּרוּךְ הַשֵּׁם, הַכֹּל טוֹב. וּמָה {>אִתְּךָ|אִתָּךְ}?', rom: 'barúch hashém, hakól tov. umá {>itchá|itách}?', en: 'Thank God, everything is good. And you?' },
      { who: 'A', th: 'אֲנִי בְּסֵדֶר, תּוֹדָה.', rom: 'aní beséder, todá.', en: "I'm fine, thanks." },
      { who: 'B', th: 'אֵיךְ קוֹרְאִים {>לְךָ|לָךְ}?', rom: 'éich korím {>lechá|lach}?', en: "What's your name?" },
      { who: 'A', th: 'קוֹרְאִים לִי…', rom: 'korím li…', en: 'My name is… (then say your name)' },
      { who: 'B', th: 'נָעִים מְאוֹד. מֵאֵיפֹה {>אַתָּה|אַתְּ}?', rom: "naím meód. me'éifo {>atá|at}?", en: 'Nice to meet you. Where are you from?' },
      { who: 'A', th: 'אֲנִי מֵאַמֶרִיקָה.', rom: "aní me'amérika.", en: "I'm from America." },
      { who: 'A', th: 'אֲנִי {לוֹמֵד|לוֹמֶדֶת} עִבְרִית.', rom: 'aní {loméd|lomédet} ivrít.', en: "I'm learning Hebrew." },
      { who: 'B', th: 'כָּל הַכָּבוֹד!', rom: 'kol hakavód!', en: 'Well done!' },
      { who: 'A', th: 'תּוֹדָה רַבָּה!', rom: 'todá rabá!', en: 'Thank you very much!' },
      { who: 'B', th: 'בְּבַקָּשָׁה. לְהִתְרָאוֹת!', rom: 'bevakashá. lehitraót!', en: "You're welcome. See you!" },
      { who: 'A', th: 'לְהִתְרָאוֹת!', rom: 'lehitraót!', en: 'See you!' },
    ],
  },
  'getting-by': {
    scene: 'Someone at the bus stop asks you something, a little too fast.', you: 'the visitor',
    lines: [
      { who: 'B', th: 'סְלִיחָה, {>אַתָּה יוֹדֵעַ|אַתְּ יוֹדַעַת} מָה הַשָּׁעָה?', rom: 'slichá, {>atá yodéa|at yodáat} ma hashaá?', en: 'Excuse me, do you know what time it is?' },
      { who: 'A', th: 'סְלִיחָה, אֲנִי לֹא {מֵבִין|מְבִינָה}.', rom: 'slichá, aní lo {mevín|mevína}.', en: "Sorry, I don't understand." },
      { who: 'A', th: '{>תְּדַבֵּר|תְּדַבְּרִי} לְאַט, בְּבַקָּשָׁה.', rom: '{>tedabér|tedabrí} leát, bevakashá.', en: 'Speak slowly, please.' },
      { who: 'B', th: 'מָה… הַשָּׁעָה?', rom: 'ma… hashaá?', en: 'What… time is it?' },
      { who: 'A', th: 'אֲנִי לֹא {יוֹדֵעַ|יוֹדַעַת}. {>אַתָּה מְדַבֵּר|אַתְּ מְדַבֶּרֶת} אַנְגְּלִית?', rom: 'aní lo {yodéa|yodáat}. {>atá medabér|at medabéret} anglít?', en: "I don't know. Do you speak English?" },
      { who: 'B', th: 'קְצָת.', rom: 'ktzat.', en: 'A little.' },
      { who: 'A', th: 'אֲנִי {מְדַבֵּר|מְדַבֶּרֶת} קְצָת עִבְרִית.', rom: 'aní {medabér|medabéret} ktzat ivrít.', en: 'I speak a little Hebrew.' },
      { who: 'B', th: 'אֵין בְּעָיָה. בְּסֵדֶר.', rom: 'ein beayá. beséder.', en: "No problem. It's fine." },
      { who: 'A', th: 'תּוֹדָה!', rom: 'todá!', en: 'Thanks!' },
    ],
  },
};
