// Pronunciation: the 44 sounds, strong words, voice movement, joining and weak sounds.
window.K = window.K || {};
// group | symbol | how to make it | words with this sound (the first one is the key word)
K.sounds44 = `Short vowels | ɪ | A short, relaxed sound. Don't smile. | ship, big, sit, milk
Short vowels | e | Open the mouth a little. | bed, ten, red, pen
Short vowels | æ | Open the mouth wide. | cat, man, bag, hat
Short vowels | ʌ | A short sound from the middle of the mouth. | cup, bus, sun, love
Short vowels | ʊ | Round the lips a little. Keep it short. | book, good, put, foot
Short vowels | ɒ | Round the lips and open the mouth. | hot, dog, box, stop
Short vowels | ə | The weakest and most common sound. Relax everything. | about, sofa, banana, teacher
Long vowels | iː | Smile and make it long. | sheep, eat, green, see
Long vowels | ɑː | Open the mouth wide, as for a doctor. | car, arm, heart, dark
Long vowels | ɔː | Push the lips forward. | door, four, walk, ball
Long vowels | uː | Make a small round mouth, long sound. | moon, food, blue, shoe
Long vowels | ɜː | Keep the lips flat and the sound long. | bird, girl, work, nurse
Moving vowels | eɪ | Move from e to i. | day, rain, name, eight
Moving vowels | aɪ | Move from a to i. | my, five, high, time
Moving vowels | ɔɪ | Move from o to i. | boy, coin, noise, toy
Moving vowels | əʊ | Start relaxed, and then round the lips. | go, home, road, phone
Moving vowels | aʊ | Open wide, and then round the lips. | now, house, town, loud
Moving vowels | ɪə | Move from i to a weak uh. | near, ear, beer, clear
Moving vowels | eə | Move from e to a weak uh. | hair, chair, bear, square
Moving vowels | ʊə | Move from u to a weak uh. Many people now say it like door. | tour, pure, cure, poor
Consonants | p | Close the lips and let out a puff of air. | pen, park, pay
Consonants | b | Like p, but use your voice. | bag, big, blue
Consonants | t | Touch the ridge behind the top teeth, not the teeth. Add a puff of air. | tea, ten, time
Consonants | d | Like t, but use your voice. | day, dog, door
Consonants | k | Lift the back of the tongue, with a puff of air. | cat, key, cold
Consonants | g | Like k, but use your voice. | go, game, girl
Consonants | f | Top teeth on the bottom lip, and blow. | fan, food, phone
Consonants | v | Like f, but use your voice. | van, very, voice
Consonants | θ | Put the tongue lightly between the teeth and blow. | think, three, thank
Consonants | ð | Like the last one, but use your voice. | this, they, mother
Consonants | s | Teeth close together, like a snake. | sun, see, city
Consonants | z | Like s, but use your voice, like a bee. | zoo, zero, zip
Consonants | ʃ | Push the lips forward and say shhh. | ship, shoe, sugar
Consonants | ʒ | Like sh, but use your voice. It is rare. | usually, television, pleasure
Consonants | h | Just breathe out. | house, hot, who
Consonants | tʃ | Begin with t and finish with sh. | chair, cheap, child
Consonants | dʒ | Like ch, but use your voice. | job, jam, gym
Consonants | m | Close the lips and hum. | man, my, moon
Consonants | n | Tongue behind the top teeth, and hum. | no, name, know
Consonants | ŋ | The back of the tongue goes up. Don't add a hard g. | sing, long, morning
Consonants | l | Touch the ridge behind the top teeth. | leg, love, late
Consonants | r | Pull the tongue back. It touches nothing, and it does not roll. | red, road, write
Consonants | w | Make the lips round. The teeth touch nothing. | wet, wine, one
Consonants | j | Say a quick ee. | yes, you, year`.split("\n").map(l => { const [group, sym, tip, words] = l.split(" | "); return { group, sym, tip, words: words.split(", ") }; });

