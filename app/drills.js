// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. The point is to understand a pattern, not to recognise a
// memorised phrase, so these are not taught anywhere else and are not put on a review schedule.
//
// One set per unit, unlocked when that unit's words have been learned. A set uses the words of its own
// unit plus words from the units before it. The sentences in a set are close to each other on purpose:
// the wrong answers offered for one are the meanings of the others, so only real understanding picks
// the right one. Keep at least four in a set.
//   [Hebrew, romanization, meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['בֹּקֶר טוֹב, מָה נִשְׁמָע?', 'bóker tov, ma nishmá?', "Good morning, how's it going?"],
    ['עֶרֶב טוֹב, מָה נִשְׁמָע?', 'érev tov, ma nishmá?', "Good evening, how's it going?"],
    ['תּוֹדָה, אֲנִי בְּסֵדֶר', 'todá, aní beséder', "Thanks, I'm fine."],
    ['לֹא, תּוֹדָה', 'lo, todá', 'No, thank you.'],
    ['כֵּן, תּוֹדָה רַבָּה', 'ken, todá rabá', 'Yes, thank you very much.'],
  ] },
  { unit: 'getting-by', items: [
    ['אֲנִי לֹא {יוֹדֵעַ|יוֹדַעַת} עִבְרִית', 'aní lo {yodéa|yodáat} ivrít', "I don't know Hebrew."],
    ['אֲנִי {מֵבִין|מְבִינָה} קְצָת עִבְרִית', 'aní {mevín|mevína} ktzat ivrít', 'I understand a little Hebrew.'],
    ['אֲנִי לֹא {מְדַבֵּר|מְדַבֶּרֶת} אַנְגְּלִית', 'aní lo {medabér|medabéret} anglít', "I don't speak English."],
    ['{>אַתָּה מֵבִין|אַתְּ מְבִינָה} עִבְרִית?', '{>atá mevín|at mevína} ivrít?', 'Do you understand Hebrew?'],
    ['מָה זֶה בְּעִבְרִית?', 'ma ze beivrít?', 'What is this in Hebrew?'],
  ] },
  { unit: 'numbers', items: [
    ['אַחַת, שְׁתַּיִם, שָׁלוֹשׁ', 'achát, shtáyim, shalósh', 'one, two, three'],
    ['שָׁלוֹשׁ, אַרְבַּע, חָמֵשׁ', 'shalósh, árba, chámesh', 'three, four, five'],
    ['שֵׁשׁ, שֶׁבַע, שְׁמוֹנֶה', 'shesh, shéva, shmóne', 'six, seven, eight'],
    ['תֵּשַׁע, עֶשֶׂר', 'tésha, éser', 'nine, ten'],
    ['אֶפֶס חָמֵשׁ אַרְבַּע', 'éfes chámesh árba', 'zero five four'],
  ] },
  { unit: 'money', items: [
    ['זֶה עוֹלֶה עֶשְׂרִים שֶׁקֶל', 'ze olé esrím shékel', 'It costs twenty shekels.'],
    ['זֶה עוֹלֶה חֲמִשִּׁים שֶׁקֶל', 'ze olé chamishím shékel', 'It costs fifty shekels.'],
    ['זֶה לֹא יָקָר', 'ze lo yakár', "It's not expensive."],
    ['זֶה זוֹל מִדַּי', 'ze zol midáy', "It's too cheap."],
    ['אֶפְשָׁר לְשַׁלֵּם בִּמְזוּמָן?', 'efshár leshalém bimzumán?', 'Can I pay in cash?'],
  ] },
  { unit: 'want-have-can', items: [
    ['אֲנִי לֹא {רוֹצֶה|רוֹצָה} קָפֶה', 'aní lo {rotzé|rotzá} kafé', "I don't want coffee."],
    ['אֵין לִי זְמַן', 'ein li zman', "I don't have time."],
    ['יֵשׁ לִי מַיִם', 'yesh li máyim', 'I have water.'],
    ['{>אַתָּה צָרִיךְ|אַתְּ צְרִיכָה} עֶזְרָה?', '{>atá tzarích|at tzrichá} ezrá?', 'Do you need help?'],
    ['אֵין פֹּה אִינְטֶרְנֶט', 'ein po ínternet', "There's no internet here."],
  ] },
  { unit: 'cafe', items: [
    ['תֵּה עִם חָלָב, בְּבַקָּשָׁה', 'te im chaláv, bevakashá', 'Tea with milk, please.'],
    ['קָפֶה בְּלִי חָלָב', 'kafé bli chaláv', 'Coffee without milk.'],
    ['תֵּה בְּלִי סוּכָּר', 'te bli sukár', 'Tea without sugar.'],
    ['הָפוּךְ קָטָן, בְּבַקָּשָׁה', 'hafúch katán, bevakashá', 'A small latte, please.'],
    ['כּוֹס תֵּה, בְּבַקָּשָׁה', 'kos te, bevakashá', 'A cup of tea, please.'],
  ] },
  { unit: 'food', items: [
    ['זֶה לֹא חָרִיף', 'ze lo charíf', "It's not spicy."],
    ['אֲנִי לֹא {רָעֵב|רְעֵבָה}', 'aní lo {raév|reevá}', "I'm not hungry."],
    ['אֲנִי {צָמֵא|צְמֵאָה} מְאוֹד', 'aní {tzamé|tzmeá} meód', "I'm very thirsty."],
    ['זֶה טָעִים, אֲבָל זֶה חָרִיף', 'ze taím, avál ze charíf', "It's tasty, but it's spicy."],
  ] },
  { unit: 'directions', items: [
    ['זֶה לֹא רָחוֹק', 'ze lo rachók', "It's not far."],
    ['זֶה שָׁם, יָמִינָה', 'ze sham, yamína', "It's there, to the right."],
    ['זֶה פֹּה, שְׂמֹאלָה', 'ze po, smóla', "It's here, to the left."],
    ['{>תִּפְנֶה|תִּפְנִי} שְׂמֹאלָה', '{>tifné|tifní} smóla', 'Turn left.'],
    ['זֶה קָרוֹב לַיָּם', 'ze karóv layám', "It's close to the beach."],
  ] },
  { unit: 'days', items: [
    ['הַיּוֹם יוֹם רִאשׁוֹן', 'hayóm yom rishón', 'Today is Sunday.'],
    ['מָחָר יוֹם שֵׁנִי', 'machár yom shení', 'Tomorrow is Monday.'],
    ['נִתְרָאֶה בְּיוֹם חֲמִישִׁי', 'nitraé beyóm chamishí', 'See you on Thursday.'],
    ['נִתְרָאֶה בַּשָּׁבוּעַ הַבָּא', 'nitraé bashavúa habá', 'See you next week.'],
  ] },
  { unit: 'telling-time', items: [
    ['הַשָּׁעָה שְׁתַּיִם', 'hashaá shtáyim', "It's two o'clock."],
    ['הַשָּׁעָה חָמֵשׁ וָחֵצִי', 'hashaá chámesh vachétzi', "It's half past five."],
    ['הַשָּׁעָה שָׁלוֹשׁ וָרֶבַע', 'hashaá shalósh varéva', "It's a quarter past three."],
    ['עוֹד עֶשֶׂר דַּקּוֹת', 'od éser dakót', 'In ten more minutes.'],
  ] },
  { unit: 'weather', items: [
    ['קַר מְאוֹד הַיּוֹם', 'kar meód hayóm', "It's very cold today."],
    ['מָחָר חַם', 'machár cham', "Tomorrow it's hot."],
    ['לֹא חַם לִי', 'lo cham li', "I'm not hot."],
    ['יוֹרֵד גֶּשֶׁם הַיּוֹם', 'yoréd géshem hayóm', "It's raining today."],
  ] },
  { unit: 'feelings', items: [
    ['אֲנִי לֹא {עָיֵף|עֲיֵפָה}', 'aní lo {ayéf|ayefá}', "I'm not tired."],
    ['אֲנִי {עָיֵף|עֲיֵפָה} מְאוֹד', 'aní {ayéf|ayefá} meód', "I'm very tired."],
    ['{>אַתָּה עָצוּב|אַתְּ עֲצוּבָה}?', '{>atá atzúv|at atzuvá}?', 'Are you sad?'],
    ['אֲנִי {שָׂמֵחַ|שְׂמֵחָה} מְאוֹד', 'aní {saméach|smechá} meód', "I'm very happy."],
  ] },
  { unit: 'health', items: [
    ['אֵין לִי תְּרוּפָה', 'ein li trufá', "I don't have medicine."],
    ['אֲנִי {צָרִיךְ|צְרִיכָה} תְּרוּפָה', 'aní {tzarích|tzrichá} trufá', 'I need medicine.'],
    ['אֲנִי {מַרְגִּישׁ|מַרְגִּישָׁה} טוֹב', 'aní {margísh|margishá} tov', 'I feel good.'],
    ['{>אַתָּה מַרְגִּישׁ|אַתְּ מַרְגִּישָׁה} טוֹב?', '{>atá margísh|at margishá} tov?', 'Do you feel well?'],
  ] },
  { unit: 'opinions', items: [
    ['זֶה לֹא יָפֶה', 'ze lo yafé', "It's not beautiful."],
    ['זֶה לֹא מְעַנְיֵן', 'ze lo meanyén', "It's not interesting."],
    ['זֶה חָשׁוּב מְאוֹד', 'ze chashúv meód', "It's very important."],
    ['אֲנִי {מַעֲדִיף|מַעֲדִיפָה} תֵּה', 'aní {maadíf|maadífa} te', 'I prefer tea.'],
  ] },
  { unit: 'past-1', items: [
    ['אָכַלְתִּי לֶחֶם', 'achálti léchem', 'I ate bread.'],
    ['קָנִיתִי קָפֶה', 'kaníti kafé', 'I bought coffee.'],
    ['הָלַכְתִּי לַשּׁוּק', 'haláchti lashúk', 'I went to the market.'],
    ['הָיִיתִי בַּשּׁוּק', 'hayíti bashúk', 'I was at the market.'],
    ['לֹא יָשַׁנְתִּי טוֹב', 'lo yashánti tov', "I didn't sleep well."],
  ] },
  { unit: 'past-2', items: [
    ['הוּא הָיָה בְּאֵילַת', 'hu hayá beeilát', 'He was in Eilat.'],
    ['הִיא הָלְכָה לַיָּם', 'hi halchá layám', 'She went to the beach.'],
    ['הוּא אָכַל פָלָאפֶל', 'hu achál faláfel', 'He ate falafel.'],
    ['מָה הִיא אָכְלָה?', 'ma hi achlá?', 'What did she eat?'],
  ] },
  { unit: 'future-1', items: [
    ['מָחָר אֵלֵךְ לַיָּם', 'machár eléch layám', "Tomorrow I'll go to the beach."],
    ['מָחָר אֶקְנֶה לֶחֶם', 'machár ekné léchem', "Tomorrow I'll buy bread."],
    ['נֹאכַל בַּשּׁוּק', 'nochál bashúk', "We'll eat at the market."],
    ['אֶהְיֶה בִּירוּשָׁלַיִם בְּעוֹד שָׁבוּעַ', 'ehyé birushaláyim beód shavúa', "I'll be in Jerusalem in a week."],
  ] },
  { unit: 'infinitives', items: [
    ['אֲנִי {רוֹצֶה|רוֹצָה} לִקְנוֹת לֶחֶם', 'aní {rotzé|rotzá} liknót léchem', 'I want to buy bread.'],
    ['אֲנִי {צָרִיךְ|צְרִיכָה} לִישׁוֹן', 'aní {tzarích|tzrichá} lishón', 'I need to sleep.'],
    ['אֲנִי לֹא {יָכוֹל|יְכוֹלָה} לֶאֱכוֹל בָּשָׂר', 'aní lo {yachól|yecholá} leechól basár', "I can't eat meat."],
    ['אָסוּר לֶאֱכוֹל פֹּה', 'asúr leechól po', "You can't eat here."],
  ] },
  { unit: 'already-never', items: [
    ['כְּבָר הָיִיתִי בְּאֵילַת', 'kvar hayíti beeilát', "I've already been to Eilat."],
    ['אַף פַּעַם לֹא אָכַלְתִּי פָלָאפֶל', 'af páam lo achálti faláfel', "I've never eaten falafel."],
    ['עוֹד לֹא אָכַלְתִּי', 'od lo achálti', "I haven't eaten yet."],
    ['אֲנִי תָּמִיד {שָׂמֵחַ|שְׂמֵחָה}', 'aní tamíd {saméach|smechá}', "I'm always happy."],
  ] },
];
