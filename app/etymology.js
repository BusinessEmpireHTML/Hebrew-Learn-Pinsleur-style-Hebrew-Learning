// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// For Hebrew this becomes the roots explorer in Phase 4: most words are built from a three-letter root,
//   e.g. שׁ־ל־ם gives שָׁלוֹם (peace, hello), שָׁלֵם (whole), לְשַׁלֵּם (to pay).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Hebrew, romanization, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'בְּבַקָּשָׁה': { en: "please; you're welcome", parts: [['בְּ', 'be', 'in, with'], ['בַּקָּשָׁה', 'bakashá', 'a request']], note: 'With a request. The root ב־ק־שׁ (ask, seek) also gives לְבַקֵּשׁ, to ask for.' },
  'לְהִתְרָאוֹת': { en: 'goodbye, see you', parts: [['לְ', 'le', 'to'], ['הִתְרָאוֹת', 'hitraót', 'seeing each other']], note: 'From the root ר־א־ה, to see: the same root as רוֹאֶה, he sees.' },
  'מֵאַמֶרִיקָה': { en: 'from America', parts: [['מֵ', 'me', 'from'], ['אַמֶרִיקָה', 'amérika', 'America']] },
  'בְּעִבְרִית': { en: 'in Hebrew', parts: [['בְּ', 'be', 'in'], ['עִבְרִית', 'ivrít', 'Hebrew']] },
};