K.silent.push(..."comb b,lamb b,thumb b,knee k,knock k,sword w,wrist w,wrong w,sign g,design g,foreign g,ghost h,calm l,talk l,salmon l,autumn n,psychology p,scissors c,science c,whistle t,Christmas t,handsome d".split(",").map(x => x.split(" ")));

// Rules for the strong part of a word, then words to practise.
K.stressRules = [
  ["Most two-part nouns and describing words: the first part", "TA-ble, HAP-py, MAR-ket"],
  ["Most two-part verbs: the second part", "de-CIDE, be-GIN, for-GET"],
  ["Words ending in -tion and -sion: the part just before", "in-for-MA-tion, de-CI-sion"],
  ["Words ending in -ic: the part just before", "fan-TAS-tic, e-co-NOM-ic"],
  ["Words ending in -ity: the part just before", "a-BIL-i-ty, com-MU-ni-ty"],
  ["Two nouns joined together: the first word", "BUS stop, TOOTH-brush, NOTE-book"]
];
K.stressWords = `im-POR-tant, IN-ter-est-ing, com-PU-ter, to-MOR-row, UM-brel-la>um-BREL-la, ba-NA-na, HOS-pi-tal, ho-TEL, de-VEL-op, e-LEV-en, thir-TEEN, THIR-ty, FAM-i-ly, AN-i-mal, re-MEM-ber, to-GETH-er, BEAU-ti-ful, MED-i-cine, ex-PEN-sive, DIF-fi-cult, tra-DI-tion, com-MIT-tee, EV-i-dence, ma-CHINE, MOUN-tain, po-LICE, CAL-en-dar, pho-TOG-ra-phy, ed-u-CA-tion, in-tro-DUCE, en-gi-NEER, sat-is-FAC-tion, MAN-a-ger, IN-dus-try, suc-CESS`.replace("UM-brel-la>", "").split(", ");

// Strong words in a sentence. The words in [ ] are strong.
K.strongRules = [
  ["Say strongly: the words with meaning", "nouns, main verbs, describing words, question words, not"],
  ["Say lightly: the small words", "a, the, to, of, and, is, are, can, my, he, she"],
  ["The last important word is usually the strongest", "I'm going to the [market]."],
  ["To correct someone, make the right word strong", "Not Monday. The meeting is on [Tuesday]."]
];
K.strongLines = ["I [want] a [cup] of [tea].", "The [bus] is [late] [again].", "[Where] did you [put] my [keys]?", "I [don't] [know] the [answer].", "She's [going] to the [market] with her [mother].", "[Can't] you [see] I'm [busy]?", "We [met] at a [wedding] in [Mandi].", "It's [cold], but it's [beautiful].", "[Call] me when you [get] [home].", "I've [never] [seen] so much [snow]."];
// question | answer with one strongest word
K.strongAsk = `Who called you? | [Asha] called me.
What did Asha do? | Asha [called] me.
Did Asha call Ravi? | No, Asha called [me].
Is your meeting on Monday? | No, my meeting is on [Tuesday].
Do you want tea? | No, I want [coffee].
Is this your bag? | No, that is [her] bag.
Did you walk here? | No, I [drove] here.
Is the shop open? | No, the shop is [closed].
Did he go to Delhi? | No, he went to [Shimla].
Where are my keys? | Your keys are on the [table].
Is your brother a doctor? | No, my [sister] is a doctor.
Do you like this film? | I [love] this film.`.split("\n").map(l => l.split(" | "));

// Voice going up or down
K.tuneRules = [
  ["Down: facts, orders and sure answers", "I live in Shimla. Sit down."],
  ["Down: questions with what, where, when, why, who and how", "Where do you live?"],
  ["Up: yes / no questions", "Are you coming?"],
  ["Up: when you repeat to check", "On Monday?"],
  ["Up on each thing in a list, and down on the last", "I need rice, milk and eggs."],
  ["Up for the first choice, and down for the last", "Tea or coffee?"]
];
K.tunes = `I live in a small village. | down
Where do you live? | down
Are you ready? | up
What time is it? | down
Do you like tea? | up
Please close the door. | down
Is it raining? | up
Why are you late? | down
Can you help me? | up
Thank you very much. | down
Did you call me? | up
How much is this? | down
Really? | up
I don't know. | down
Have you eaten? | up
See you tomorrow. | down`.split("\n").map(l => l.split(" | "));

