// The Hebrew alphabet for the Letters tab: letters, final forms and vowel points, in the order they are learned.
//
// Each item is one thing the learner learns to READ and WRITE.
//   th      – what is shown big on screen (vowel points sit on ◌, which stands for any letter)
//   name    – what the Hebrew voice says: the letter's or vowel's name, with vowel points
//   rom     – the name romanized, stress marked
//   kind    – 'letter', 'final' (the form at the end of a word) or 'vowel'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, rom, en}
//   final   – for a letter with a final form: that form;  base – for a final form: the usual form
//   same    – a letter that sounds the same (shown and said: "sounds the same as ט")
//   note    – optional, shown and said
// Letter pairs told apart by a dot (dagesh or the shin dot) are separate cards: בּ b and ב v.
// Every name and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const L = (th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind: 'letter', sound, say, example, ...more });
  const F = (th, name, rom, sound, say, example, base) => ({ id: 'L:' + th, th, name, rom, kind: 'final', sound, say, example, base });
  const V = (th, name, rom, sound, say, example, note) => ({ id: 'L:' + th, th, name, rom, kind: 'vowel', sound, say, example, note });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'letters-1', title: 'Letters 1 · alef to he',
        items: [
          L('א', 'אָלֶף', 'álef', 'silent', 'Silent. It carries a vowel, and you hear only the vowel', ex('אִמָּא', 'íma', 'mom'), { same: 'ע' }),
          L('בּ', 'בֵּית', 'bet', 'b', 'b, as in boy. The dot inside makes it b', ex('בַּיִת', 'báyit', 'house')),
          L('ב', 'בֵית', 'vet', 'v', 'v, as in very. Without the dot it is v', ex('חָלָב', 'chaláv', 'milk'), { same: 'ו' }),
          L('ג', 'גִּימֶל', 'gímel', 'g', 'g, as in go', ex('גָּדוֹל', 'gadól', 'big')),
          L('ד', 'דָּלֶת', 'dálet', 'd', 'd, as in door', ex('דָּג', 'dag', 'fish')),
          L('ה', 'הֵא', 'he', 'h', 'h, as in hat. At the end of a word it is silent', ex('הַיּוֹם', 'hayóm', 'today')),
        ],
      },
      {
        key: 'letters-2', title: 'Letters 2 · vav to yud',
        items: [
          L('ו', 'וָו', 'vav', 'v', 'v, as in very. It also carries the vowels o and u', ex('וֶרֶד', 'véred', 'rose'), { same: 'ב' }),
          L('ז', 'זַיִן', 'záyin', 'z', 'z, as in zoo', ex('זְמַן', 'zman', 'time')),
          L('ח', 'חֵית', 'chet', 'ch', 'ch, as in Bach: a scrape at the back of the throat', ex('חָלָב', 'chaláv', 'milk'), { same: 'כ' }),
          L('ט', 'טֵית', 'tet', 't', 't, as in tea', ex('טוֹב', 'tov', 'good'), { same: 'ת' }),
          L('י', 'יוּד', 'yud', 'y', 'y, as in yes. It also carries the vowel i', ex('יָד', 'yad', 'hand')),
        ],
      },
      {
        key: 'letters-3', title: 'Letters 3 · kaf to mem',
        items: [
          L('כּ', 'כַּף', 'kaf', 'k', 'k, as in king. The dot inside makes it k', ex('כֶּלֶב', 'kélev', 'dog'), { same: 'ק' }),
          L('כ', 'כַף', 'chaf', 'ch', 'ch, as in Bach. Without the dot it is ch', ex('אֹכֶל', 'óchel', 'food'), { final: 'ך', same: 'ח' }),
          F('ך', 'כַף סוֹפִית', 'chaf sofít', 'ch', 'ch, as in Bach. This is how chaf is written at the end of a word', ex('אֵיךְ', 'éich', 'how'), 'כ'),
          L('ל', 'לָמֶד', 'lámed', 'l', 'l, as in lemon', ex('לֶחֶם', 'léchem', 'bread')),
          L('מ', 'מֵם', 'mem', 'm', 'm, as in mom', ex('מַיִם', 'máyim', 'water'), { final: 'ם' }),
          F('ם', 'מֵם סוֹפִית', 'mem sofít', 'm', 'm. This is how mem is written at the end of a word', ex('שָׁלוֹם', 'shalóm', 'hello, peace'), 'מ'),
        ],
      },
      {
        key: 'letters-4', title: 'Letters 4 · nun to fe',
        items: [
          L('נ', 'נוּן', 'nun', 'n', 'n, as in no', ex('נֵר', 'ner', 'candle'), { final: 'ן' }),
          F('ן', 'נוּן סוֹפִית', 'nun sofít', 'n', 'n. This is how nun is written at the end of a word', ex('כֵּן', 'ken', 'yes'), 'נ'),
          L('ס', 'סָמֶךְ', 'sámech', 's', 's, as in sun', ex('סֵפֶר', 'séfer', 'book'), { same: 'שׂ' }),
          L('ע', 'עַיִן', 'áyin', 'silent', 'Silent in everyday speech, like alef. You hear only its vowel', ex('עִבְרִית', 'ivrít', 'Hebrew'), { same: 'א' }),
          L('פּ', 'פֵּא', 'pe', 'p', 'p, as in pen. The dot inside makes it p', ex('פִּיתָה', 'píta', 'pita')),
          L('פ', 'פֵא', 'fe', 'f', 'f, as in fun. Without the dot it is f', ex('אֶפֶס', 'éfes', 'zero'), { final: 'ף' }),
          F('ף', 'פֵא סוֹפִית', 'fe sofít', 'f', 'f. This is how fe is written at the end of a word', ex('כֶּסֶף', 'késef', 'money'), 'פ'),
        ],
      },
      {
        key: 'letters-5', title: 'Letters 5 · tsadi to tav',
        items: [
          L('צ', 'צָדִי', 'tsádi', 'ts', 'ts, as in pizza or cats', ex('צִפּוֹר', 'tsipór', 'bird'), { final: 'ץ' }),
          F('ץ', 'צָדִי סוֹפִית', 'tsádi sofít', 'ts', 'ts. This is how tsadi is written at the end of a word', ex('עֵץ', 'etz', 'tree'), 'צ'),
          L('ק', 'קוּף', 'kuf', 'k', 'k, as in king', ex('קָפֶה', 'kafé', 'coffee'), { same: 'כּ' }),
          L('ר', 'רֵישׁ', 'resh', 'r', 'r, said at the back of the throat, a little like a French r', ex('רֹאשׁ', 'rosh', 'head')),
          L('שׁ', 'שִׁין', 'shin', 'sh', 'sh, as in shop. The dot on the right makes it sh', ex('שָׁלוֹם', 'shalóm', 'hello, peace')),
          L('שׂ', 'שִׂין', 'sin', 's', 's, as in sun. The dot on the left makes it s', ex('שָׂמֵחַ', 'saméach', 'happy'), { same: 'ס' }),
          L('ת', 'תָּו', 'tav', 't', 't, as in tea', ex('תּוֹדָה', 'todá', 'thank you'), { same: 'ט' }),
        ],
      },
      {
        key: 'vowels-1', title: 'Vowels 1 · a, e, i',
        items: [
          V('◌ַ', 'פַּתָּח', 'patách', 'a', 'a, as in father. A line under the letter', ex('בַּת', 'bat', 'daughter')),
          V('◌ָ', 'קָמָץ', 'kamátz', 'a', 'a, as in father: the same sound as patach. A small T under the letter', ex('שָׁם', 'sham', 'there')),
          V('◌ֶ', 'סֶגּוֹל', 'segól', 'e', 'e, as in bed. Three dots under the letter', ex('יֶלֶד', 'yéled', 'boy')),
          V('◌ֵ', 'צֵירֵה', 'tzéire', 'e', 'e, as in bed: the same sound as segol. Two dots side by side', ex('כֵּן', 'ken', 'yes'), 'before yud it is often ei, as in eight'),
          V('◌ִ', 'חִירִיק', 'chírik', 'i', 'i, as in ski. One dot under the letter', ex('מִי', 'mi', 'who'), 'often followed by a yud'),
        ],
      },
      {
        key: 'vowels-2', title: 'Vowels 2 · o, u, and the shva',
        items: [
          V('וֹ', 'חוֹלָם מָלֵא', 'cholám malé', 'o', 'o, as in more. A vav with a dot on top', ex('טוֹב', 'tov', 'good')),
          V('◌ֹ', 'חוֹלָם', 'cholám', 'o', 'o, as in more. A dot above the top left of the letter', ex('לֹא', 'lo', 'no')),
          V('וּ', 'שׁוּרוּק', 'shurúk', 'u', 'u, as in rule. A vav with a dot inside', ex('הוּא', 'hu', 'he')),
          V('◌ֻ', 'קֻבּוּץ', 'kubútz', 'u', 'u, as in rule: the same sound as shuruk. Three slanted dots under the letter', ex('שֻׁלְחָן', 'shulchán', 'table')),
          V('◌ְ', 'שְׁוָא', 'shva', 'e or nothing', 'A very short e, or no vowel at all. Two dots one above the other', ex('שְׁמוֹנֶה', 'shmóne', 'eight'), 'at the start of a word it is often a short e; in the middle often nothing'),
        ],
      },
      {
        key: 'vowels-3', title: 'Vowels 3 · the short vowels',
        items: [
          V('◌ֲ', 'חֲטַף פַּתָּח', 'chatáf patách', 'a', 'a, short: a shva and a patach together', ex('חֲבֵרָה', 'chaverá', 'friend (a woman)'), 'mostly under alef, he, chet and ayin'),
          V('◌ֱ', 'חֲטַף סֶגּוֹל', 'chatáf segól', 'e', 'e, short: a shva and a segol together', ex('אֱלֹהִים', 'elohím', 'God')),
          V('◌ֳ', 'חֲטַף קָמָץ', 'chatáf kamátz', 'o', 'o, short: a shva and a kamatz together', ex('צָהֳרַיִם', 'tzohoráyim', 'noon'), 'the rarest of the vowels'),
        ],
      },
    ],
  };
})();
