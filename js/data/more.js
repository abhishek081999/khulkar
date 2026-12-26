// Question words, phrasal verbs, fixed prepositions, parts of speech and quick tricks.
window.K = window.K || {};
// One line per item: term | meaning | example. [Square brackets] mark the term inside the example.
const deck = (id, en, about, text, more = {}) => ({ id, en, about, ...more, list: text.trim().split("\n").map(l => { const [term, mean, ex, not] = l.split("|").map(x => x.trim()); return { term, mean, ex, not: not ? not.split(",") : [] }; }) });
K.decks = [
deck("ask", "Question words", "who, how long, how come and 28 more", `
What | a thing or an idea | [What] do you want for lunch?
Which | a choice from a few | [Which] bus goes to Manali?
Who | a person | [Who] is your manager?
Whose | the owner | [Whose] jacket is this?
Where | a place | [Where] did you grow up?
When | a day, date or moment | [When] is your interview?
Why | a reason | [Why] did you choose this job?
How | the way something is done | [How] do you make this tea?
How many | a number of things you can count | [How many] people are coming tonight?
How much | a price, or an amount you can't count | [How much] sugar do you take?
How old | age | [How old] is your daughter?
How long | time from start to end, or length | [How long] does the journey take?
How often | how many times | [How often] do you visit your parents?
How far | distance | [How far] is the station from here?
How fast | speed | [How fast] can you type?
How soon | how quickly from now | [How soon] can you join us?
How tall | height of a person, tree or building | [How tall] is your son now?
How high | distance above the ground | [How high] is that mountain?
How big | size | [How big] is your team?
How deep | distance down | [How deep] is the lake?
How heavy | weight | [How heavy] is your suitcase?
How well | level of skill or quality | [How well] do you know him?
How come | why, in friendly talk. The word order stays normal. | [How come] you didn't call me?
How about | a suggestion | [How about] a cup of tea?
What time | a time on the clock | [What time] does the meeting start?
What kind of | a type | [What kind of] films do you like?
What else | more things | [What else] do we need to buy?
What if | a possible problem or idea | [What if] it rains tomorrow?
What ... for | a purpose | [What] is this button [for]?
What ... like | a description | [What] is your new boss [like]?
Whom | a person who receives the action, in formal English | [Whom] should I contact?`, { tip: "After most question words comes a helping verb, then the person: Where do you live? Who and what need no helping verb when they do the action: Who called?" }),
deck("prep", "Words and their prepositions", "good at, depend on, interested in", `
good at | skilled | She is good [at] solving problems. | with
bad at | not skilled | I'm bad [at] remembering names. | with
afraid of | feeling fear | Don't be afraid [of] making mistakes.
proud of | pleased about | We are proud [of] our team.
tired of | bored with | I'm tired [of] waiting. | from,by
capable of | able to do | You are capable [of] much more.
accused of | said to be guilty | He was accused [of] lying.
deprived of | not having something needed | The children were deprived [of] sleep.
full of | containing a lot | The market was full [of] people.
aware of | knowing about | Are you aware [of] the new rule? | about
interested in | wanting to know more | I'm interested [in] this position.
believe in | feel sure about | I believe [in] hard work.
succeed in | manage to do | She succeeded [in] changing his mind. | at
specialise in | know one subject deeply | They specialise [in] old buildings.
married to | husband or wife of | She is married [to] a pilot.
used to | familiar with | I'm used [to] the cold.
similar to | almost the same as | Your idea is similar [to] mine.
devoted to | giving love or time | He is devoted [to] his family.
conducive to | helping something happen, formal | A quiet room is conducive [to] study.
key to | the way to reach | Practice is the key [to] fluency.
reply to | answer | Please reply [to] my email.
listen to | hear with attention | Listen [to] this song.
belong to | be owned by | This bag belongs [to] Meera.
apologise for | say sorry about | I apologise [for] the delay. | about
responsible for | having the duty | Who is responsible [for] the budget?
famous for | known because of | Kullu is famous [for] its shawls.
wait for | stay until it comes | I'll wait [for] you outside. | on
ask for | request | She asked [for] a day off. | about
apply for | request formally | I applied [for] a passport. | to
prepare for | get ready | We are preparing [for] the audit.
thank ... for | say thanks | Thank you [for] your help.
depend on | be decided by | It depends [on] the weather.
focus on | give attention | Let's focus [on] the main point.
rely on | trust | You can rely [on] me.
insist on | say firmly | He insisted [on] paying the bill.
congratulate ... on | praise for success | Congratulations [on] your promotion! | for
spend ... on | use money or time | I spend too much [on] food. | for
agree with | have the same opinion | I agree [with] you.
deal with | handle | Can you deal [with] this customer?
comply with | follow a rule, formal | All offices must comply [with] the law.
happy with | satisfied | Are you happy [with] the result? | about
wrong with | the problem in | What's wrong [with] your phone?
different from | not the same as | City life is different [from] village life. | to
prevent ... from | stop | The rain prevented us [from] leaving. | by
refrain from | not do, formal | Please refrain [from] smoking here.
suffer from | have an illness | He suffers [from] back pain.
borrow from | take and return later | I borrowed it [from] a friend. | for
worried about | anxious | Don't worry [about] the exam.
excited about | happily waiting | I'm excited [about] the trip. | for,by
complain about | say you are unhappy | They complained [about] the noise. | to
abide by | accept a rule, formal | We must abide [by] the decision.
surprised by | not expecting | I was surprised [by] the price. | at`, { ask: "prep", tip: "Don't guess the small word. Learn it together with the big word, as one piece." }),

deck("put", "put", "put on, put off, put up with", `
put on | wear, or start a machine | [Put on] your jacket. It's cold outside.
put off | move to a later date | They [put off] the wedding until spring.
put out | stop a fire or cigarette | Neighbours [put out] the fire with sand.
put away | return things to where they are kept | Please [put away] the dishes.
put down | place on a surface | [Put down] your bags and rest.
put back | return to the same place | [Put back] the keys when you finish.
put up | hang, or build | We [put up] a new sign at the gate.
put together | build from parts | He [put together] the whole report alone.
put aside | save for later | I [put aside] a little money every month.
put forward | suggest | Riya [put forward] a very good idea.
put in | spend time or effort | You [put in] a lot of work. Well done.
put up with | accept something unpleasant | I can't [put up with] this traffic.
put through | connect on the phone | I'll [put] you [through] to the accounts team.
put down to | say something is the cause of | I [put] the mistake [down to] tiredness.
put across | explain so that others understand | She [put across] her point very well.`, { base: 1 }),
deck("get", "get", "get over, get along with, get rid of", `
get up | leave your bed | I [get up] at six every day.
get on | enter a bus or train | We [got on] the wrong bus.
get off | leave a bus or train | [Get off] at the next stop.
get back | return | What time did you [get back] last night?
get over | recover from | It took me a week to [get over] the flu.
get along with | have a good relationship | I [get along with] all my colleagues.
get by | manage with little | We can [get by] on one salary.
get through | reach the end of a hard time | We will [get through] this together.
get away with | do wrong without punishment | He won't [get away with] cheating.
get together | meet socially | Let's [get together] on Sunday.
get rid of | throw away | I want to [get rid of] this old sofa.
get around to | finally find time for | I never [got around to] calling her.`, { base: 1 }),
deck("take", "take", "take off, take over, take after", `
take off | remove clothes, or leave the ground | Please [take off] your shoes.
take on | accept work | I can't [take on] more projects now.
take over | get control of | Neha will [take over] the team in June.
take out | remove from inside | He [took out] his wallet.
take up | start a hobby | My father [took up] yoga last year.
take back | return, or admit you were wrong | I [take back] what I said.
take after | look or behave like a parent | She [takes after] her mother.
take down | write | [Take down] this number, please.
take apart | separate into pieces | They [took apart] the engine.
take in | understand | It was too much to [take in] at once.`, { base: 1 }),
deck("look", "look", "look for, look into, look forward to", `
look for | try to find | I'm [looking for] a quiet flat.
look after | take care of | Who [looks after] your parents?
look up | find in a book or online | [Look up] the word if you don't know it.
look into | examine a problem | We will [look into] your complaint.
look forward to | wait for with pleasure | I [look forward to] meeting you.
look out | be careful | [Look out]! There's a car coming.
look down on | think someone is less important | Never [look down on] anyone.
look up to | respect | I really [look up to] my teacher.
look through | read quickly | I [looked through] your report this morning.
look around | explore | Can we [look around] the old town?
look back on | think about the past | I [look back on] college with a smile.`, { base: 1 }),
deck("turn", "turn", "turn down, turn up, turn out", `
turn on | start a machine | Can you [turn on] the fan?
turn off | stop a machine | [Turn off] the lights before you leave.
turn up | make louder, or arrive | [Turn up] the volume a little.
turn down | refuse, or make quieter | She [turned down] the offer.
turn into | become | The snow [turned into] rain.
turn out | have a result in the end | The trip [turned out] to be fun.
turn around | face the other way | [Turn around] and look at the view.
turn over | move to the other side | [Turn over] the page, please.
turn in | give to a teacher or boss | I [turned in] my report on time.
turn away | refuse to let in | The guard [turned away] ten people.`, { base: 1 }),
deck("go", "go", "go on, go over, go through", `
go on | continue, or happen | Please [go on]. I'm listening.
go out | leave home for fun | We [went out] for dinner last night.
go over | check carefully | Let's [go over] the plan once more.
go through | experience something hard | She [went through] a difficult year.
go back | return | I want to [go back] to my village.
go away | leave, or travel | The pain [went away] after an hour.
go ahead | start, you have permission | [Go ahead] and ask your question.
go off | ring or explode | My alarm didn't [go off] today.
go up | increase | Prices [go up] every year.
go down | decrease | The fever [went down] at night.
go without | live without having | I can't [go without] tea in the morning.
go for | choose | I'll [go for] the vegetable soup.`, { base: 1 }),
deck("come", "come", "come across, come up with, come over", `
come back | return | [Come back] soon.
come in | enter | Please [come in] and have a seat.
come over | visit someone's home | Why don't you [come over] this evening?
come across | find by chance | I [came across] an old photo.
come up with | think of an idea | He [came up with] a clever solution.
come up | be mentioned, or happen suddenly | Something [came up], so I can't join.
come down with | become ill | I think I'm [coming down with] a cold.
come from | have as home or origin | Her family [comes from] Kangra.
come out | be published or become known | Her new book [comes out] in May.
come along | go with someone | We're going to the lake. [Come along]!`, { base: 1 }),
deck("give", "give and break", "give up, break down, break up", `
give up | stop trying | Don't [give up] now. You're almost there.
give back | return to the owner | [Give back] the money you borrowed.
give in | finally agree | My parents [gave in] and let me go.
give away | give for free, or tell a secret | They [gave away] their old clothes.
give out | give to many people | Volunteers [gave out] hot meals.
break down | stop working | The bus [broke down] near Mandi.
break up | end a relationship | They [broke up] after two years.
break in | enter a building to steal | Someone [broke in] while we were away.
break out | start suddenly, like fire or war | A fire [broke out] in the kitchen.
break into | enter by force | Thieves [broke into] the shop.`),
deck("bring", "bring, call and make", "bring up, call off, make up for", `
bring up | raise a child, or mention | Don't [bring up] that topic at dinner.
bring back | return with | [Bring back] some apples from the market.
bring about | cause a change | The new law [brought about] big changes.
bring together | make people meet | Music [brings together] people of all ages.
call back | phone again later | Can I [call] you [back] in ten minutes?
call off | cancel | They [called off] the match because of rain.
call for | need or demand | This news [calls for] a celebration.
call out | say loudly | The nurse [called out] my name.
make up | invent, or be friends again | He [made up] a story about the traffic.
make up for | do something good after a mistake | I'll [make up for] the lost time.
make out | see or hear with difficulty | I can't [make out] what he's saying.`),
deck("run", "run and set", "run out of, run into, set up", `
run out of | have none left | We've [run out of] milk.
run into | meet by chance | I [ran into] my old boss at the airport.
run away | escape | The dog [ran away] when it heard the noise.
run over | hit with a vehicle | The truck almost [ran over] a cat.
run through | explain or practise quickly | Let me [run through] the main points.
run by | tell someone to get an opinion | Can I [run] an idea [by] you?
set up | start or arrange | They [set up] a small company in 2019.
set off | begin a journey | We [set off] before sunrise.
set aside | keep for a purpose | [Set aside] an hour for reading.
set back | delay | The rain [set back] the project by a week.
set out | start with a clear aim | She [set out] to change the system.`),
deck("office", "For the office", "follow up, wrap up, point out", `
follow up | contact again to check | I'll [follow up] with the client tomorrow.
deal with | handle | I'll [deal with] the invoice today.
carry out | do a planned task | We [carried out] a survey last month.
work out | find an answer, or exercise | We need to [work out] the cost.
point out | show or mention | Thanks for [pointing out] the mistake.
fill in | write in a form | Please [fill in] this form.
sign up | register | I [signed up] for the workshop.
hand over | give responsibility | He [handed over] his work before leaving.
hand in | give work or a letter to someone in charge | She [handed in] her resignation.
catch up | reach the same level, or share news | Let's [catch up] over coffee.
roll out | launch in steps | We'll [roll out] the new app in May.
wrap up | finish | Let's [wrap up] the meeting.
back up | support, or save a copy | [Back up] your files every week.
cut down on | reduce | We must [cut down on] travel costs.
draw up | prepare a document | The lawyer [drew up] a contract.
stand in for | do someone's job for a short time | Can you [stand in for] me on Monday?
lay off | end jobs because there is no work | The factory [laid off] fifty people.
step down | leave an important position | The director [stepped down] last week.`),
deck("daily", "For daily life", "hang out, calm down, drop off", `
wake up | stop sleeping | I [woke up] at five today.
hang out | spend time with friends | We usually [hang out] at the café.
hang up | end a phone call | Don't [hang up]. I'm not finished.
hurry up | be quick | [Hurry up], or we'll miss the bus.
calm down | become relaxed | [Calm down] and tell me what happened.
cheer up | become happier | [Cheer up]! Tomorrow is a new day.
throw away | put in the bin | Don't [throw away] the receipt.
try on | wear to check the size | Can I [try on] these shoes?
pick up | collect | I'll [pick] you [up] at eight.
drop off | leave someone at a place | Can you [drop] me [off] at the station?
pay back | return money | I'll [pay] you [back] on Friday.
grow up | become an adult | I [grew up] in a small town.
find out | discover | How did you [find out] the truth?
move in | start living in a home | Our new neighbours [moved in] yesterday.
eat out | eat in a restaurant | We don't [eat out] very often.
show up | arrive | He [showed up] an hour late.
hold on | wait | [Hold on], I'll get a pen.
let down | disappoint | I won't [let] you [down].
keep up | continue at the same level | Great work. [Keep] it [up]!
cut off | stop a supply or a call | Our call was [cut off].
fall apart | break into pieces | My old shoes are [falling apart].
fall out | stop being friends | They [fell out] over money.
settle down | start a calm, regular life | He wants to [settle down] in the hills.
sort out | solve or organise | We'll [sort out] the problem tonight.`)
];
K.phrasal = K.decks.filter(d => d.id !== "ask" && d.id !== "prep");

