# Khulkar: speak English freely

A free app that takes you from basic sentences to confident, professional English.

- **Grammar:** 65 lessons in 5 levels, covering all tenses, questions, helping verbs, conditionals, passive, reported speech and advanced structures. Each lesson has patterns, examples, common mistakes, a quiz and a speaking task. Each level ends with a test.
- **Rules and formulas:** a chart of all 12 tenses that changes with the person, the verb and the kind of sentence, helping verbs, and 16 short rule pages, from questions and passive to articles, joining sentences and punctuation. Eight of them have their own practice, with the common mistake shown beside the correct sentence.
- **Cheat sheets:** handwritten-style notes with highlighted tricks: all shortcuts on one page, 8 grammar pages, and a page for every word group. Each has sound and practice, and can be printed or saved as a PDF.
- **Phrasal verbs and word partners:** 154 phrasal verbs in 12 groups (put, get, take, look and more), 31 question words, 52 words with their prepositions, the 8 parts of speech and 16 word families.
- **Sentences:** nearly 800 sentences for 64 situations: daily life, friends, love and relationships, office, meetings, corporate and professional, public speaking, travel.
- **87 grammar points for speaking:** one short page each, in an easy order: how to say it, examples with sound, common mistakes, a speaking task and practice.
- **100 daily conversations:** home, friends, phone, shopping, food, travel, health, offices, study, work, feelings and emergencies. Each has a full dialogue to act out, extra sentences, one sentence to change, a tip and a quiz (about 2,400 sentences).
- **Speaking:** say sentences and see which words were clear, 23 role-play conversations, 24 topics for timed talks.
- **Listen and retell:** 20 original short stories in 3 levels. Listen without reading, answer 3 questions, tell the story in your own words, and hear your recording.
- **Mock job interview:** 8 kinds of jobs and 52 questions. The app asks one question after another, records each answer, and shows a good answer for each one at the end.
- **Public speaking:** 7 model speeches, simple shapes for any talk, stage tips.
- **My mistakes:** every wrong quiz answer is saved and comes back after 1, 3 and 7 days, until you get it right three times in a row. It also shows where you slip most.
- **Soft skills:** 28 skills in 7 groups, from staying calm and listening to solving problems, negotiating and leading. Each has clear steps, sentences with sound, better ways to say things, practice, a speaking task and a real-life mission.
  - A skill check that shows your seven areas and the three skills to start with.
  - Etiquette for 22 places, from greetings, messages and the office to table manners, weddings and other cultures: do's, don'ts, polite sentences and practice for each, and a test.
  - 13 hard conversations where your choices change how the other person reacts and how it ends.
  - 16 situations for finding the right tone, and a final test.
  - A place to write 8 true stories for interviews (situation, task, action, result), with checks as you write.
- **Voice training:** 20 exercises for breath, a deeper and fuller sound, clarity, power and expression, with a live pitch and breath meter.
- **Pronunciation:** the 44 sounds, difficult pairs, silent letters, word stress, sentence stress, voice up or down, joining words and weak sounds, each with sound, and all with practice.
- **3,000 most common words:** 60 steps of 50 words, each word with a simple meaning, an example, sound and optional Hindi, plus search, flash cards with spaced revision, tests and speaking.
- **More vocabulary:** 64 word pairs, 36 ready-made phrases, 68 words with close meanings, 49 idioms, 36 slang words, words for 10 kinds of work, your own word list, 264 words by topic, stronger words and 94 verb forms.
- **Confidence:** 18 small steps, rescue lines for when you get stuck, breathing.
- **Design:** a Kullu shawl made of lights. Each finished practice lights a band, and the lights move with speech. Five colour themes: Forest, Black, Wine, Snow and Blossom. Press the round colour button at the top to change them.
- Hindi meanings are optional. Turn them on in My progress, Settings.
- Works offline after the first visit and can be installed on a phone.

No account, no ads, no build step. Only HTML, CSS and JavaScript. Progress is saved in the browser.

## Run it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in Chrome.

## Open the app

The app is live at **https://abhishek081999.github.io/khulkar/**

GitHub Pages publishes the `main` branch. After every push, the live app updates in a minute or two. To make your own copy, fork this repository, then open **Settings**, **Pages**, and choose `main` and `/ (root)`.

On a phone, open that link in Chrome, then menu, then **Add to Home screen**.

## Add your own sentences

Open `js/data/sentences.js`, find a situation, and add one line. A note after `|` is optional:

```
Let's touch base next week. | speak briefly
```

After changing any file, raise the number in `CACHE` at the top of `sw.js` (for example `khulkar-19` to `khulkar-20`) so that phones pick up the new version.

## Good to know

- Speech recognition works best in Chrome (Android and computer) and needs internet. Chrome sends the audio to Google to turn it into text.
- In browsers without speech recognition, the app records your voice so you can listen and compare.
