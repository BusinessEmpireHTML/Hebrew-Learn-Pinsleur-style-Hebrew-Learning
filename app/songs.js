// Songs for the Song tab. Only songs whose words are free to use: traditional songs and Bible verses.
// (A modern song needs its writer's permission; one without it can still be "words only", with
// sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Hebrew with vowel points; spaces mark the pieces used for reverse building),
//             rom (one romanized word per Hebrew word, stress marked), en (meaning),
//             gloss: [English, Hebrew] pairs in English order, so the meaning lights up word by word
//   words: key vocabulary, taught at the start of the song lesson
//   more:  other words in the lyrics, taught next (optional)
//   Both lists are also added to the Words tab as a unit, so they enter spaced repetition.
//   video: YouTube video id for sing-along (empty = link to the source page only)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'hevenu-shalom',
    title: 'הֵבֵאנוּ שָׁלוֹם עֲלֵיכֶם',
    titleEn: 'Hevenu Shalom Aleichem',
    artist: 'Traditional',
    source: yt('Hevenu Shalom Aleichem'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'We have brought peace to you: a song of welcome, sung at gatherings all over the world. The easiest place to start.',
    sections: [
      {
        name: 'Song',
        lines: [
          { th: 'הֵבֵאנוּ שָׁלוֹם עֲלֵיכֶם', rom: 'hevénu shalóm aleichém', en: 'We have brought peace to you',
            gloss: [['We have brought', 'הֵבֵאנוּ'], ['peace', 'שָׁלוֹם'], ['to you', 'עֲלֵיכֶם']] },
          { th: 'הֵבֵאנוּ שָׁלוֹם, שָׁלוֹם, שָׁלוֹם עֲלֵיכֶם', rom: 'hevénu shalóm, shalóm, shalóm aleichém', en: 'We have brought peace, peace, peace to you',
            gloss: [['We have brought', 'הֵבֵאנוּ'], ['peace, peace, peace', 'שָׁלוֹם'], ['to you', 'עֲלֵיכֶם']] },
        ],
      },
    ],
    words: [
      { id: 'song-hevenu', en: 'we have brought', th: 'הֵבֵאנוּ', rom: 'hevénu' },
      { id: 'song-aleichem', en: 'upon you, to you (said to a group)', th: 'עֲלֵיכֶם', rom: 'aleichém',
        note: [{ en: 'The same word is in the greeting shalom aleichem, peace be upon you.' }] },
    ],
  },
  {
    id: 'hine-ma-tov',
    title: 'הִנֵּה מַה טּוֹב',
    titleEn: 'Hine Ma Tov',
    artist: 'Psalm 133:1 · many melodies',
    source: yt('Hine Ma Tov'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 133:1: how good and how pleasant it is for brothers to sit together. Sung at gatherings and around the table.',
    sections: [
      {
        name: 'Song',
        lines: [
          { th: 'הִנֵּה מַה טּוֹב וּמַה נָּעִים', rom: 'hiné ma tov umá naím', en: 'How good and how pleasant it is',
            gloss: [['How', ['הִנֵּה', 'מַה']], ['good', 'טּוֹב'], ['and how', 'וּמַה'], ['pleasant', 'נָּעִים']] },
          { th: 'שֶׁבֶת אַחִים גַּם יָחַד', rom: 'shévet achím gam yáchad', en: 'for brothers to sit together',
            gloss: [['to sit', 'שֶׁבֶת'], ['brothers', 'אַחִים'], ['together', ['גַּם', 'יָחַד']]] },
        ],
      },
    ],
    words: [
      { id: 'song-ma-how', en: 'how (in praise: how good!)', th: 'מַה טּוֹב', rom: 'ma tov' },
      { id: 'song-shevet', en: 'sitting, dwelling (poetic)', th: 'שֶׁבֶת', rom: 'shévet' },
      { id: 'song-achim', en: 'brothers; brothers and sisters', th: 'אַחִים', rom: 'achím',
        note: [{ en: 'One brother is ach. Achim also means siblings, or a whole people.' }] },
      { id: 'song-yachad', en: 'together', th: 'יָחַד', rom: 'yáchad',
        note: [{ en: 'In everyday speech: beyachad.' }, { th: 'בְּיַחַד' }] },
    ],
  },
  {
    id: 'shalom-chaverim',
    title: 'שָׁלוֹם חֲבֵרִים',
    titleEn: 'Shalom Chaverim',
    artist: 'Traditional · sung as a round',
    source: yt('Shalom Chaverim song'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Goodbye, friends, till we meet again: a round, so a group can start it one after another.',
    sections: [
      {
        name: 'Song',
        lines: [
          { th: 'שָׁלוֹם חֲבֵרִים, שָׁלוֹם חֲבֵרִים', rom: 'shalóm chaverím, shalóm chaverím', en: 'Goodbye, friends, goodbye, friends',
            gloss: [['Goodbye', 'שָׁלוֹם'], ['friends', 'חֲבֵרִים']] },
          { th: 'שָׁלוֹם, שָׁלוֹם', rom: 'shalóm, shalóm', en: 'Peace, peace',
            gloss: [['Peace, peace', 'שָׁלוֹם']] },
          { th: 'לְהִתְרָאוֹת, לְהִתְרָאוֹת', rom: 'lehitraót, lehitraót', en: 'Till we meet again, till we meet again',
            gloss: [['Till we meet again', 'לְהִתְרָאוֹת']] },
          { th: 'שָׁלוֹם, שָׁלוֹם', rom: 'shalóm, shalóm', en: 'Peace, peace',
            gloss: [['Peace, peace', 'שָׁלוֹם']] },
        ],
      },
    ],
    words: [
      { id: 'song-chaverim', en: 'friends', th: 'חֲבֵרִים', rom: 'chaverím',
        note: [{ en: 'One friend is chaver. The ending im makes a plural.' }] },
    ],
  },
  {
    id: 'hava-nagila',
    title: 'הָבָה נָגִילָה',
    titleEn: 'Hava Nagila',
    artist: 'Traditional melody · words by A. Z. Idelsohn, 1918',
    source: yt('Hava Nagila'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Come, let us rejoice: the best-known Hebrew song in the world, danced at weddings and celebrations.',
    sections: [
      {
        name: 'Verse',
        lines: [
          { th: 'הָבָה נָגִילָה', rom: 'háva nagíla', en: 'Come, let us rejoice',
            gloss: [['Come', 'הָבָה'], ['let us rejoice', 'נָגִילָה']] },
          { th: 'הָבָה נָגִילָה וְנִשְׂמְחָה', rom: 'háva nagíla venismechá', en: 'Come, let us rejoice and be glad',
            gloss: [['Come', 'הָבָה'], ['let us rejoice', 'נָגִילָה'], ['and be glad', 'וְנִשְׂמְחָה']] },
          { th: 'הָבָה נְרַנְּנָה וְנִשְׂמְחָה', rom: 'háva neranená venismechá', en: 'Come, let us sing and be glad',
            gloss: [['Come', 'הָבָה'], ['let us sing', 'נְרַנְּנָה'], ['and be glad', 'וְנִשְׂמְחָה']] },
        ],
      },
      {
        name: 'Ending',
        lines: [
          { th: 'עוּרוּ, עוּרוּ אַחִים', rom: 'úru, úru achím', en: 'Wake up, wake up, brothers',
            gloss: [['Wake up, wake up', 'עוּרוּ'], ['brothers', 'אַחִים']] },
          { th: 'עוּרוּ אַחִים בְּלֵב שָׂמֵחַ', rom: 'úru achím belév saméach', en: 'Wake up, brothers, with a happy heart',
            gloss: [['Wake up', 'עוּרוּ'], ['brothers', 'אַחִים'], ['with a heart', 'בְּלֵב'], ['happy', 'שָׂמֵחַ']] },
        ],
      },
    ],
    words: [
      { id: 'song-hava', en: "come on, let's (old-fashioned)", th: 'הָבָה', rom: 'háva' },
      { id: 'song-nagila', en: "let's rejoice", th: 'נָגִילָה', rom: 'nagíla' },
      { id: 'song-venismecha', en: 'and let us be glad', th: 'וְנִשְׂמְחָה', rom: 'venismechá',
        note: [{ en: 'From the root of simcha, joy, like sameach, happy.' }] },
      { id: 'song-neranena', en: "let's sing (for joy)", th: 'נְרַנְּנָה', rom: 'neranená' },
      { id: 'song-uru', en: 'wake up! (to a group)', th: 'עוּרוּ', rom: 'úru' },
      { id: 'song-belev', en: 'with a heart, in the heart', th: 'בְּלֵב', rom: 'belév',
        note: [{ en: 'Lev is heart.' }] },
    ],
  },
  {
    id: 'lo-yisa-goy',
    title: 'לֹא יִשָּׂא גוֹי',
    titleEn: 'Lo Yisa Goy',
    artist: 'Isaiah 2:4 · traditional melody',
    source: yt('Lo Yisa Goy song'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Isaiah 2:4: nation shall not lift up sword against nation, neither shall they learn war any more.',
    sections: [
      {
        name: 'Song',
        lines: [
          { th: 'לֹא יִשָּׂא גוֹי אֶל גּוֹי חֶרֶב', rom: 'lo yisá goy el goy chérev', en: 'Nation shall not lift up sword against nation',
            gloss: [['Nation', 'גוֹי'], ['shall not', 'לֹא'], ['lift up', 'יִשָּׂא'], ['sword', 'חֶרֶב'], ['against', 'אֶל'], ['nation', 'גּוֹי']] },
          { th: 'וְלֹא יִלְמְדוּ עוֹד מִלְחָמָה', rom: 'velo yilmedú od milchamá', en: 'neither shall they learn war any more',
            gloss: [['neither', 'וְלֹא'], ['shall they learn', 'יִלְמְדוּ'], ['war', 'מִלְחָמָה'], ['any more', 'עוֹד']] },
        ],
      },
    ],
    words: [
      { id: 'song-yisa', en: 'will lift up, will carry', th: 'יִשָּׂא', rom: 'yisá' },
      { id: 'song-goy', en: 'a nation, a people', th: 'גוֹי', rom: 'goy',
        note: [{ en: 'In the Bible, any nation, Israel included.' }] },
      { id: 'song-el', en: 'to, towards; here: against', th: 'אֶל', rom: 'el' },
      { id: 'song-cherev', en: 'a sword', th: 'חֶרֶב', rom: 'chérev' },
      { id: 'song-yilmedu', en: 'they will learn', th: 'יִלְמְדוּ', rom: 'yilmedú',
        note: [{ en: 'The same root as lomed, learning.' }] },
      { id: 'song-milchama', en: 'war', th: 'מִלְחָמָה', rom: 'milchamá' },
    ],
  },
];

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