// Roots: most Hebrew words are built on a root of three letters that carries a core meaning. The word
// card shows a tapped word's root and its family, and Words › Roots lists them all. Most of the words
// are from the course; a few more are added to show the family (they get audio like everything else).
//   { root, en: the core meaning, note (optional), words: [[Hebrew, romanization, meaning], ...] }
// Every root and word should be checked by a native speaker (docs/REVIEW.md).
window.ROOTS = [
  { root: 'שׁ־ל־ם', en: 'whole, complete, peace', words: [['שָׁלוֹם', 'shalóm', 'hello; peace'], ['שְׁלוֹמְךָ', 'shlomchá', 'your wellbeing (to a man)'], ['שְׁלֵמָה', 'shlemá', 'complete'], ['לְשַׁלֵּם', 'leshalém', 'to pay: to make it whole']] },
  { root: 'ד־ב־ר', en: 'speaking', words: [['מְדַבֵּר', 'medabér', 'speaks'], ['תְּדַבֵּר', 'tedabér', 'speak! (to a man)'], ['נְדַבֵּר', 'nedabér', "we'll talk"], ['דָּבָר', 'davár', 'a thing, a word']] },
  { root: 'ל־מ־ד', en: 'learning', words: [['לוֹמֵד', 'loméd', 'learns, is learning'], ['לוֹמֶדֶת', 'lomédet', 'learns (a woman)'], ['תַּלְמִיד', 'talmíd', 'a pupil'], ['לְלַמֵּד', 'lelaméd', 'to teach']] },
  { root: 'ע־ב־ד', en: 'work', words: [['עוֹבֵד', 'ovéd', 'works'], ['עוֹבֶדֶת', 'ovédet', 'works (a woman)'], ['הָעֲבוֹדָה', 'haavodá', 'the work, the job']] },
  { root: 'י־ד־ע', en: 'knowing', words: [['יוֹדֵעַ', 'yodéa', 'knows'], ['יוֹדַעַת', 'yodáat', 'knows (a woman)'], ['הוֹדָעָה', 'hodaá', 'a message: something made known']] },
  { root: 'ב־ר־ך', en: 'blessing', words: [['בָּרוּךְ', 'barúch', 'blessed'], ['בְּרוּכִים', 'bruchím', 'blessed (plural), as in welcome'], ['יְבָרֵךְ', 'yevaréch', 'will bless'], ['בְּרָכָה', 'brachá', 'a blessing']] },
  { root: 'ח־שׁ־ב', en: 'thinking, counting', words: [['חוֹשֵׁב', 'choshév', 'thinks'], ['חֶשְׁבּוֹן', 'cheshbón', 'the bill: the counting up'], ['חָשׁוּב', 'chashúv', 'important: worth thinking about']] },
  { root: 'שׁ־מ־ע', en: 'hearing', words: [['שׁוֹמֵעַ', 'shoméa', 'hears'], ['לִשְׁמוֹעַ', 'lishmóa', 'to hear'], ['נִשְׁמָע', 'nishmá', "is heard, as in how's it going"]] },
  { root: 'ר־א־ה', en: 'seeing', words: [['לְהִתְרָאוֹת', 'lehitraót', 'goodbye: to see each other'], ['נִתְרָאֶה', 'nitraé', "we'll see each other"], ['רוֹאֶה', 'roé', 'sees']] },
  { root: 'ק־ר־א', en: 'calling, reading', words: [['קוֹרְאִים', 'korím', 'they call; they read'], ['לִקְרוֹא', 'likró', 'to read; to call']] },
  { root: 'ע־ז־ר', en: 'helping', words: [['עֶזְרָה', 'ezrá', 'help'], ['לַעֲזוֹר', 'laazór', 'to help'], ['אֶעֱזוֹר', 'eezór', "I'll help"]] },
  { root: 'נ־ס־ע', en: 'travelling (by bus, car, train)', words: [['נוֹסֵעַ', 'noséa', 'travels, goes'], ['לִנְסוֹעַ', 'linsóa', 'to travel, to go'], ['נְסִיעָה', 'nesiá', 'a ride, a trip']] },
  { root: 'פ־ת־ח', en: 'opening', words: [['פָּתוּחַ', 'patúach', 'open'], ['נִפְתָּח', 'niftách', 'opens'], ['הַמַּפְתֵּחַ', 'hamaftéach', 'the key: what opens']] },
  { root: 'ס־ג־ר', en: 'closing', words: [['סָגוּר', 'sagúr', 'closed'], ['נִסְגָּר', 'nisgár', 'closes']] },
  { root: 'א־ה־ב', en: 'love', words: [['אוֹהֵב', 'ohév', 'loves, likes'], ['אוֹהֶבֶת', 'ohévet', 'loves (a woman)'], ['אַהֲבָה', 'ahavá', 'love']] },
  { root: 'שׂ־מ־ח', en: 'joy', words: [['שָׂמֵחַ', 'saméach', 'happy'], ['שְׂמֵחָה', 'smechá', 'happy (a woman)'], ['בְּשִׂמְחָה', 'besimchá', 'gladly: with joy'], ['שִׂמְחָה', 'simchá', 'joy; a celebration']] },
  { root: 'ט־י־ל', en: 'going around, trips', words: [['לְטַיֵּל', 'letayél', 'to travel, to take a walk'], ['טִיּוּל', 'tiyúl', 'a trip, a hike']] },
  { root: 'פ־ל־ל', en: 'prayer', words: [['לְהִתְפַּלֵּל', 'lehitpalél', 'to pray'], ['מִתְפַּלֵּל', 'mitpalél', 'prays'], ['תְּפִילָּה', 'tfilá', 'a prayer']] },
  { root: 'ז־מ־ן', en: 'time, inviting', words: [['זְמַן', 'zman', 'time'], ['הַזְמָנָה', 'hazmaná', 'a reservation; an invitation'], ['מוּזְמָנִים', 'muzmaním', 'invited'], ['תַּזְמִין', 'tazmín', 'order, call for (to a man)']] },
  { root: 'ב־ק־שׁ', en: 'asking', words: [['בְּבַקָּשָׁה', 'bevakashá', 'please: with a request'], ['לְבַקֵּשׁ', 'levakésh', 'to ask for']] },
  { root: 'ב־ו־א', en: 'coming', words: [['בּוֹא', 'bo', 'come! (to a man)'], ['הַבָּא', 'habá', 'the next: the one coming'], ['הַבָּאִים', 'habaím', 'those who come']] },
  { root: 'ג־ד־ל', en: 'big, growing', words: [['גָּדוֹל', 'gadól', 'big'], ['גְּדוֹלָה', 'gdolá', 'big (feminine form)'], ['לִגְדּוֹל', 'ligdól', 'to grow up']] },
  { root: 'ר־ג־שׁ', en: 'feeling', words: [['מַרְגִּישׁ', 'margísh', 'feels'], ['מִתְרַגֵּשׁ', 'mitragésh', 'is excited, is moved'], ['רֶגֶשׁ', 'régesh', 'a feeling']] },
  { root: 'ע־שׂ־ה', en: 'doing, making', words: [['עוֹשֶׂה', 'osé', 'does, makes'], ['לַעֲשׂוֹת', 'laasót', 'to do']] },
  { root: 'ס־כ־ם', en: 'summing up, agreeing', words: [['מַסְכִּים', 'maskím', 'agrees'], ['סְכוּם', 'skum', 'a sum']] },
  { root: 'ט־ע־ם', en: 'taste', words: [['טָעִים', 'taím', 'tasty'], ['טַעַם', 'táam', 'a taste']] },
  { root: 'כ־ת־ב', en: 'writing', note: 'Not in the course yet, but one of the most useful roots to know.', words: [['כּוֹתֵב', 'kotév', 'writes'], ['מִכְתָּב', 'michtáv', 'a letter (that you send)'], ['כְּתוֹבֶת', 'któvet', 'an address']] },
];
