# Learn Hebrew by Ear

<p dir="rtl" lang="he">לִלְמֹד עִבְרִית בָּאֹזֶן</p>

A free, audio-first course in **modern Israeli Hebrew** for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, with the same
method and engine, adapted for Hebrew.

## Help wanted: native Israeli speakers

The voices in the app are computer voices for now. The course needs native speakers to make it sound
real. **This is a volunteer project:** it is free for every learner and volunteers are not paid.

You can help by:

- **Recording phrases** on your phone, so learners hear a real voice instead of a computer.
  The lists to record are [docs/recording-male.md](docs/recording-male.md) (for a man) and
  [docs/recording-female.md](docs/recording-female.md) (for a woman).
- **Checking phrases** for natural, everyday wording, in [app/course.js](app/course.js).
- **Voicing a conversation** as one of the two people in a Talk lesson.

To volunteer, write to **heber.galindo6@gmail.com**. Say how you'd like to help and whether you'd record
as a man or a woman.

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Hebrew → English, trains the ear) and *How do you say…?* (English → Hebrew,
  trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Avi and Noa
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from
  its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Follow along:** while Hebrew plays, the text and its romanization are shown, right to left, with the
  word being spoken lit up. Tap a word to hear it on its own and see what it means.

### Him or her

Hebrew words change with who is speaking and who is being spoken to. A man says אֲנִי רוֹצֶה
(aní rotzé, I want), a woman אֲנִי רוֹצָה (aní rotzá). "How are you?" is מָה שְׁלוֹמְךָ (ma shlomchá) to a
man and מָה שְׁלוֹמֵךְ (ma shloméch) to a woman. The app asks two things and fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms. The question says which it wants:
  *how are you? (to a woman)*. The male form is also the one for a group or someone you don't know.

In a Talk lesson, each person speaks in their own forms and talks to the other.

### Native speaker audio

Wherever a volunteer has recorded a phrase, the app plays their recording instead of the computer voice
(learners can turn this off under More › Settings). Recordings are matched to phrases by file name, so the
course can mix both while recordings come in.

## Status

Phases 0 and 1 of the [roadmap](https://claude.ai/artifact/7Q9TvEwtM52rdgL3rJ3Du2) are done: Units 1 and 2
(greetings, getting by) with Talk lessons, computer voices, follow-along text, both gender settings and
native speaker audio. Next is the A1 course (about 25–30 units), then the alphabet with niqqud, then
listening drills, roots and songs. The Letters, Listen and Song tabs are switched off until they have
Hebrew content.

**Every phrase still needs checking by a native speaker.**

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Hebrew the engine needs: codes, voices, gender forms
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/etymology.js        where words come from (becomes the roots explorer)
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
app/style.css
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native/...            volunteer recordings (tools/add_native.py)
docs/recording-*.md     what volunteers record (tools/recording_list.js)
worker/                 optional sync between devices (Cloudflare Worker), off until deployed
```

### Adding phrases

Add an item to a unit in `app/course.js`, with full vowel points and the stress marked:

```js
{ id: 'want-coffee', en: 'I want coffee', th: 'אֲנִי {רוֹצֶה|רוֹצָה} קָפֶה', rom: 'aní {rotzé|rotzá} kafé' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. Then:

```sh
pip install edge-tts
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the volunteers' recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

A volunteer records the phrases in their list and names each file after the phrase's file name
(`1a2b3c4d5e.m4a`). Put the files in a folder and run:

```sh
python tools/add_native.py --voice female --by "Their name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

It trims the silence, evens out the volume and converts each file (needs ffmpeg).

## Publishing

GitHub Pages can serve the app from the `main` branch. Sync between devices is off: to turn it on,
deploy `worker/` to Cloudflare (`npx wrangler deploy` in that folder, after setting your site in
`ALLOWED_ORIGINS` in `wrangler.toml`) and put its URL in `syncUrl` in `app/lang.js`. Until then progress
is saved in the browser, and *More › Offline & sync* has a backup file.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