// name, job, how to test it, example words, sentence with the word marked
K.parts = [
  ["Noun", "Names a person, place, thing or idea", "Put the or my before it: the decision, my city.", "teacher, Shimla, phone, happiness", "My [teacher] lives near the river."],
  ["Pronoun", "Stands in place of a noun", "Can you replace it with a name?", "I, she, they, him, this, everyone", "[She] called me last night."],
  ["Verb", "Shows an action or a state", "Put to or you can before it: to decide, you can speak.", "run, think, be, have, seem", "They [play] cricket on Sundays."],
  ["Adjective", "Describes a noun", "Put it before a noun: a tall building. It answers what kind or which.", "happy, tall, useful, Indian", "It was a [difficult] question."],
  ["Adverb", "Describes a verb, an adjective or a whole sentence", "It answers how, when, where or how often.", "slowly, yesterday, here, very, always", "He speaks [clearly]."],
  ["Preposition", "Shows place, time or connection", "A noun or pronoun comes after it.", "in, on, at, with, under, between", "The keys are [under] the newspaper."],
  ["Conjunction", "Joins words or sentences", "Remove it, and the sentence breaks into two parts.", "and, but, or, so, because, although", "I was tired, [but] I finished it."],
  ["Interjection", "Shows a sudden feeling", "It can stand alone.", "Wow, Oh, Ouch, Oops, Hey", "[Wow], what a view!"]
];
// sentence with the word marked, then its kind
K.partsTest = [
  ["The [decision] was not easy.", "Noun"], ["We need to [decide] today.", "Verb"], ["She gave a [clear] answer.", "Adjective"], ["She answered [clearly].", "Adverb"], ["Put it [on] the table.", "Preposition"], ["Call me [because] I need help.", "Conjunction"], ["[They] arrived early.", "Pronoun"], ["[Ouch]! That hurt.", "Interjection"],
  ["The [test] was hard.", "Noun"], ["I will [test] the new app.", "Verb"], ["He drives [fast].", "Adverb"], ["He has a [fast] car.", "Adjective"], ["We walked [across] the bridge.", "Preposition"], ["Is tea [or] coffee better?", "Conjunction"], ["Give it to [him].", "Pronoun"], ["[Happiness] is not for sale.", "Noun"],
  ["I [always] lock the door.", "Adverb"], ["Her [friendly] smile helped me.", "Adjective"], ["The soup [smells] good.", "Verb"], ["[Although] it rained, we went out.", "Conjunction"], ["I sat [between] two strangers.", "Preposition"], ["[Oops], I dropped it.", "Interjection"]
];
// noun, verb, adjective, adverb, then a sentence and the form that fits
K.families = [
  ["decision", "decide", "decisive", "decisively", "We need to make a ___ today.", 0], ["success", "succeed", "successful", "successfully", "You will ___ if you keep trying.", 1], ["creation", "create", "creative", "creatively", "She is a very ___ designer.", 2], ["care", "care", "careful", "carefully", "Drive ___ on this road.", 3],
  ["beauty", "beautify", "beautiful", "beautifully", "She sang ___ last night.", 3], ["help", "help", "helpful", "helpfully", "Your advice was very ___.", 2], ["difference", "differ", "different", "differently", "I see no ___ between them.", 0], ["competition", "compete", "competitive", "competitively", "Ten teams will ___ for the prize.", 1],
  ["explanation", "explain", "explanatory", "", "He gave a clear ___.", 0], ["comfort", "comfort", "comfortable", "comfortably", "This chair is really ___.", 2], ["action", "act", "active", "actively", "She takes part ___ in every meeting.", 3], ["development", "develop", "developed", "", "We must ___ new skills.", 1],
  ["confidence", "", "confident", "confidently", "Speak ___ and smile.", 3], ["knowledge", "know", "knowledgeable", "knowledgeably", "His ___ of history is amazing.", 0], ["strength", "strengthen", "strong", "strongly", "Exercise will ___ your back.", 1], ["safety", "save", "safe", "safely", "The children got home ___.", 3]
];

