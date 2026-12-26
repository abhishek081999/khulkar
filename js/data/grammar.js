// Grammar course. One block per lesson:
//   # id | level | title | short description
//   > explanation        = use | pattern        + example sentence
//   x wrong | right | reason
//   ? question | correct | wrong | wrong | reason
//   ! something to say aloud about yourself
window.K = window.K || {};
K.levels = [
  { n: 1, en: "Level 1: Sentence basics", about: "Build short, correct sentences without thinking." },
  { n: 2, en: "Level 2: All the tenses", about: "Talk about now, before and later." },
  { n: 3, en: "Level 3: Questions and helping verbs", about: "Ask, request, advise and guess politely." },
  { n: 4, en: "Level 4: Longer sentences", about: "Join ideas so you can keep talking." },
  { n: 5, en: "Level 5: Master structures", about: "Sound natural, precise and professional." }
];
K.grammarText = [String.raw`
# order | 1 | Sentence order | Who + action + what
> English puts the action in the middle: who, then the action, then the rest. Place comes before time. Get this order right and people will understand you even when other details are wrong.
= Basic order | I + drink + tea.
= With place and time | I + drink + tea + at home + in the morning.
= Time first is also fine | In the morning, I drink tea.
+ I drink tea.
+ She speaks English.
+ We live in a small town.
+ My brother drives a taxi.
+ I met him at the station yesterday.
+ They play cricket in the park on Sundays.
x I tea drink. | I drink tea. | The action comes before the thing.
x I yesterday met him. | I met him yesterday. | Time goes at the end or at the very start.
x She speaks very well English. | She speaks English very well. | Keep the action and its object together.
? She ___. | speaks English | English speaks | speaks to English | Action first, then the thing.
? Which sentence is correct? | I work in Delhi. | I in Delhi work. | In Delhi work I. | Who, action, place.
? We watched ___. | a movie at home last night | last night a movie at home | at home last night a movie | What, where, when.
? I like ___. | this song very much | very much this song | this very much song | The object stays next to the action.
? They ___ on Sundays. | play cricket | cricket play | plays cricket | Action, then the game.
! Say five things you do every day.

# patterns | 1 | The five sentence patterns | Every English sentence fits one of these
> Every sentence you will ever hear is built on one of five patterns. Learn them and long sentences stop looking scary, because they are only these patterns with extra details added.
= Who + action | Birds fly. The baby is sleeping.
= Who + action + what | I love music.
= Who + be/become/feel + description | She is happy. He became a doctor.
= Who + action + whom + what | She gave me a gift.
= Who + action + what + result | They made him captain. It made me angry.
+ The baby is sleeping.
+ I bought a new phone.
+ The food smells good.
+ She gave me a gift.
+ My father taught me a lesson.
+ The news made everyone happy.
x He gave to me a book. | He gave me a book. | No "to" when the person comes first.
x The food smells well. | The food smells good. | After smell, taste, look and feel, describe with an adjective.
x She made me to laugh. | She made me laugh. | make + person + plain verb.
? He told ___. | me a story | a story me | to me a story | Person first, then the thing.
? You look ___. | tired | tiredly | tiredness | look + adjective.
? The film made me ___. | sad | sadly | sadness | make + person + adjective.
? She became ___. | a lawyer | lawyerly | to lawyer | become + what you are.
? I sent ___. | an email to my boss | to my boss an email it | my boss to an email | Thing + to + person is also correct.
! Describe a gift: who gave you what, and how it made you feel.

# be | 1 | am, is, are | Say who, how and where
> Use am, is and are to say who someone is, how they feel or where they are. In speech we shorten them: I'm, she's, they're. Using the short forms makes you sound natural at once.
= I | I am = I'm
= He, she, it | He is = He's
= You, we, they | They are = They're
= Negative | I'm not. She isn't. We aren't.
= Question | Are you ready? Is he here?
+ I'm ready.
+ She's my best friend.
+ We're not busy today.
+ Is he at work?
+ They aren't from here.
+ It's really cold outside.
x I agree with you, I am agree. | I agree with you. | agree is an action, so no "am".
x He are my friend. | He is my friend. | One person: is.
x She not here. | She is not here. | Never drop is.
? My parents ___ teachers. | are | is | am | Two people: are.
? ___ your sister at home? | Is | Are | Does | Sister is one person.
? I ___ a little nervous. | am | is | are | I am.
? The meeting ___ at ten. | is | are | be | One meeting: is.
? You ___ right. | aren't | isn't | amn't | You are not = you aren't.
! Introduce yourself in four sentences with I'm.

# pronouns | 1 | I, me, my, mine | The right word for each person
> The word changes with its job. I does the action, me receives it, my comes before a thing, mine stands alone. Myself is for when you do something to yourself or without help.
= Does the action | I, you, he, she, we, they
= Receives the action | me, you, him, her, us, them
= Before a thing | my, your, his, her, our, their
= Stands alone | mine, yours, his, hers, ours, theirs
= Self | myself, yourself, himself, herself, ourselves, themselves
+ Can you help me?
+ This seat is mine.
+ Her brother works with him.
+ I made it myself.
+ They invited us to their house.
+ Is this bag yours or hers?
x Me and Ravi went there. | Ravi and I went there. | I does the action, and put yourself last.
x Please contact myself. | Please contact me. | Use me, not myself, for the receiver.
x This is mine phone. | This is my phone. | my before a thing.
? Tell ___ the truth. | me | I | my | Receives the action.
? That car is ___. | theirs | their | them | Stands alone.
? She hurt ___. | herself | her | hers | She did it to herself.
? ___ plan is better than mine. | Your | You | Yours | Before a thing.
? Between you and ___, I don't like it. | me | I | mine | After between, use me.
! Compare your phone or room with a friend's, using mine and theirs.

# nouns | 1 | One, many, and things you can't count | books, children, advice
> Most words add -s for more than one. Some change completely, like child and children. Some words are never counted in English: advice, information, furniture, luggage, news, work, money. To count them, say a piece of or some.
= More than one | book, books; box, boxes; city, cities
= Special forms | men, women, children, people, teeth, feet
= Never counted | advice, information, luggage, furniture, news, homework
= To count them | a piece of advice, two pieces of luggage
+ I have three sisters.
+ The children are playing outside.
+ Let me give you a piece of advice.
+ The news is not good.
+ How many people are coming?
+ We bought some furniture.
x He gave me many informations. | He gave me a lot of information. | information has no plural.
x One of my friend called. | One of my friends called. | one of + plural.
x The news are bad. | The news is bad. | news is singular.
? I need some ___. | advice | advices | an advice | advice is not counted.
? There are ten ___ here. | people | peoples | person | people is already plural.
? Two ___ were injured. | women | woman | womans | woman, women.
? My luggage ___ heavy. | is | are | were | luggage is singular.
? One of the ___ is missing. | files | file | file's | one of + plural.
! Name everything on your table with the correct number.

# this | 1 | this, that, these, those | Near and far
> this and these point to things near you. that and those point to things far away. We also use that for something just said or already finished: That was fun.
= Near | this idea, these ideas
= Far | that house, those houses
= Introducing people | This is my friend Neha.
= Talking about what happened | That was a great talk.
+ This is my friend Neha.
+ These shoes are too tight.
+ That was a great idea.
+ Those people are waiting for you.
+ Is this your first time here?
+ I didn't know that.
x This files are old. | These files are old. | More than one: these.
x That was good days. | Those were good days. | More than one: those were.
? ___ is my colleague, Arjun. | This | These | He this | Introducing one person.
? Look at ___ clouds over there. | those | that | this | Many and far.
? ___ was a delicious dinner! | That | Those | These | It just finished.
? Are ___ your keys? (in my hand) | these | those | this | Many and near.
? I like ___ colour more than that one. | this | these | those | One and near.
! Point at five things around you and describe them.

# articles | 1 | a, an, the | The smallest words that matter most
> Use a or an the first time, for any one thing. Use the when both of you know which one. Use nothing for things in general and for most names. Choose an by sound, not spelling: an hour, a university.
= Any one | a chair, an idea, an hour
= You both know which | Close the door. The sun is hot.
= In general: nothing | I like coffee. Children need sleep.
= Names: nothing | India, Shimla, Mr. Rao (but the USA, the Ganga)
= Always the | the first, the best, the same, the only
+ I bought a shirt. The shirt is blue.
+ She's an engineer.
+ Can you close the door?
+ Life is short.
+ This is the best tea in town.
+ He goes to work by bus.
x She is doctor. | She is a doctor. | Jobs need a or an.
x I like the music very much. | I like music very much. | Things in general: no article.
x He is best player. | He is the best player. | the before best, most, first.
? It took ___ hour. | an | a | the | hour starts with a vowel sound.
? He is ___ only person who knows. | the | an | a | Always the only.
? ___ honesty is important. | (nothing) | The | An | General idea: no article.
? She works at ___ university. | a | an | (nothing) | It sounds like "you".
? Where is ___ remote? | the | a | an | You both know which one.
! Describe your room. Listen for every a and the.

# possessive | 1 | Whose is it? | Rahul's car, the end of the day
> Add 's to a person to show something belongs to them. For things, we often use of. When the word already ends in plural -s, add only the apostrophe.
= Person | my sister's phone
= Plural with -s | my parents' house
= Things | the end of the road
= Time | today's meeting, two weeks' notice
= Question | Whose is this?
+ This is my sister's phone.
+ My parents' house is near the school.
+ Whose jacket is this?
+ I forgot the name of the hotel.
+ Did you read today's paper?
+ He is a friend of mine.
x The car of my brother is new. | My brother's car is new. | For people, use 's.
x He is a friend of me. | He is a friend of mine. | a friend of + mine.
x Who's phone is this? | Whose phone is this? | Who's means "who is".
? That is my ___ office. | boss's | boss | bosses | It belongs to the boss.
? ___ idea was it? | Whose | Who's | Who | Asking about the owner.
? See you at the ___. | end of the day | day's of end | end's day | Things use of.
? She's a colleague of ___. | ours | us | our | a colleague of ours.
? ___ meeting is cancelled. | Tomorrow's | Tomorrow | Tomorrows | Time words take 's.
! Talk about three things that belong to people in your family.

# have | 1 | have and have got | Things, people, illness, meals
> have covers a lot: things, family, illness, time, ideas and meals. He, she and it take has. have got means the same and is common in speech. Use having only for actions like having lunch or having fun.
= I, you, we, they | I have an idea.
= He, she, it | She has two kids.
= Informal | I've got a question.
= Negative and question | I don't have time. Do you have a minute?
= Actions | have lunch, have a look, have fun, have a chat
+ I have a question.
+ She has a great sense of humour.
+ Do you have a minute?
+ I don't have any idea.
+ We're having dinner right now.
+ I've got good news.
x I am having two brothers. | I have two brothers. | Family and things: have, not having.
x She don't have time. | She doesn't have time. | She doesn't.
x Have you a pen? | Do you have a pen? | Ask with Do.
? He ___ a meeting at three. | has | have | is having got | He has.
? ___ she have a car? | Does | Do | Has | she: Does.
? I ___ a cold. | have | am having | has | Illness: have.
? We ___ a great time right now. | are having | have got | has | An action now: having a great time.
? They ___ any children. | don't have | haven't | doesn't have | They don't.
! Say what you have, what you don't have, and what you want to have.

# there | 1 | there is, there are | Say that something exists
> Start with there when you tell someone that something exists or is present. English speakers use it all the time to describe places, problems and plans.
= One | There's a problem.
= More than one | There are two options.
= Negative | There isn't any milk. There are no seats.
= Question | Is there a bank near here?
= Other times | There was, there were, there will be, there has been
+ There's a cafe on the corner.
+ There are two ways to do this.
+ Is there any coffee left?
+ There was a lot of traffic.
+ There will be a short break.
+ There's no need to worry.
x In my office is a big hall. | There is a big hall in my office. | Start with there is.
x There is many reasons. | There are many reasons. | Many: are.
x It has a problem in this file. | There is a problem in this file. | Use there is for existence.
? ___ a message for you. | There is | There are | It has | One message.
? ___ any questions? | Are there | Is there | Have | questions is plural.
? There ___ an accident last night. | was | were | is | Last night, one accident.
? There ___ be a meeting tomorrow. | will | is | are | Tomorrow: will be.
? There ___ three people in the queue. | are | is | has | Three: are.
! Describe your street or office using there is and there are.

# adjectives | 1 | Describing words | A nice big old wooden table
> A describing word goes before the thing or after be. It never takes -s. When you use several, opinion comes first, then size, age, colour, origin, material. Words with -ed say how you feel, and words with -ing say what causes it.
= Before the thing | a quiet place
= After be | The place is quiet.
= Order | opinion, size, age, colour, origin, material
= Feeling or cause | I'm bored. The film is boring.
+ It's a beautiful old house.
+ I'm interested in this job.
+ The meeting was boring.
+ She wore a long red dress.
+ That was a surprising answer.
+ We need a simple plan.
x I am boring in this class. | I am bored in this class. | You feel bored. The class is boring.
x These are bigs problems. | These are big problems. | No -s on describing words.
x A black big dog. | A big black dog. | Size before colour.
? I'm really ___ about the trip. | excited | exciting | excite | Your feeling: -ed.
? The news was ___. | shocking | shocked | shock | The cause: -ing.
? She has ___ hair. | long black | black long | longs black | Size, then colour.
? It was a ___ day. | tiring | tired | tire | The day causes it.
? He bought a ___ bag. | nice leather | leather nice | nicely leather | Opinion, then material.
! Describe a person you like in five sentences.

# adverbs | 1 | How and how often | slowly, always, really
> Adverbs say how, how often or how much. Many end in -ly. Words for how often, like always and never, go before the action but after be. good is for things, and well is for actions.
= How | She speaks clearly.
= How often, before the action | I usually walk.
= How often, after be | He is always late.
= Same form | fast, hard, late, early
= Careful | hard = with effort, hardly = almost not
+ She speaks clearly.
+ I always check my messages first.
+ He is never late.
+ You did really well.
+ We hardly see each other now.
+ I sometimes forget names.
x He speaks English good. | He speaks English well. | Action: well.
x I go always by bus. | I always go by bus. | Before the action.
x She works hardly. | She works hard. | hardly means almost not.
? Drive ___, it's raining. | carefully | careful | care | How to drive: -ly.
? I ___ late for work. | am never | never am | am not never | After be.
? She sings very ___. | well | good | goodly | Action: well.
? We ___ eat out. | rarely | are rarely | rare | Before the action.
? He runs ___. | fast | fastly | faster than | fast never changes.
! Tell me your habits with always, usually, sometimes and never.

# time | 1 | in, on, at, for time | at 6, on Monday, in July
> Think from small to big: at for an exact time, on for a day, in for months, years and parts of the day. by means not later than. until means up to that time.
= at | at 6 pm, at noon, at night, at the weekend
= on | on Monday, on 5 July, on my birthday
= in | in July, in 2027, in the morning, in ten minutes
= Deadlines | by Friday = not later than Friday
= Length | for two hours, during the meeting, from 9 to 5
+ The call is at four.
+ I was born in March.
+ Let's meet on Friday evening.
+ I'll finish it by tomorrow.
+ The shop is open until nine.
+ I'll be back in ten minutes.
x I will come on next Monday. | I will come next Monday. | No on, in or at before next, last, this, every.
x I will send it until Friday. | I will send it by Friday. | Deadline: by.
x See you in Sunday. | See you on Sunday. | A day: on.
? The interview is ___ 11 o'clock. | at | on | in | Exact time.
? We got married ___ 2020. | in | on | at | Year.
? Submit it ___ Thursday. | by | until | in | Deadline.
? I fell asleep ___ the film. | during | while | for | during + a thing.
? She worked there ___ three years. | for | since | during | Length of time.
! Tell me your plan for this week with days and times.

# prepositions | 1 | Place and movement | in the room, on the bus, to the office
> in means inside, on means touching a surface, at means a point. Movement uses to, into, through, across. Many verbs have their own partner word, so learn them together: listen to, depend on, wait for.
= Place | in the box, on the wall, at the door
= Transport | in a car, in a taxi; on a bus, on a train, on a plane
= Movement | go to work, walk across the road, come from Pune
= Position | next to, between, behind, in front of, opposite
= Partners | listen to, wait for, depend on, agree with, look at
+ I'm on the bus.
+ She's waiting for you at the gate.
+ We walked across the bridge.
+ It depends on the price.
+ There's a pharmacy next to the bank.
+ Listen to me carefully.
x I reached to home. | I reached home. | reach takes no to.
x We discussed about the plan. | We discussed the plan. | discuss takes no about.
x I am waiting you. | I am waiting for you. | wait for.
? He's ___ the train. | on | in | at | Big transport: on.
? I'm looking ___ my keys. | for | at | to | Trying to find: look for.
? She's good ___ maths. | at | in | on | good at.
? Get ___ the car. | in | on | at | Car: in.
? I agree ___ you. | with | to | on | agree with a person.
! Explain the way from your home to the nearest shop.

# requests | 1 | Orders, requests and invitations | Sit down. Could you...? Let's go.
> A plain verb is an order. It is fine for directions and close friends. With others, soften it: Could you, Would you mind. Notice that Would you mind is followed by -ing.
= Instruction | Turn left. Don't touch it.
= Suggestion | Let's take a break.
= Polite request | Could you send it again, please?
= Very polite | Would you mind waiting a moment?
= Asking for something | Could I have the bill, please?
+ Please take a seat.
+ Don't worry about it.
+ Let's take a short break.
+ Could you send me the file?
+ Would you mind closing the window?
+ Let me know when you're free.
x Please to wait here. | Please wait here. | Please + plain verb.
x Would you mind to help me? | Would you mind helping me? | mind + -ing.
x Let's to start. | Let's start. | Let's + plain verb.
? ___ be late tomorrow. | Don't | Not | No | Negative order: Don't.
? Would you mind ___ the door? | opening | to open | open | mind + -ing.
? Could I ___ some water? | have | to have | having | Could I + plain verb.
? Which is the most polite? | Could you help me, please? | Help me. | You must help me. | Could you is softer.
? Let's ___ about it tomorrow. | talk | talking | to talk | Let's + plain verb.
! Ask for five things politely, as if you were in an office.
`, String.raw`
# present | 2 | Present simple | Habits, facts and feelings
> Use it for things that are always or usually true: habits, facts, feelings, timetables. Add -s with he, she and it. Use do and does for negatives and questions, and then the verb has no -s.
= I, you, we, they | I work from home.
= He, she, it | He works from home.
= Negative | I don't know. She doesn't know.
= Question | Do you agree? Does it work?
= Timetable | The train leaves at six.
+ I work from home on Fridays.
+ She wakes up early every day.
+ He doesn't eat sugar.
+ Do you know the answer?
+ The train leaves at six.
+ I don't think so.
x She don't like it. | She doesn't like it. | she doesn't.
x Does he works here? | Does he work here? | After does, no -s.
x I am go to gym daily. | I go to the gym daily. | A habit: no am.
? Water ___ at 100 degrees. | boils | boil | is boiling | A fact, and water is "it".
? How often ___ you exercise? | do | are | does | you: do.
? My boss ___ travel much. | doesn't | don't | isn't | he or she: doesn't.
? He never ___ on time. | comes | come | is come | he comes.
? ___ your parents live with you? | Do | Does | Are | Two people: Do.
! Describe a normal day from morning to night.

# continuous | 2 | Present continuous | Happening now or these days
> Use am, is or are with -ing for what is happening now, what is changing these days, and fixed plans. Do not use it with words for knowing, liking and owning.
= Now | I'm talking to you.
= These days | I'm learning to cook.
= Fixed plan | We're meeting at five.
= Changing | It's getting colder.
= No -ing with | know, want, like, need, believe, understand, own
+ I'm working on it.
+ What are you looking for?
+ She's not feeling well.
+ We're meeting them tonight.
+ My English is getting better.
+ Are you listening to me?
x I am not understanding you. | I don't understand you. | understand takes no -ing.
x What you are doing? | What are you doing? | are before you.
x I going to office now. | I am going to the office now. | Never drop am.
? Shh, the baby ___. | is sleeping | sleeps | sleeping | Now.
? I ___ your point. | see | am seeing | seeing | see = understand, no -ing.
? They ___ to a new flat next week. | are moving | moves | moving | Fixed plan.
? Prices ___ up. | are going | is going | going | Plural, changing now.
? Why ___ you laughing? | are | do | is | you are.
! Look out of the window and say what is happening.

# past | 2 | Past simple | Finished actions
> Use it for a finished action at a finished time: yesterday, last year, when I was ten. Many common verbs change shape, so learn them early. After did and didn't, go back to the plain verb.
= Regular | work, worked
= Changed | go, went; buy, bought; think, thought
= be | I was, you were
= Negative | I didn't see it.
= Question | Did you call her? Where did you go?
+ I called you last night.
+ We went to a wedding on Sunday.
+ She didn't reply to my message.
+ Did you sleep well?
+ Where did you buy this?
+ I was very shy at school.
x I didn't went. | I didn't go. | didn't + plain verb.
x Did you saw the email? | Did you see the email? | Did + plain verb.
x I was went to market. | I went to the market. | No was with went.
? We ___ late because of the rain. | were | was | did | we were.
? What ___ he say? | did | does | was | A question about the past.
? I ___ a mistake yesterday. | made | make | did made | make, made.
? She ___ come to the party. | didn't | wasn't | doesn't | Past negative with did.
? I ___ about you this morning. | thought | think | thinked | think, thought.
! Tell the story of yesterday in eight sentences.

# pastcont | 2 | Past continuous | In the middle of something
> Use was or were with -ing for an action in progress at a past moment. It often sets the scene, and then a short past simple action breaks in.
= In progress | At 9 pm I was driving.
= Interrupted | I was cooking when you called.
= Two at once | While she was talking, I was taking notes.
= Polite | I was wondering if you could help me.
+ I was sleeping when you called.
+ What were you doing at nine?
+ They were arguing about money.
+ While I was waiting, I met an old friend.
+ It wasn't raining when we left.
+ I was wondering if you could help me.
x When he came, I cooked dinner already going on. | When he came, I was cooking dinner. | In progress: was + -ing.
x They was laughing. | They were laughing. | they were.
? I ___ when the phone rang. | was driving | drove | am driving | In progress.
? She was walking home when it ___ to rain. | started | was starting | starts | The short action.
? What ___ you thinking? | were | was | did | you were.
? I was wondering ___ you are free. | if | that | do | was wondering if.
? We ___ TV all evening. | were watching | was watching | watching | we were.
! Say what you were doing at three different times yesterday.

# perfect | 2 | Present perfect | Past action, present result
> Use have or has with the third form when the time is not said, or the result matters now. It covers life experience, news and unfinished time. If you say when, switch to past simple.
= Experience | I've been to Goa.
= Result now | I've lost my keys.
= just, already, yet | I've just finished. He hasn't replied yet.
= ever, never | Have you ever flown? I've never tried it.
= been or gone | He's been to Delhi (and is back). He's gone to Delhi (and is there).
+ I've finished the report.
+ Have you ever worked abroad?
+ She's just left the office.
+ We haven't decided yet.
+ I've never seen snow like this.
+ Have you had lunch?
x I have seen him yesterday. | I saw him yesterday. | A finished time takes past simple.
x Did you ever been there? | Have you ever been there? | ever + have been.
x He has went home. | He has gone home. | has + third form.
? I've already ___ him. | told | tell | telled | Third form.
? She ___ sent the invoice yet. | hasn't | didn't | isn't | yet goes with hasn't.
? ___ you ever ridden a horse? | Have | Did | Are | Life experience.
? They ___ last Monday. | arrived | have arrived | has arrived | Finished time.
? I've ___ to Mumbai twice. | been | gone | went | Went and came back: been.
! List five things you have done and three you have never done.

# since | 2 | Present perfect continuous | How long something has been going on
> Use have been with -ing for something that started before and is still going on. for gives the length, since gives the starting point. With know, be and have, use have known, have been, have had.
= Pattern | have/has been + -ing
= Length | for two years, for a while
= Starting point | since 2020, since morning, since I moved here
= No -ing | I've known her for years.
= Question | How long have you been waiting?
+ I've been learning English for a year.
+ How long have you been working here?
+ It's been raining since morning.
+ I've known her for ten years.
+ She's been feeling tired lately.
+ We've been trying to reach you.
x I am working here since 2019. | I have been working here since 2019. | since needs have been.
x I have been waiting since two hours. | I have been waiting for two hours. | Length: for.
x I am knowing him for years. | I have known him for years. | know takes no -ing.
? He ___ been studying all night. | has | have | is | he has.
? We've lived here ___ March. | since | for | from | Starting point.
? How long ___ you been married? | have | are | did | have been.
? I've been calling you ___ an hour. | for | since | from | Length.
? You look tired. ___ you been running? | Have | Are | Did | Action up to now.
! Say what you have been doing lately, and for how long.

# pastperfect | 2 | Past perfect | The earlier of two past actions
> When two things happened in the past, use had with the third form for the one that happened first. It helps you tell stories clearly.
= First action | had + third form
= Second action | past simple
= Example | The train had left when we arrived.
+ The train had left when we arrived.
+ I realised I had forgotten my wallet.
+ She had never spoken in public before.
+ By the time he called, I had gone to bed.
+ They had already eaten.
+ I hadn't met him before that day.
x When I reached, the movie already started. | When I reached, the movie had already started. | The earlier action: had started.
x I had went home. | I had gone home. | had + third form.
? I couldn't get in because I ___ my keys. | had lost | have lost | lose | Lost first.
? By 2020 she ___ three books. | had written | has written | writes | Before a past point.
? He was sad because he ___ the exam. | had failed | has failed | fails | Failed first.
? We ___ never seen the sea before. | had | have been | were | Before a past point.
? After they had left, we ___ up. | cleaned | had clean | clean | The later action.
! Tell a story about a time you were too late for something.

# pastperfcont | 2 | Past perfect continuous | How long before a past moment
> Use had been with -ing for an action that was going on for some time before another past moment. It often explains a result: why someone was tired, angry or wet.
= Pattern | had been + -ing
= With length | I had been waiting for an hour when she came.
= Explaining | His eyes were red because he had been crying.
+ I had been waiting for an hour when she came.
+ They had been talking for a while before I joined.
+ He was tired because he had been driving all day.
+ How long had you been working there when you left?
+ She had been thinking about it for months.
x I was waiting since an hour when he came. | I had been waiting for an hour when he came. | Length before a past moment.
x He had been work all night. | He had been working all night. | had been + -ing.
? We ___ walking for hours when we saw the village. | had been | have been | are | Before a past moment.
? Her hands were dirty because she had been ___. | gardening | garden | gardened | had been + -ing.
? He ___ been studying for years before he passed. | had | has | was | Before a past moment.
? How long ___ you been waiting when the bus came? | had | have | were | when the bus came is past.
? I'd been ___ to call you. | meaning | meant | mean | I'd been + -ing.
! Explain why you were very tired one day.

# future | 2 | will | Decisions, promises and guesses
> Use will for a decision made right now, a promise, an offer or a guess. In speech it is nearly always short: I'll, she'll, won't. After when, if and as soon as, do not use will.
= Decision now | I'll have the soup.
= Promise | I'll call you tonight.
= Guess | It'll be fine. I think she'll agree.
= Offer | I'll help you with that.
= Negative | I won't be late.
+ I'll take care of it.
+ I think they'll say yes.
+ Don't worry, I won't tell anyone.
+ I'll let you know when I get there.
+ Will you join us for dinner?
+ It'll be worth it.
x I will call you when I will reach. | I will call you when I reach. | No will after when.
x She will comes. | She will come. | will + plain verb.
x I will to do it. | I will do it. | No to after will.
? The phone's ringing. I ___ get it. | 'll | am | going | Decision now.
? She probably ___ like it. | won't | isn't | doesn't will | A guess.
? I'll text you as soon as I ___. | land | will land | landed | No will after as soon as.
? ___ you marry me? | Will | Do | Are | A big request.
? I promise I ___ forget. | won't | don't will | am not | A promise.
! Make five promises to yourself for next month.

# goingto | 2 | going to and plans | Three ways to talk about plans
> Use going to for something you already intend, or when you can see it coming. Use present continuous for fixed arrangements with a time. Use will for quick decisions.
= Intention | I'm going to learn driving.
= I can see it | Look at the sky. It's going to rain.
= Fixed arrangement | I'm meeting her at six.
= Change of plan | I was going to call, but I forgot.
+ I'm going to change my job this year.
+ What are you going to do now?
+ Look out, it's going to fall!
+ I'm seeing the doctor at ten.
+ We're not going to give up.
+ I was going to call you, but I got busy.
x I going to buy it. | I am going to buy it. | Never drop am.
x I am going to going there. | I am going to go there. | going to + plain verb.
? She's pregnant. She ___ have a baby in May. | is going to | will to | goes to | You can already see it.
? What time ___ you meeting him? | are | do | will | Fixed arrangement.
? I ___ going to say something, but I stopped. | was | am | will | A plan that changed.
? They're going to ___ late. | be | being | are | going to + plain verb.
? "We have no milk." "OK, I ___ some." | 'll get | 'm going to getting | get | Decision made now.
! Tell a friend your plans for the weekend.

# futurecont | 2 | Future continuous | Will be doing
> Use will be with -ing for something in progress at a future moment. It is also a soft, professional way to talk about plans or to ask about someone's plans.
= In progress | This time tomorrow I'll be flying.
= Professional plan | I'll be presenting the results today.
= Polite question | Will you be using this room?
+ This time tomorrow, I'll be flying to Bangalore.
+ I'll be waiting for your call.
+ We'll be launching the product in March.
+ Will you be joining us for lunch?
+ Don't call at nine, I'll be driving.
x I will be wait for you. | I will be waiting for you. | will be + -ing.
x This time tomorrow I am sleeping. | This time tomorrow I will be sleeping. | In progress at a future moment.
? At 8 pm, we ___ dinner. | will be having | will having | are have | will be + -ing.
? I'll be ___ about three topics today. | speaking | speak | spoke | will be + -ing.
? Will you ___ staying long? | be | are | do | Will you be.
? She ___ be working on Monday. | won't | isn't | doesn't | will not be.
? This time next year I ___ in my own house. | will be living | live | lived | Future moment.
! Describe your life at this time next year.

# futureperf | 2 | Future perfect | Done by a future time
> Use will have with the third form for something finished before a future moment. by usually shows the deadline. With will have been and -ing, you show how long.
= Finished by then | I'll have finished by six.
= Not finished | She won't have arrived by then.
= Length | In June, I'll have been working here for five years.
+ I'll have finished the work by Friday.
+ By next year, we'll have paid the loan.
+ They won't have left by then.
+ In June, I'll have been working here for five years.
+ By the end of this course, you'll have learned a lot.
x I will finished by then. | I will have finished by then. | will have + third form.
x By 2030 I will have buy a house. | By 2030 I will have bought a house. | Third form: bought.
? By midnight he ___ home. | will have reached | will reached | has reached | Done by then.
? I ___ have eaten by the time you come. | will | am | had | will have.
? Next month we'll have been ___ for ten years. | married | marrying | marry | been married.
? Will you ___ finished by noon? | have | has | be have | will you have.
? She'll have ___ the report by then. | written | wrote | write | Third form.
! Say three things you will have done by the end of this year.

# usedto | 2 | used to, would, be used to | Old habits and new habits
> used to means it was true before and is not now. would also describes repeated past actions in stories. be used to and get used to mean something feels normal, and they take -ing.
= Past, not now | I used to smoke.
= Negative | I didn't use to like coffee.
= Story of habits | Every summer we would visit my uncle.
= Normal for me | I'm used to working late.
= Becoming normal | You'll get used to it.
+ I used to be afraid of speaking English.
+ We used to live in a village.
+ I'm used to waking up early.
+ You'll get used to the noise.
+ Did you use to play any sport?
+ My grandmother would tell us stories every night.
x I am used to play football. | I used to play football. | Old habit: no am.
x I am used to wake up early. | I am used to waking up early. | be used to + -ing.
x I use to go there now. | I usually go there now. | A present habit: usually.
? There ___ be a cinema here. | used to | is used to | use to | True before, not now.
? I can't get used to ___ here. | living | live | lived | get used to + -ing.
? She didn't ___ to like me. | use | used | using | After didn't: use.
? He ___ used to hard work. | is | does | has | It is normal for him.
? As kids, we ___ swim in the river. | would | will | are used to | Repeated past action.
! Compare your life ten years ago with your life now.
`];
