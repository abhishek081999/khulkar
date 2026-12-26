// Cheat sheets, shown as handwritten notes: one page with every shortcut, then eight pages with more detail.
// A box is { h, rule, f: formulas, ok: right examples, no: wrong examples }. {helping} and [main verb] are coloured, *stars* mark the key word.
window.K = window.K || {};
K.cheats = [
  { icon: "book", en: "Parts of speech", about: "Four quick tests to find what kind of word it is", more: ["#/parts", "All 8 parts of speech"], boxes: [
    { h: "Noun", rule: 'Put "the" before it. If it makes sense, it is a noun.', ok: ["the decision", "the growth", "the kindness"], no: ["the decide", "the quickly"] },
    { h: "Verb", rule: 'Put "to" or "you can" before it. If it makes sense, it is a verb.', ok: ["to decide", "to grow", "you can improve"], no: ["to decision", "you can careful"] },
    { h: "Adjective", rule: 'Put "it is" before it, then put it before a noun. If both work, it is an adjective.', ok: ["It is *useful*. A *useful* tool.", "He is *honest*. An *honest* man."], no: ["It is usefully.", "He is honesty."] },
    { h: "Adverb", rule: "It says how, when or how often. Many end in -ly, but fast, hard, well and soon do not.", ok: ["She explains *clearly*.", "He works *hard*."], no: ["She explains clear."] },
    { h: "One word, two jobs", rule: "Look at its place in the sentence, not only at the word.", ok: ["The *answer* is correct. (noun)", "Please *answer* the phone. (verb)"] } ] },
  { icon: "clock", en: "Tenses, active and passive", about: "All 12 tenses with both formulas", more: ["#/tenses", "The tense chart"], tenses: [
    ["Present simple", "[V1] or [V1 + s]", "She cleans the room.", "{am/is/are} + [V3]", "The room is cleaned."],
    ["Present continuous", "{am/is/are} + [V-ing]", "She is cleaning the room.", "{am/is/are being} + [V3]", "The room is being cleaned."],
    ["Present perfect", "{has/have} + [V3]", "She has cleaned the room.", "{has/have been} + [V3]", "The room has been cleaned."],
    ["Present perfect continuous", "{has/have been} + [V-ing]", "She has been cleaning the room.", "", ""],
    ["Past simple", "[V2]", "She cleaned the room.", "{was/were} + [V3]", "The room was cleaned."],
    ["Past continuous", "{was/were} + [V-ing]", "She was cleaning the room.", "{was/were being} + [V3]", "The room was being cleaned."],
    ["Past perfect", "{had} + [V3]", "She had cleaned the room.", "{had been} + [V3]", "The room had been cleaned."],
    ["Past perfect continuous", "{had been} + [V-ing]", "She had been cleaning the room.", "", ""],
    ["Future simple", "{will} + [V1]", "She will clean the room.", "{will be} + [V3]", "The room will be cleaned."],
    ["Future continuous", "{will be} + [V-ing]", "She will be cleaning the room.", "", ""],
    ["Future perfect", "{will have} + [V3]", "She will have cleaned the room.", "{will have been} + [V3]", "The room will have been cleaned."],
    ["Future perfect continuous", "{will have been} + [V-ing]", "She will have been cleaning the room.", "", ""] ],
    boxes: [
    { h: "The verb after be", rule: "After any form of be, the main verb is V-ing (active) or V3 (passive).", ok: ["They are *building* a bridge.", "The bridge was *built* last year."], no: ["They are build a bridge.", "The bridge was build last year."] },
    { h: "The verb after have", rule: "After has, have or had, the main verb is V3.", ok: ["I have *seen* this film."], no: ["I have saw this film."] } ] },
  { icon: "check", en: "Matching the verb, few and little", about: "Six rules for is or are, has or have", more: ["#/rules/agree", "More on matching the verb"], boxes: [
    { h: "He, she, it", rule: "One person or thing: add -s or -es to the verb in the present.", ok: ["The bus *stops* here.", "My sister *has* a car."], no: ["The bus stop here.", "My sister have a car."] },
    { h: "Groups: team, staff, family", rule: "In exams, use \"is\" and \"has\". In British and Indian English, \"are\" and \"have\" are also correct.", ok: ["The committee *has* agreed.", "Our staff *is* friendly."] },
    { h: "either ... or, neither ... nor", rule: "The verb matches the nearest person or thing.", ok: ["Neither the students nor the teacher *was* late.", "Neither the teacher nor the students *were* late."] },
    { h: "Extra words in the middle", rule: 'Ignore "along with", "as well as" and "in addition to".', ok: ["The bride, along with her sisters, *is* dancing."], no: ["The bride, along with her sisters, are dancing."] },
    { h: "each, every, everyone, nobody", rule: "They are always one.", ok: ["Each of the rooms *has* a window.", "Everyone *knows* the answer."], no: ["Each of the rooms have a window.", "Everyone know the answer."] },
    { h: "few and little, many and much", rule: "Few and many are for things you can count. Little and much are for things you can't count.", ok: ["There were *few* seats left.", "There was *little* milk left."], no: ["There were little seats left.", "There was few milk left."] } ] },
  { icon: "link", en: "Joining sentences", about: "Three kinds of joining words, and the marks they need", more: ["#/rules/connect", "More on joining sentences"], boxes: [
    { h: "and, but, or, so, yet, for, nor", rule: "They join two equal sentences. Remember them as FANBOYS.", f: ["Sentence 1, + but + sentence 2"], ok: ["The hotel is old, *but* the rooms are clean."] },
    { h: "although, because, since, while, whereas", rule: "They start the weaker half. Use a comma when that half comes first.", f: ["Although + half 1, + half 2", "Half 2 + because + half 1"], ok: ["*Although* the hotel is old, the rooms are clean.", "We left early *because* the road was icy."] },
    { h: "however, moreover, furthermore, therefore", rule: "They link two complete sentences. Put a full stop or semicolon before, and a comma after.", f: ["Sentence 1. However, + sentence 2", "Sentence 1; however, + sentence 2"], ok: ["The hotel is old. *However*, the rooms are clean.", "The road was icy; *therefore*, we left early."] },
    { h: "The comma trap", rule: "A comma alone can't join two complete sentences.", ok: ["The road was icy, *so* we drove slowly.", "The road was icy; we drove slowly."], no: ["The road was icy, we drove slowly."] } ] },
  { icon: "pencil", en: "Punctuation", about: "Four marks for clear writing", more: ["#/rules/marks", "More on punctuation"], silent: 1, boxes: [
    { h: "Semicolon ;", rule: 'It joins two complete sentences that are close in meaning. Don\'t add "and" or "but" after it.', ok: ["The work is hard; the pay is good."], no: ["The work is hard; but the pay is good."] },
    { h: "Colon :", rule: "It comes after a complete sentence and opens a list or an explanation.", ok: ["Pack three things: a torch, a jacket and water."], no: ["Pack: a torch, a jacket and water."] },
    { h: "Apostrophe '", rule: "One owner: 's. Many owners: s'. \"It's\" means \"it is\". \"Its\" shows an owner.", ok: ["my friend's house (one friend)", "my friends' house (many friends)", "The dog hurt its leg."], no: ["The dog hurt it's leg."] },
    { h: "Comma ,", rule: "It separates things in a list, and an opening phrase from the sentence. The comma before the last item is a choice.", ok: ["After lunch, we played cards.", "I bought pens, paper and glue."], no: ["I bought pens paper and glue."] } ] },
  { icon: "person", en: "who, whom, which, that, and balance", about: "Longer sentences without mistakes", more: ["#/rules/whowhich", "More on who, which and that"], boxes: [
    { h: "who", rule: "The person does the action. Test: he, she or they fits.", ok: ["The nurse *who* helped me was kind. (She helped me.)"] },
    { h: "whom", rule: "The person receives the action. Test: him, her or them fits. It is formal.", ok: ["The nurse *whom* I thanked was kind. (I thanked her.)"] },
    { h: "which with commas", rule: "Extra information. Take it out, and the meaning stays.", ok: ["Our school, *which* has a big garden, is near the river."] },
    { h: "that without commas", rule: "Needed information. Take it out, and we don't know which one. In British and Indian English, \"which\" is also correct here.", ok: ["The school *that* has a big garden is mine."] },
    { h: "Balanced lists", rule: "Keep every item in the same form.", ok: ["She loves *singing*, *dancing* and *painting*.", "He wants to *travel*, *learn* and *teach*."], no: ["She loves singing, to dance and painting."] },
    { h: "Who is doing it?", rule: "After an opening phrase, name the person who does that action.", ok: ["Driving to Kaza, *we* saw snow.", "Having saved enough, *he* bought a bike."], no: ["Driving to Kaza, snow was seen.", "Having saved enough, a bike was bought."] } ] },
  { icon: "bulb", en: "If sentences and fixed pairs", about: "Three if formulas, and words that keep one preposition", more: ["#/deck/prep", "All fixed pairs"], boxes: [
    { h: "Real future", rule: 'It can happen. Use "will".', f: ["If + [present simple], + {will} + [V1]"], ok: ["If you *practise*, you *will improve*."], no: ["If you will practise, you will improve."] },
    { h: "Imaginary now", rule: 'It is not true now. Use "would".', f: ["If + [past simple], + {would} + [V1]"], ok: ["If I *lived* in Manali, I *would ski* every winter."], no: ["If I would live in Manali, I would ski every winter."] },
    { h: "Too late", rule: 'The past can\'t change. Use "would have".', f: ["If + {had} + [V3], + {would have} + [V3]"], ok: ["If we *had booked* early, we *would have got* seats."], no: ["If we would have booked early, we would have got seats."] },
    { h: "Pairs with of", ok: ["accused of: He was *accused of* stealing.", "capable of: She is *capable of* winning.", "deprived of: They were *deprived of* sleep."] },
    { h: "Pairs with by and with", ok: ["abide by: Players must *abide by* the rules.", "comply with: We *comply with* safety laws."] },
    { h: "Pairs with to", ok: ["devoted to: He is *devoted to* his students.", "key to: Trust is the *key to* friendship.", "conducive to: Silence is *conducive to* study."] },
    { h: "Pairs with from", ok: ["different from: My plan is *different from* yours.", "prevent from: A fence *prevents* cows *from* entering.", "refrain from: Please *refrain from* shouting."] } ] },
  { icon: "pin", en: "a, an, the, and in, on, at", about: "The small words that Indian speakers mix up most", more: ["#/rules/articles", "More on a, an and the"], boxes: [
    { h: "a or an", rule: "Follow the sound, not the letter.", ok: ["a university, a one-way street, a uniform", "an umbrella, an hour, an honest man"], no: ["an university", "a hour"] },
    { h: "the", rule: "You both know which one, or there is only one.", ok: ["*The* moon is bright tonight.", "Close *the* window, please."] },
    { h: "No article", rule: "Talking in general, and most names of people, cities and countries.", ok: ["*Water* is precious.", "She lives in *Shimla*."], no: ["She lives in the Shimla."] },
    { h: "in", rule: "Something big or closed: month, year, city, room, car.", ok: ["in July, in 2027, in Kullu", "in the kitchen, in a taxi"] },
    { h: "on", rule: "A day, a date or a surface. Also a bus, train or plane.", ok: ["on Sunday, on 15 August", "on the shelf, on the bus"] },
    { h: "at", rule: "An exact time or an exact point.", ok: ["at 7:30, at midnight", "at the gate, at the bus stop"] } ] }
];
K.ifGaps = [
  ["If it snows, we ___ inside.", "will stay", ["would have stayed", "stayed"], "Real future: If + present simple, + will + V1"], ["If I ___ rich, I would travel all year.", "were", ["am", "will be"], "Imaginary now: If + past simple, + would + V1"],
  ["If she had asked, I ___ her.", "would have helped", ["will help", "helped"], "Too late: If + had + V3, + would have + V3"], ["If you ___ early, call me.", "arrive", ["will arrive", "would arrive"], "Real future: no will after if"],
  ["If they had left earlier, they ___ the train.", "would have caught", ["will catch", "catch"], "Too late: If + had + V3, + would have + V3"], ["If he ___ harder, he would get better marks.", "worked", ["works", "would work"], "Imaginary now: If + past simple, + would + V1"]
];

