// Course content for the audio app: modern Israeli Hebrew.
//
// Each item is one thing the learner learns to SAY.
//   en    – what the English narrator asks for ("How do you say: <en>?")
//   th    – the Hebrew, with vowel points (niqqud), sent to the voice. (The field is called th because the
//           engine comes from a Thai course; here it always holds Hebrew.)
//   rom   – romanization with the stressed vowel marked (shalóm, bóker). One romanized word for each
//           Hebrew word, so the follow-along text can light them up together.
//   parts – optional back-chaining steps, played end-first before the whole phrase
//   note  – optional narration after the introduction: segments of {en} or {th}
//
// Gendered words (see app/lang.js):
//   {רוֹצֶה|רוֹצָה}   the speaker's form: male | female   (romanization: {rotzé|rotzá})
//   {>אַתָּה|אַתְּ}   the listener's form: to a man | to a woman   (romanization: {>atá|at})
// A phrase with listener forms gets "(to a man)" or "(to a woman)" added to its English automatically.
//
// Every phrase needs checking by a native speaker before it is final: see README, "Help wanted".

window.COURSE = {
  units: [
    {
      key: 'greetings',
      level: 'A1',
      title: 'Unit 1 · Greetings',
      items: [
        { id: 'hello', en: 'hello', th: 'שָׁלוֹם', rom: 'shalóm',
          note: [{ en: 'Shalom means peace. Israelis use it for hello and for goodbye.' }] },
        { id: 'good-morning', en: 'good morning', th: 'בֹּקֶר טוֹב', rom: 'bóker tov',
          parts: [{ th: 'טוֹב', rom: 'tov' }],
          note: [{ en: 'Tov means good. The usual answer is: morning of light.' }, { th: 'בֹּקֶר אוֹר' }] },
        { id: 'good-evening', en: 'good evening', th: 'עֶרֶב טוֹב', rom: 'érev tov' },
        { id: 'how-are-you', en: 'how are you?', th: 'מָה {>שְׁלוֹמְךָ|שְׁלוֹמֵךְ}?', rom: 'ma {>shlomchá|shloméch}?',
          note: [{ en: 'Literally: what is your peace? The ending changes for a man or a woman.' }] },
        { id: 'whats-up', en: "how's it going? (casual)", th: 'מָה נִשְׁמָע?', rom: 'ma nishmá?',
          note: [{ en: 'Literally: what is heard? The same for everyone, man or woman.' }] },
        { id: 'all-good', en: "everything's good", th: 'הַכֹּל טוֹב', rom: 'hakól tov',
          parts: [{ th: 'טוֹב', rom: 'tov' }] },
        { id: 'im-fine', en: "I'm fine, I'm okay", th: 'אֲנִי בְּסֵדֶר', rom: 'aní beséder',
          parts: [{ th: 'בְּסֵדֶר', rom: 'beséder' }],
          note: [{ en: 'Beseder on its own means okay, in order. You will hear it all day.' }] },
        { id: 'thank-god', en: 'thank God (fine, thanks to God)', th: 'בָּרוּךְ הַשֵּׁם', rom: 'barúch hashém',
          note: [{ en: 'Literally: blessed is the Name. A very common answer to how are you, from religious and non-religious Israelis alike.' }] },
        { id: 'and-you', en: 'and you? (how about you)', th: 'וּמָה {>אִתְּךָ|אִתָּךְ}?', rom: 'umá {>itchá|itách}?' },
        { id: 'thanks', en: 'thank you', th: 'תּוֹדָה', rom: 'todá' },
        { id: 'thanks-a-lot', en: 'thank you very much', th: 'תּוֹדָה רַבָּה', rom: 'todá rabá',
          parts: [{ th: 'רַבָּה', rom: 'rabá' }] },
        { id: 'please', en: "please, or you're welcome", th: 'בְּבַקָּשָׁה', rom: 'bevakashá',
          note: [{ en: 'One word for both: please, when you ask, and you are welcome, after thank you.' }] },
        { id: 'sorry', en: 'sorry, or excuse me', th: 'סְלִיחָה', rom: 'slichá',
          note: [{ en: 'Use it to say sorry, and to get past someone or to get their attention.' }] },
        { id: 'yes-no', en: 'yes, no', th: 'כֵּן, לֹא', rom: 'ken, lo' },
        { id: 'whats-your-name', en: "what's your name?", th: 'אֵיךְ קוֹרְאִים {>לְךָ|לָךְ}?', rom: 'éich korím {>lechá|lach}?',
          parts: [{ th: 'קוֹרְאִים {>לְךָ|לָךְ}', rom: 'korím {>lechá|lach}' }],
          note: [{ en: 'Literally: how do they call you?' }] },
        { id: 'my-name-is', en: 'my name is…', th: 'קוֹרְאִים לִי', rom: 'korím li',
          note: [{ en: 'Literally: they call me. Say your name right after it.' }] },
        { id: 'nice-to-meet-you', en: 'nice to meet you', th: 'נָעִים מְאוֹד', rom: 'naím meód',
          note: [{ en: 'Literally: very pleasant. The same for everyone.' }] },
        { id: 'where-from', en: 'where are you from?', th: 'מֵאֵיפֹה {>אַתָּה|אַתְּ}?', rom: "me'éifo {>atá|at}?",
          note: [{ en: 'You is ata to a man and at to a woman.' }] },
        { id: 'from-america', en: "I'm from America", th: 'אֲנִי מֵאַמֶרִיקָה', rom: "aní me'amérika",
          note: [{ en: 'Me at the front of a word means from. From England:' }, { th: 'מֵאַנְגְלִיָּה' }] },
        { id: 'learning-hebrew', en: "I'm learning Hebrew", th: 'אֲנִי {לוֹמֵד|לוֹמֶדֶת} עִבְרִית', rom: 'aní {loméd|lomédet} ivrít',
          parts: [{ th: 'עִבְרִית', rom: 'ivrít' }],
          note: [{ en: 'The word for learning changes with who is speaking: a man says lomed, a woman lomedet.' }] },
        { id: 'well-done', en: 'well done! great job!', th: 'כָּל הַכָּבוֹד', rom: 'kol hakavód',
          note: [{ en: 'Literally: all the honor.' }] },
        { id: 'goodbye', en: 'goodbye, see you', th: 'לְהִתְרָאוֹת', rom: 'lehitraót',
          note: [{ en: 'Literally: to see each other again. With friends, many Israelis just say bye.' }, { th: 'בַּיי' }] },
        { id: 'shabbat-shalom', en: 'have a good Sabbath', th: 'שַׁבָּת שָׁלוֹם', rom: 'shabát shalóm',
          note: [{ en: 'Said from Friday afternoon until Saturday evening, as hello and as goodbye.' }] },
      ],
    },
    {
      key: 'getting-by',
      level: 'A1',
      title: 'Unit 2 · Getting by',
      items: [
        { id: 'dont-understand', en: "I don't understand", th: 'אֲנִי לֹא {מֵבִין|מְבִינָה}', rom: 'aní lo {mevín|mevína}',
          parts: [{ th: 'לֹא {מֵבִין|מְבִינָה}', rom: 'lo {mevín|mevína}' }],
          note: [{ en: 'Lo means no, and before a verb it means not.' }] },
        { id: 'understand', en: 'I understand', th: 'אֲנִי {מֵבִין|מְבִינָה}', rom: 'aní {mevín|mevína}' },
        { id: 'speak-slowly', en: 'speak slowly, please', th: '{>תְּדַבֵּר|תְּדַבְּרִי} לְאַט, בְּבַקָּשָׁה', rom: '{>tedabér|tedabrí} leát, bevakashá',
          parts: [{ th: 'לְאַט, בְּבַקָּשָׁה', rom: 'leát, bevakashá' }],
          note: [{ en: 'Leat means slowly. Leat leat means very slowly, or take it easy.' }] },
        { id: 'again', en: 'once more, please', th: 'עוֹד פַּעַם, בְּבַקָּשָׁה', rom: 'od páam, bevakashá',
          parts: [{ th: 'פַּעַם, בְּבַקָּשָׁה', rom: 'páam, bevakashá' }],
          note: [{ en: 'Literally: another time.' }] },
        { id: 'speak-english', en: 'do you speak English?', th: '{>אַתָּה מְדַבֵּר|אַתְּ מְדַבֶּרֶת} אַנְגְּלִית?', rom: '{>atá medabér|at medabéret} anglít?',
          parts: [{ th: 'אַנְגְּלִית', rom: 'anglít' }],
          note: [{ en: 'A question is a statement said with a rise at the end.' }] },
        { id: 'little-hebrew', en: 'I speak a little Hebrew', th: 'אֲנִי {מְדַבֵּר|מְדַבֶּרֶת} קְצָת עִבְרִית', rom: 'aní {medabér|medabéret} ktzat ivrít',
          parts: [{ th: 'קְצָת עִבְרִית', rom: 'ktzat ivrít' }] },
        { id: 'how-say-hebrew', en: 'how do you say this in Hebrew?', th: 'אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?', rom: 'éich omrím et ze beivrít?',
          parts: [{ th: 'בְּעִבְרִית', rom: 'beivrít' }, { th: 'אֶת זֶה בְּעִבְרִית', rom: 'et ze beivrít' }],
          note: [{ en: 'Be at the front of a word means in.' }] },
        { id: 'what-mean', en: 'what does it mean?', th: 'מָה זֶה אוֹמֵר?', rom: 'ma ze omér?' },
        { id: 'dont-know', en: "I don't know", th: 'אֲנִי לֹא {יוֹדֵעַ|יוֹדַעַת}', rom: 'aní lo {yodéa|yodáat}' },
        { id: 'no-problem', en: 'no problem', th: 'אֵין בְּעָיָה', rom: 'ein beayá' },
      ],
    },
  ],
};