// Joining: rule, then written | sounds like
K.joinRules = [
  { en: "End sound + vowel: move it across", about: "When a word ends in a consonant and the next begins with a vowel, say them as one word.", list: [["pick it up", "pi-ki-tup"], ["an apple", "a-napple"], ["turn it off", "tur-ni-toff"], ["half an hour", "ha-fa-nour"], ["not at all", "no-ta-tall"], ["come in", "cu-min"], ["think about it", "thin-ka-bou-tit"], ["look at it", "loo-ka-tit"]] },
  { en: "Same sound twice: say it once", about: "Don't stop between them. Hold the sound a little longer.", list: [["bus stop", "bustop"], ["good day", "gooday"], ["black coffee", "blacoffee"], ["want to", "wanto"], ["some milk", "somilk"]] },
  { en: "Vowel + vowel: a tiny y or w joins them", about: "After ee, ai and ay, a small y comes in. After oo and oh, a small w comes in.", list: [["I am", "I-yam"], ["see it", "see-yit"], ["she asked", "she-yasked"], ["go out", "go-wout"], ["do it", "do-wit"], ["too old", "too-wold"]] },
  { en: "t and d often disappear or change", about: "This happens in fast speech when the next word starts with a consonant or with y.", list: [["next week", "neks week"], ["last night", "las night"], ["just now", "jus now"], ["did you", "di-joo"], ["what you want", "wha-choo want"], ["would you", "wu-joo"]] }
];

// Weak sounds: word | strong | weak | example | when it is strong
K.weak = `to | too | tuh | I want to go. | Who are you talking to?
for | four | fuh | This is for you. | What is it for?
of | ov | uv | A cup of tea. | What is it made of?
and | and | un | Bread and butter. | And then?
a | ay | uh | I need a pen. |
the | thee | thuh | Close the door. |
at | at | ut | I'm at home. | What are you looking at?
from | from | frum | He's from Delhi. | Where are you from?
can | can | kun | I can swim. | Yes, I can.
do | doo | duh | What do you want? | Yes, I do.
are | ar | uh | How are you? | Yes, they are.
was | woz | wuz | I was late. | Yes, it was.
have | hav | uv | I should have called. | Yes, I have.
you | yoo | yuh | See you later. | I mean you!
your | yor | yer | What's your name? | It's yours.
than | than | thun | Better than this. |
but | but | but, very short | Tired but happy. |
them | them | thum | Tell them now. |
him | him | im | Give him the key. |
her | her | er | Call her now. |`.split("\n").map(l => l.replace(/ \|$/, " | ").split(" | "));

K.voice.push(
{ id:"speed", goal:"alive", en:"Three speeds", secs:60, why:"Fast speech is hard to follow, and very slow speech is boring. You need to choose your speed.",
  steps:["Say the first line very slowly, one word at a time.","Say it again as fast as you can without losing any sound.","Now say it at a speed between the two. That is your normal speed.","In real talk, go slower for names, numbers and your main point."], lines:["My name is Aman, and I'm from Kullu.","My number is five five five zero, two one, three seven.","The most important thing is to practise every day."] },
{ id:"feeling", goal:"alive", en:"One line, five feelings", secs:60, meter:"pitch", why:"People hear your feeling before they hear your words. A flat voice sounds bored, even when you care.",
  steps:["Smile, and say the line as if you are very happy.","Say it again as if you are sad: slower and lower.","Say it angry: strong and short.","Say it surprised: let the voice jump up.","Say it kindly, as if to a child. Which one was hardest?"], lines:["You came back.","I can't believe it.","That's my brother.","Thank you for telling me."] });