// Every shortcut on one page. > word | meaning, ! trick, - example, x wrong, = formula
K.oneSheet = [
  { h: "The 8 parts of speech", icon: "book", lines: ["> Noun | a person, place, thing or idea", '! put "the" before it', "- the *market*, the *truth*",
    "> Pronoun | takes the place of a noun", "! can you change it to a name?", "- *She* teaches maths.",
    "> Verb | an action or a state", '! put "to" before it', "- to *swim*, to *be*. They *swim* well.",
    "> Adjective | describes a noun", "! what kind? which one?", "- a *noisy* street",
    "> Adverb | describes an action", "! how? when? where?", "- He whispered *softly*.",
    "> Preposition | place, time or link", "! a noun comes after it", "- *behind* the door, *after* lunch",
    "> Conjunction | joins words or sentences", "! it works like glue", "- small *but* strong",
    "> Interjection | a sudden feeling", "! it can stand alone", "- *Oh no!* I missed it."] },
  { h: "Tense formulas", icon: "clock", tenses: [["Present", ["Simple", "[V1], V1 + s"], ["Continuous", "{am/is/are} + [V-ing]"], ["Perfect", "{has/have} + [V3]"], ["Perfect cont.", "{has/have been} + [V-ing]"]], ["Past", ["Simple", "[V2]"], ["Continuous", "{was/were} + [V-ing]"], ["Perfect", "{had} + [V3]"], ["Perfect cont.", "{had been} + [V-ing]"]], ["Future", ["Simple", "{will} + [V1]"], ["Continuous", "{will be} + [V-ing]"], ["Perfect", "{will have} + [V3]"], ["Perfect cont.", "{will have been} + [V-ing]"]]], lines: ['! "will" never changes: he will, they will'] },
  { h: "a, an, the", icon: "pencil", lines: ["> a | before a consonant sound", "- *a* shawl, *a* uniform, *a* one-way road", "> an | before a vowel sound", "- *an* egg, *an* honest man, *an* MBA", "! listen to the sound, not the letter", "> the | you both know which one", "- *the* moon, *the* key you gave me"] },
  { h: "Active and passive", icon: "swap", lines: ["> Active | the doer comes first", "= Subject + [verb] + object", "- My uncle *grows* apples.", "> Passive | the object comes first", "= Object + {be} + [V3] + (by subject)", "- Apples *are grown* by my uncle.", "! turn it around: the object moves to the front"] },
  { h: "in, on, at", icon: "pin", lines: ["> in | inside something big", "- *in* winter, *in* 2027, *in* Chamba, *in* the evening", "> on | a day or a surface", "- *on* Friday, *on* 2 May, *on* the roof", "> at | an exact point", "- *at* 9 am, *at* the bus stop, *at* night", "! in is big, on is smaller, at is exact"] },
  { h: "Adjective or adverb?", icon: "check", lines: ["> Adjective | describes a thing", "- a *careful* doctor", "> Adverb | describes an action", "- She works *carefully*.", "! does it describe a thing or an action?", "x She works careful."] },
  { h: "Matching the verb", icon: "person", lines: ["> he, she, it | verb + s", "- It *rains* a lot here.", "x It rain a lot here.", "> I, you, we, they | no s", "- They *live* next door.", '! "everyone" and "each" are always one', "- Everyone *is* ready."] },
  { h: "Questions", icon: "ask", lines: ["= Question word + {helping verb} + subject + [verb]", "- Where *do* you *work*?", "- What *is* she *cooking*?", '! after "do", "does" and "did", use V1', "- Did you *see* it?", "x Did you saw it?"] },
  { h: "If sentences", icon: "bulb", lines: ["> Real | if + present, will", "- If it's sunny, we*'ll walk*.", "> Imaginary | if + past, would", "- If I had wings, I *would fly*.", "> Too late | if + had V3, would have V3", "- If I had slept, I *would have felt* better.", '! no "will" or "would" after "if"'] },
  { h: "Joining sentences", icon: "link", lines: ["> and, but, so | comma before", "- It's old, *but* it works.", "> because, although | no extra but", "- *Although* it's old, it works.", "> however | full stop before, comma after", "- It's old. *However*, it works."] }
];