// More rule sheets, with a common mistake in the fourth place. Each one has its own practice.
K.sheets.push(
  { id: "articles", group: "Quick tricks", en: "a, an, the or nothing", about: "Listen to the sound, not the letter", lesson: "articles", rows: [
    ["Before a consonant sound", "a + cat, university, one-day trip", "She studies at a university.", "She studies at an university."],
    ["Before a vowel sound", "an + apple, hour, MBA", "I'll be there in an hour.", "I'll be there in a hour."],
    ["Your job", "a/an + job", "My brother is an engineer.", "My brother is engineer."],
    ["You both know which one", "the + noun", "Please close the door.", "Please close door."],
    ["Only one exists", "the + sun, sky, internet", "The sun rises early here.", "Sun rises early here."],
    ["Top of a group", "the + best, first, tallest", "This is the best tea in town.", "This is best tea in town."],
    ["In general", "no article", "Life is short.", "The life is short."],
    ["Most countries and people", "no article, but the USA, the UK", "India is a big country.", "The India is a big country."],
    ["Fixed phrases", "go to work, go home, by bus", "I go to work by bus.", "I go to the work by the bus."] ] },
  { id: "inonat", group: "Quick tricks", en: "in, on or at", about: "From big to exact: in, then on, then at", lesson: "time", rows: [
    ["Long time", "in + month, year, season", "I was born in March.", "I was born on March."],
    ["Part of the day", "in the morning, but at night", "I study in the morning.", "I study at the morning."],
    ["Day or date", "on + Monday, 10 January", "The interview is on Monday.", "The interview is in Monday."],
    ["Exact time", "at + 5 pm, noon, night", "The train leaves at five.", "The train leaves on five."],
    ["Inside a space", "in + room, city, car", "She lives in Dharamshala.", "She lives at Dharamshala."],
    ["On a surface or line", "on + table, wall, road", "There's a photo on the wall.", "There's a photo in the wall."],
    ["Exact point", "at + gate, door, bus stop", "Meet me at the gate.", "Meet me on the gate."],
    ["Big transport", "on + bus, train, plane", "I'm on the bus."],
    ["No preposition", "next, last, this, every", "I'll see you next Monday.", "I'll see you on next Monday."] ] },
  { id: "adjadv", group: "Quick tricks", en: "Adjective or adverb?", about: "Does it describe a thing or an action?", lesson: "adverbs", rows: [
    ["Describes a thing", "adjective + noun", "He is a careful driver.", "He is a carefully driver."],
    ["Describes an action", "verb + adverb", "He drives carefully.", "He drives careful."],
    ["After be, feel, look, smell", "verb + adjective", "The food smells great.", "The food smells greatly."],
    ["good and well", "good + noun, verb + well", "She sings well.", "She sings good."],
    ["Same form", "fast, hard, early, late", "They work hard.", "They work hardly."],
    ["hardly means almost not", "hardly + verb", "I can hardly hear you.", "I can hard hear you."],
    ["friendly, lovely, lonely", "adjectives, so say in a friendly way", "She spoke to me in a friendly way.", "She spoke to me friendly."],
    ["Before an adjective", "adverb + adjective", "It was a really cold night.", "It was a real cold night."] ] },
  { id: "agree", group: "Quick tricks", en: "Does the verb match?", about: "Find the real subject first", lesson: "agreement", rows: [
    ["He, she, it", "one person + verb + s", "The doctor works at night.", "The doctor work at night."],
    ["Extra words in the middle", "ignore along with, as well as", "The manager, along with his team, is coming.", "The manager, along with his team, are coming."],
    ["each, every, everyone, nobody", "always one", "Each of the students has a book.", "Each of the students have a book."],
    ["One of", "one of + many things + is", "One of my friends lives in Delhi.", "One of my friend live in Delhi."],
    ["either ... or, neither ... nor", "match the nearest subject", "Neither the players nor the coach was happy.", "Neither the players nor the coach were happy."],
    ["Money, time, distance", "one amount + is", "Five hundred rupees is enough.", "Five hundred rupees are enough."],
    ["team, staff, family", "is for the group, are for its members", "My family is very big."],
    ["Things you can't count", "news, advice, furniture + is", "The news is good.", "The news are good."],
    ["few and little", "few + countable, little + uncountable", "We have very little time.", "We have very few time."] ], note: "With team, staff and family, both is and are are correct in British and Indian English. American English prefers is." },
  { id: "whowhich", group: "Building sentences", en: "who, whom, which or that", about: "Adding information about someone or something", lesson: "who", rows: [
    ["Person who does it", "person + who + verb", "The woman who called you is my aunt.", "The woman which called you is my aunt."],
    ["Person who receives it", "person + whom + subject + verb, formal", "The man whom we met is a judge.", "The man which we met is a judge."],
    ["Thing", "thing + that/which", "The phone that I bought is slow.", "The phone who I bought is slow."],
    ["Extra information", ", which ... ,", "My car, which is ten years old, still runs well.", "My car, that is ten years old, still runs well."],
    ["Owner", "whose + noun", "I know a boy whose father is a pilot.", "I know a boy who his father is a pilot."],
    ["Place", "place + where + subject + verb", "This is the school where I studied.", "This is the school which I studied."],
    ["No double word", "that + subject + verb, with no it", "The film that I saw was great.", "The film that I saw it was great."] ], note: "In daily talk, people say who in place of whom, and often leave out who or that: The man we met is a judge." },
  { id: "connect", group: "Building sentences", en: "Joining sentences", about: "but, although and however need different shapes", lesson: "joining", rows: [
    ["and, but, or, so, yet", "Sentence 1, + but + sentence 2", "The food was simple, but it was tasty.", "The food was simple, it was tasty but."],
    ["because, although, while first", "Although + sentence 1, + sentence 2", "Although it was late, we kept talking.", "Although it was late, but we kept talking."],
    ["because, although, while second", "Sentence 1 + because + sentence 2", "I stayed home because I was ill.", "I stayed home because of I was ill."],
    ["however, therefore, moreover", "Sentence 1. However, + sentence 2", "The flat is small. However, it is cheap.", "The flat is small, however it is cheap."],
    ["despite", "despite + noun or -ing", "Despite the rain, we enjoyed the trip.", "Despite of the rain, we enjoyed the trip."],
    ["not only ... but also", "not only + A + but also + B", "She is not only smart but also kind.", "She is not only smart but also she kind."],
    ["Two sentences, one comma", "add a joining word or a full stop", "It was cold, so we lit a fire.", "It was cold, we lit a fire."] ] },
  { id: "balance", group: "Building sentences", en: "Balanced sentences", about: "Keep the same form, and say who is doing it", lesson: "participle", rows: [
    ["List of -ing words", "-ing, -ing and -ing", "I enjoy reading, cooking and hiking.", "I enjoy reading, to cook and hiking."],
    ["List after to", "to + V1, V1 and V1", "I want to rest, eat and sleep.", "I want to rest, eating and sleep."],
    ["Comparison", "same form + than + same form", "Listening is easier than speaking.", "Listening is easier than to speak."],
    ["both ... and", "both + A + and + the same form", "He is both honest and kind.", "He is both honest and has kindness."],
    ["-ing at the start", "-ing phrase, + the person who does it", "Walking home, I saw a rainbow.", "Walking home, a rainbow was seen."],
    ["Having + V3 at the start", "Having + V3, + the person who did it", "Having finished the work, she went home.", "Having finished the work, the office was closed by her."] ] },
  { id: "marks", group: "Quick tricks", en: "Punctuation", about: "Small marks for clear emails and messages", lesson: "linking", silent: 1, rows: [
    ["Comma in a list", "A, B and C", "We need rice, oil and salt.", "We need rice oil and salt."],
    ["Comma after an opening phrase", "Opening phrase, + sentence", "After the meeting, we had lunch.", "After the meeting we, had lunch."],
    ["Semicolon", "Sentence ; closely related sentence", "The room is small; the view is wonderful.", "The room is small; but wonderful view."],
    ["Colon", "Complete sentence : list or explanation", "Bring two things: a pen and your ID.", "Bring: a pen and your ID."],
    ["Apostrophe, one owner", "owner + 's", "My sister's room is upstairs.", "My sisters room is upstairs."],
    ["Apostrophe, many owners", "owners + '", "The students' results are here. All of them passed.", "The student's results are here. All of them passed."],
    ["it's and its", "it's = it is, its = owner", "The company changed its name.", "The company changed it's name."],
    ["No apostrophe for plurals", "two photos, three taxis", "I took two photos.", "I took two photo's."],
    ["Question mark", "only for direct questions", "He asked where I lived.", "He asked where I lived?"] ], note: "The comma before and in a list is a choice. Both red, blue and green and red, blue, and green are correct." }
);
