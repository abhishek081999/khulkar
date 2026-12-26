// Grammar course, levels 3 to 5, then the code that reads both files.
K.grammarText.push(String.raw`
# yesno | 3 | Yes / no questions | Are you...? Do you...? Can you...?
> Move the helping word to the front: are, do, did, have, can, will. If the sentence has no helping word, bring in do, does or did. Reply with the same helping word, not only yes or no.
= With be | You are ready. Are you ready?
= With do | You like it. Do you like it?
= With other helpers | Can you swim? Have you eaten? Will she come?
= Short answers | Yes, I do. No, he isn't. Yes, we have.
= Surprise | Don't you know him?
+ Are you free this evening?
+ Do you mind if I sit here?
+ Did everything go well?
+ Have you decided yet?
+ Can everyone hear me?
+ Don't you remember me?
x You are coming? | Are you coming? | Helping word first.
x Do you are ready? | Are you ready? | be never takes do.
x Does she likes it? | Does she like it? | After does, no -s.
? ___ he call you last night? | Did | Does | Was | Past action.
? ___ they arrived yet? | Have | Did | Are | arrived with yet: Have.
? Do you like it? Yes, I ___. | do | like | am | Repeat the helping word.
? ___ I open the window? | Shall | Am | Does | Offering.
? ___ it matter? | Does | Is | Do | it: Does.
! Ask an imaginary new friend ten yes/no questions.

# wh | 3 | What, where, when, why, how | Open questions keep people talking
> Put the question word first, then the helping word, then the person, then the action. When who or what is the doer, there is no do: Who called you?
= Pattern | Where + do + you + live?
= How + word | how long, how far, how often, how many, how much
= Doer question | Who told you? What happened?
= Word at the end | Who are you talking to? What is it for?
= Friendly follow-ups | What was it like? How come?
+ Where do you work?
+ What do you do for fun?
+ Why did you leave your last job?
+ Who told you that?
+ How long does it take?
+ What are you waiting for?
x Where you are going? | Where are you going? | Helping word before the person.
x Who did tell you? | Who told you? | Who is the doer: no did.
x How much people came? | How many people came? | Countable: many.
? What ___ yesterday? | happened | did happen | was happen | what is the doer.
? How ___ do you go to the gym? | often | many | long time | About habit.
? ___ bag is this? | Whose | Who's | Whom | About the owner.
? What ___ your new boss like? | is | does | do | Asking for a description.
? Who are you waiting ___? | for | to | with | wait for.
! Interview yourself: ask and answer ten questions.

# indirect | 3 | Indirect questions | Do you know where it is?
> Direct questions can sound sharp. Start softly with Could you tell me, Do you know or I was wondering. After that, use normal sentence order, without do. For yes/no questions, add if.
= Direct | Where is the office?
= Indirect | Could you tell me where the office is?
= Yes/no | Do you know if she is coming?
= Very polite | I was wondering whether you could help.
+ Could you tell me where the lift is?
+ Do you know what time it starts?
+ I'd like to know how much it costs.
+ I was wondering if you were free on Friday.
+ Do you have any idea why he left?
+ Can you explain how this works?
x Can you tell me where is the station? | Can you tell me where the station is? | Normal order after where.
x Do you know what does it mean? | Do you know what it means? | No does inside.
x I want to know that is he coming. | I want to know if he is coming. | Yes/no question: if.
? Do you know where ___? | he lives | does he live | lives he | Normal order.
? Could you tell me ___ this is right? | if | that | do | A yes/no idea.
? I wonder what ___. | she wants | does she want | wants she | Normal order.
? Do you remember when ___? | we met | did we meet | met we | Normal order.
? Can you tell me how much ___? | it costs | does it cost | costs it | Normal order.
! Ask five polite questions at a hotel desk.

# tags | 3 | Tags and agreeing | isn't it? So do I. Neither do I.
> A tag turns a statement into a friendly check. Positive sentence, negative tag, and the other way round. To agree, use So do I for positive ideas and Neither do I for negative ones.
= Positive, then negative | You're coming, aren't you?
= Negative, then positive | She doesn't know, does she?
= Agree with positive | I love tea. So do I. / Me too.
= Agree with negative | I don't smoke. Neither do I. / Me neither.
= Show interest | Did you? Really? Has he?
+ It's a lovely day, isn't it?
+ You've met Sara, haven't you?
+ He didn't tell you, did he?
+ You can drive, can't you?
+ Let's go, shall we?
x You are Amit, isn't it? | You are Amit, aren't you? | The tag copies the helper and person.
x I also don't like it. | I don't like it either. | Negative: either.
? She lives here, ___? | doesn't she | isn't she | don't she | lives: doesn't she.
? You won't forget, ___? | will you | won't you | do you | Negative, then positive.
? "I'm tired." "So ___ I." | am | do | is | Copy am.
? "I can't swim." "Neither ___ I." | can | can't | do | Copy can.
? "I went to Goa." "___ you? How was it?" | Did | Were | Do | Copy the past.
! Say five facts to a friend and add a tag to each.

# can | 3 | can, could, be able to | Ability and permission
> can is for ability and permission now. could is for general ability in the past or for polite requests. For one successful moment in the past, use was able to or managed to.
= Now | I can speak three languages.
= Past ability | I could run fast when I was young.
= One success | I was able to finish on time.
= Future | I'll be able to help you tomorrow.
= Permission | Can I leave early today?
+ I can handle it.
+ Can you hear me?
+ I couldn't sleep last night.
+ I was able to fix the problem.
+ I'll be able to join after four.
+ Could I ask you something?
x I can to do it. | I can do it. | can + plain verb.
x She cans sing. | She can sing. | can never changes.
x I will can come. | I will be able to come. | After will: be able to.
? He ___ speak when he was one. | could | can | is able | Past ability.
? One day I'll ___ speak perfectly. | be able to | can | able to | After will.
? ___ I use your charger? | Can | Am | Do | Permission.
? I ran and ___ to catch the bus. | managed | could | can | One success: managed to.
? Sorry, I ___ hear you. | can't | don't can | not can | Negative: can't.
! Say what you can do now that you couldn't do five years ago.

# might | 3 | may, might, must, can't | How sure are you?
> These show how certain you are. must means I am almost sure it is true. can't means I am almost sure it is not. may, might and could mean it is possible.
= Almost sure yes | She must be tired.
= Possible | It might rain. He may be busy.
= Almost sure no | That can't be true.
= Formal permission | May I come in?
+ You must be Rahul's sister.
+ It might be a good idea.
+ That can't be right.
+ I may be a little late.
+ He might not know about it.
+ They could be stuck in traffic.
x It can be rain today. | It might rain today. | Possible future: might + verb.
x Maybe he is come. | He might come. | might + plain verb.
? The lights are off. They ___ be out. | must | can't | should to | Almost sure.
? You just ate! You ___ be hungry. | can't | must | may to | Almost sure not.
? Take a jacket. It ___ get cold. | might | must to | can't | Possible.
? ___ I speak to the manager, please? | May | Must | Might be | Formal request.
? She ___ not come tomorrow, she isn't sure. | might | must | can | Not sure.
! Guess why your friend is not answering the phone. Give five reasons.

# should | 3 | should, ought to, had better | Giving advice
> should is friendly advice. ought to means the same and is more formal. had better is strong advice with a warning. To sound gentle, start with Maybe or I think.
= Advice | You should get some rest.
= Gentle | Maybe you should talk to her.
= Warning | You'd better hurry, or you'll miss it.
= Asking for advice | What should I do?
= Expecting | The parcel should arrive today.
+ You should see a doctor.
+ I think we should wait.
+ What should I wear?
+ You'd better leave now.
+ You shouldn't work so late.
+ It should be ready by five.
x You should to rest. | You should rest. | should + plain verb.
x You better to go. | You'd better go. | had better + plain verb.
? You ___ drive so fast. | shouldn't | don't should | not should | Negative advice.
? You'd better ___ late again. | not be | don't be | not to be | had better not.
? ___ I tell her the truth? | Should | Ought | Better | Asking for advice.
? He ___ be here any minute. | should | shoulds | had | Expecting.
? Maybe you should ___ sorry. | say | to say | saying | Plain verb.
! Give advice to someone who is afraid to speak English.

# must | 3 | must, have to, don't have to | What is necessary
> have to is the everyday word for something necessary. must is stronger or written in rules. Be careful: mustn't means it is not allowed, but don't have to means it is not necessary.
= Necessary | I have to go now.
= Rule | You must wear a seat belt.
= Not allowed | You mustn't park here.
= Not necessary | You don't have to pay.
= Past | I had to wait.
+ I have to finish this today.
+ Do we have to book in advance?
+ You don't have to come if you're tired.
+ You mustn't tell anyone.
+ She had to cancel the trip.
+ I've got to go.
x She have to go. | She has to go. | she has to.
x I musted leave early. | I had to leave early. | Past: had to.
x You haven't to worry. | You don't have to worry. | don't have to.
? It's a holiday. We ___ work. | don't have to | mustn't | must | Not necessary.
? You ___ use your phone in the exam. | mustn't | don't have to | have to | Not allowed.
? Yesterday we ___ walk home. | had to | must | have to | Past.
? What time do you ___ be there? | have to | must | has to | do you have to.
? He ___ to wear a uniform. | has | must | have | he has to.
! Say what you have to do this week and what you don't have to do.

# would | 3 | would | Polite, imaginary, preferring
> would makes everything softer. Use would like instead of want, would rather for a preference, and would for imaginary situations. In speech it is short: I'd, you'd, she'd.
= Polite want | I'd like a coffee, please.
= Offer | Would you like some help?
= Preference | I'd rather stay home.
= Imaginary | I'd never do that.
= Opinion | I'd say it's a good price.
+ I'd like to book a table for two.
+ Would you like to join us?
+ I'd rather not talk about it.
+ I'd love to see that.
+ What would you do in my place?
+ I'd say we need another week.
x I would like go. | I would like to go. | would like to.
x I'd rather to walk. | I'd rather walk. | would rather + plain verb.
x Do you like a cup of tea? | Would you like a cup of tea? | Offering: would.
? ___ you like something to drink? | Would | Do | Will | An offer.
? I'd rather ___ here. | sit | to sit | sitting | Plain verb.
? I'd love ___ your family. | to meet | meet | meeting to | would love to.
? What would you ___ to eat? | like | likes | to like | would you like.
? She ___ never say that. | would | is | does to | Imaginary.
! Order a full meal politely, starting every line with I'd.

# modalperfect | 3 | should have, could have, must have | Looking back at the past
> A helping word with have and the third form looks back at the past. should have is regret, could have is a missed chance, must have is a strong guess. In speech, should have sounds like should've.
= Regret | I should have called you.
= Missed chance | We could have won.
= Strong guess | She must have forgotten.
= Weak guess | He might have missed the bus.
= Surely not | They can't have left already.
+ I should have told you earlier.
+ You could have asked me.
+ She must have forgotten.
+ I shouldn't have said that.
+ He might have missed the bus.
+ It could have been worse.
x I should have went. | I should have gone. | Third form.
x I should of called. | I should have called. | It sounds like of, but it is have.
? I'm sorry, I shouldn't have ___. | shouted | shout | shouting | Third form.
? The ground is wet. It ___ have rained. | must | should | can't | Strong guess.
? You ___ have hurt someone! | could | can | must to | It was possible.
? We should ___ booked earlier. | have | had | has | should have.
? He can't have ___ it alone. | done | did | do | Third form.
! Talk about one mistake: what you should have done, and what could have happened.
`, String.raw`
# much | 4 | some, any, much, many, few, little | Talking about amounts
> Use many and a few with things you can count, much and a little with things you can't. a lot of works with both. few and little without a mean almost none, so they sound negative.
= Countable | many people, a few friends, few friends
= Not countable | much time, a little money, little money
= Both | a lot of, plenty of, enough, some, any
= Too much | too many meetings, too much work
= None | I have no idea. I don't have any idea.
+ I have a few questions.
+ There's too much noise here.
+ We don't have enough time.
+ Would you like some tea?
+ Very few people know this.
+ Is there anything else?
x I have less friends. | I have fewer friends. | Countable: fewer.
x I don't have no time. | I don't have any time. | One negative only.
x Too much people came. | Too many people came. | Countable: many.
? How ___ sugar do you take? | much | many | few | Not countable.
? He has ___ friends, so he's lonely. | few | a few | little | Almost none.
? There isn't ___ left. | any | some | no | Negative: any.
? We have ___ of time. | plenty | enough | much | plenty of.
? I need ___ more minutes. | a few | a little | much | Countable.
! Describe your fridge with some, any, much, many and enough.

# joining | 4 | and, but, so, because, or | The first joining words
> Joining words let you speak in longer sentences. Give your idea, add because and a reason, or so and a result. That alone makes your answers sound full.
= Add | and, also, as well
= Contrast | but, yet
= Reason and result | because, since, so
= Choice | or, either ... or, neither ... nor
= Both | both ... and, not only ... but also
+ I like the job because the people are kind.
+ It was late, so we took a taxi.
+ She's strict but fair.
+ You can either call or text me.
+ He speaks both Hindi and English.
+ She's not only smart but also kind.
x Because it was raining so I stayed home. | It was raining, so I stayed home. | because or so, never both.
x He neither called nor he texted. | He neither called nor texted. | Same form after each part.
? I was hungry, ___ I made a sandwich. | so | because | but | Result.
? Neither my brother ___ my sister can drive. | nor | or | and | neither ... nor.
? He failed ___ he didn't study. | because | so | but | Reason.
? Hurry up, ___ we'll be late. | or | so | because | Otherwise.
? It's not only cheap ___ also good. | but | and | so | not only ... but also.
! Give your opinion on three things, each with because.

# although | 4 | although, however, despite | Showing contrast
> These words let you accept one side and still make your point, which is the heart of professional English. although joins two sentences, however starts a new one, and despite is followed by a thing or -ing.
= although + sentence | Although it was expensive, we bought it.
= despite + thing or -ing | Despite the rain, we went out.
= however | It's a good plan. However, it's risky.
= whereas, while | I like tea, while she prefers coffee.
= even though | Even though I was tired, I kept going.
+ Although he's young, he's very experienced.
+ Despite the rain, we enjoyed the trip.
+ The food is great. However, the service is slow.
+ Even though I was nervous, I spoke up.
+ I like the idea, although I have one concern.
+ She stayed calm despite being angry.
x Although it was late, but we went. | Although it was late, we went. | No but with although.
x Despite of the rain, we went. | Despite the rain, we went. | despite takes no of.
? ___ the traffic, we arrived on time. | Despite | Although | However | Followed by a thing.
? ___ he apologised, she was still upset. | Although | Despite | However | Followed by a sentence.
? The hotel was cheap. ___, it was clean. | However | Although | Despite | Starts a new sentence.
? He came in ___ of his illness. | spite | despite | although | in spite of.
? I'm an early riser, ___ my wife sleeps late. | whereas | despite | however | Comparing two people.
! Give both sides of living in a big city.

# when | 4 | when, while, until, as soon as | Linking times
> Use these to put events in order. For the future, the part after when, before, after, until and as soon as stays in the present: I'll call you when I arrive.
= Same time | when, while, as
= Order | before, after, as soon as, once
= Up to a point | until, by the time
= Every time | whenever
= Future rule | I'll tell you when I know. (not will know)
+ I'll call you as soon as I land.
+ Wait here until I come back.
+ Once you start, it gets easier.
+ Whenever I hear this song, I think of home.
+ Turn off the lights before you leave.
+ By the time we got there, it was closed.
x I'll wait until you will come. | I'll wait until you come. | No will after until.
x As soon as I will finish, I will call. | As soon as I finish, I will call. | No will after as soon as.
? ___ you get this message, please call me. | When | While | Until | At that time.
? Don't move ___ I say so. | until | when | while | Up to that point.
? I'll decide after I ___ to her. | talk | will talk | talked | Future meaning, present form.
? ___ I was in the shower, the phone rang. | While | Until | Once | In the middle of it.
? ___ you've finished, let me know. | Once | Until | While | After that point.
! Explain how to make your favourite dish, step by step.

# purpose | 4 | to, so that, in case | Saying why you do things
> Use to with a verb for your reason. Use so that with a full sentence, often with can or don't. Use in case when you prepare for something that may happen. for goes with a thing.
= to + verb | I came to help.
= Formal | in order to improve quality
= so that + sentence | Speak slowly so that everyone can follow.
= in case | Take an umbrella in case it rains.
= for + thing | We stopped for coffee.
+ I'm calling to confirm our meeting.
+ I wrote it down so that I don't forget.
+ Take a jacket in case it gets cold.
+ We need more people to finish on time.
+ She moved to Pune for work.
+ I left early in order to avoid traffic.
x I came here for meet you. | I came here to meet you. | to + verb.
x I am calling for to ask. | I am calling to ask. | Only to.
? I'm saving money ___ buy a car. | to | for | so | to + verb.
? Speak up ___ they can hear you. | so that | in case | for | Followed by a sentence.
? Keep my number ___ you need it. | in case | so that | for | It may happen.
? We went out ___ dinner. | for | to | so that | for + thing.
? I turned off my phone so that I ___ get disturbed. | wouldn't | don't to | not | so that ... wouldn't.
! Say why you do five things, using to and so that.

# who | 4 | who, which, that, where, whose | Adding information about a noun
> Instead of two short sentences, join them: I have a friend. She lives in Dubai. I have a friend who lives in Dubai. You can drop who or that when another person follows: the film (that) I saw.
= People | the man who called
= Things | the book that changed my life
= Place, time, reason | the town where I grew up, the day when we met
= Owner | a woman whose son is a pilot
= Extra information | My boss, who is from Kerala, loves fish.
+ I have a friend who lives in Dubai.
+ This is the book that I told you about.
+ That's the cafe where we first met.
+ The person I spoke to was very helpful.
+ She's someone whose opinion I trust.
+ My phone, which is only a year old, has stopped working.
x I have a friend which lives in Pune. | I have a friend who lives in Pune. | People: who.
x The film that I saw it was good. | The film that I saw was good. | No extra it.
? The email ___ you sent was clear. | that | who | where | A thing.
? A teacher is someone ___ helps you grow. | who | which | whose | A person.
? That's the reason ___ I left. | why | which | who | reason why.
? I know a man ___ wife is a judge. | whose | who | who's | The owner.
? The hotel ___ we stayed was lovely. | where | which | that | We stayed in it: where.
! Describe five people you know, using who and whose.

# compare | 4 | Comparing | bigger than, as good as, the best
> Short words take -er and -est. Long words take more and most. Use as ... as for equal things, and a bit or much to show how big the difference is.
= Short | cheap, cheaper, the cheapest
= Long | useful, more useful, the most useful
= Special | good, better, best; bad, worse, worst; far, further
= Equal | as fast as, not as easy as
= Size of difference | much better, a bit cheaper, by far the best
= Together | The more you practise, the better you get.
+ This one is much better than the old one.
+ It's not as difficult as it looks.
+ She's the most organised person I know.
+ The more you practise, the easier it gets.
+ This is by far the best option.
+ I'm feeling a bit better today.
x This is more better. | This is much better. | better already means more.
x He is taller from me. | He is taller than me. | than.
x She is as tall like me. | She is as tall as me. | as ... as.
? Health is ___ important than money. | more | most | much | Long word: more.
? It's the ___ film I've ever seen. | worst | worse | baddest | bad, worse, worst.
? My room isn't as big ___ yours. | as | than | like | as ... as.
? The sooner, the ___. | better | best | good | the ..., the ...
? This route is ___ quicker. | much | very | more | much + -er.
! Compare two cities, two jobs or two phones.

# too | 4 | too, enough, so, such | More than you want, or just right
> too means more than is good. enough means the right amount and goes after a describing word but before a thing. so and such make it stronger and can lead to a result with that.
= Too | too hot, too many people, too tired to talk
= Enough | old enough, enough money
= So + describing word | so tired that I fell asleep
= Such + noun | such a nice person, such good weather
+ It's too late to call him now.
+ I'm not tall enough to reach it.
+ We have enough chairs for everyone.
+ She's such a kind person.
+ I was so nervous that I forgot my words.
+ It was such a long day.
x It is too beautiful. | It is so beautiful. | too is negative. For praise use so or very.
x He is enough old. | He is old enough. | enough after the describing word.
x She is so nice girl. | She is such a nice girl. | With a noun: such a.
? This tea is ___ hot to drink. | too | very | so | too ... to.
? Is the room big ___? | enough | too | so | After the describing word.
? It was ___ a good film. | such | so | too | such a + noun.
? He was ___ angry that he left. | so | such | too | so ... that.
? There were too ___ people. | many | much | lot | Countable.
! Complain politely about a hotel room with too and not enough.

# wantto | 4 | to do or doing? | want to go, enjoy going
> After one verb, the next takes to or -ing. Plans and wishes usually take to. Things you like, stop or finish usually take -ing. After in, at, for, about and without, always use -ing.
= to | want, need, hope, decide, plan, agree, learn, promise, refuse
= -ing | enjoy, finish, avoid, keep, suggest, mind, consider, give up
= After in, at, for, about | I'm good at listening. Thanks for coming.
= Meaning changes | Stop to smoke (pause for it). Stop smoking (quit).
= Remember | Remember to call. I remember calling.
+ I want to improve my speaking.
+ I enjoy working with this team.
+ Thank you for helping me.
+ She decided to start her own business.
+ I'm looking forward to seeing you.
+ I've given up trying to please everyone.
x I look forward to meet you. | I look forward to meeting you. | look forward to + -ing.
x I suggest to wait. | I suggest waiting. | suggest + -ing.
x I enjoy to dance. | I enjoy dancing. | enjoy + -ing.
? He refused ___. | to answer | answering | answer | refuse to.
? Avoid ___ late at night. | eating | to eat | eat | avoid + -ing.
? He left without ___ goodbye. | saying | say | to say | without + -ing.
? Did you remember ___ the door? | to lock | locking | lock | Don't forget to do it.
? Would you consider ___ part-time? | working | to work | work | consider + -ing.
! Say what you enjoy, avoid, plan and hope.

# make | 4 | make, let, have, get, help | Getting others to do things
> make means force or cause, let means allow, have means arrange. All three take a plain verb. get means persuade and takes to. When someone does a service for you, say have something done.
= make / let / have + person + verb | She made me laugh. Let me try.
= get + person + to | I got him to agree.
= help | He helped me (to) move.
= Service | I had my hair cut. I got my phone repaired.
+ Let me explain.
+ You always make me smile.
+ I'll have my assistant send it.
+ I finally got him to say yes.
+ I need to get my laptop fixed.
+ My parents never let me go out late.
x He made me to wait. | He made me wait. | make + plain verb.
x Let me to see. | Let me see. | let + plain verb.
x I cut my hair at the salon. | I had my hair cut at the salon. | Someone did it for you.
? She got me ___ the gym. | to join | join | joining | get + person + to.
? My boss lets us ___ from home. | work | to work | working | let + plain verb.
? I had my car ___ yesterday. | washed | wash | washing | Service: third form.
? What makes you ___ so? | think | to think | thinking | make + plain verb.
? Can you help me ___ this? | carry | carrying | carried | help + verb.
! Talk about what your parents let you do and made you do.

# phrasalg | 4 | Two-word verbs | turn it off, look after her
> Natural English is full of verbs in two parts: turn off, pick up, put off. Some can be split, and then it, him and them must go in the middle: turn it off. Others can never be split: look after her.
= Can split | turn off the light, turn the light off, turn it off
= Cannot split | look after, get over, run into, look into
= Three parts | get along with, look forward to, put up with, come up with
+ Can you turn it down a bit?
+ I'll pick you up at seven.
+ She looks after her grandmother.
+ We need to come up with a plan.
+ I ran into an old friend yesterday.
+ They called the meeting off.
x Turn off it. | Turn it off. | it goes in the middle.
x I will pick up you. | I will pick you up. | you goes in the middle.
x She looks her son after. | She looks after her son. | look after cannot split.
? The match was called ___ because of rain. | off | out | up | call off = cancel.
? I can't put ___ with this noise. | up | on | off | put up with = tolerate.
? It's cold. Put your jacket ___. | on | in | off | put on = wear.
? Let's not put it ___ any longer. | off | up | out | put off = delay.
? How do you get ___ with your boss? | along | over | out | get along with.
! Tell the story of your morning with get up, put on, turn off and pick up.

# nounclause | 4 | that, what, whether | Whole ideas inside a sentence
> A whole sentence can sit inside another one. It lets you share thoughts, feelings and facts: I think that, I'm glad that, What I mean is. In speech we usually drop that.
= After thinking or feeling | I think (that) he's right. I'm glad you came.
= With a question word | I know what you mean.
= As the subject | What she said surprised me.
= whether | I'm not sure whether to go.
= the fact that | The fact that he apologised matters.
+ I'm glad you came.
+ I know what you mean.
+ What I like about him is his honesty.
+ I'm not sure whether it will work.
+ The problem is that we don't have time.
+ It's amazing how fast you learn.
x I don't know what is he doing. | I don't know what he is doing. | Normal order inside.
x I am not sure that he will come or not. | I am not sure whether he will come or not. | whether ... or not.
? I believe ___ we can do it. | that | what | which | A full idea.
? ___ matters is that you tried. | What | That | Which | The thing that.
? I can't decide ___ to accept the offer. | whether | that | what | Two choices.
? Tell me what ___. | happened | did happen | it happened | what is the doer.
? I'm afraid ___ we're closed. | that | what | if | afraid that.
! Finish aloud: What I want is... The problem is... I'm glad that...
`, String.raw`
# if | 5 | If: real situations | If it rains, we'll stay in
> For things that are always true, use present in both parts. For a real possibility in the future, use present after if and will in the other part. unless means if not.
= Always true | If you heat ice, it melts.
= Real possibility | If I see her, I'll tell her.
= Instruction | If you need help, call me.
= unless | I won't go unless you come.
= Other starters | as long as, provided that, in case
+ If you have any questions, let me know.
+ If we leave now, we'll catch the train.
+ I won't go unless you come with me.
+ You can borrow it as long as you return it.
+ What will you do if she says no?
+ If anything changes, I'll tell you.
x If it will rain, we will cancel. | If it rains, we will cancel. | No will after if.
x Unless you don't study, you will fail. | Unless you study, you will fail. | unless is already negative.
? If you ___ late, we'll start without you. | are | will be | were be | Present after if.
? I'll be angry if you ___ me. | lie to | will lie to | lied by | Present after if.
? ___ you hurry, you'll miss it. | Unless | If | As long as | If you don't hurry.
? If you mix blue and yellow, you ___ green. | get | will to get | got | Always true.
? You can go ___ you finish your work. | as long as | unless | in case | Condition.
! Make five promises that start with If.

# if2 | 5 | If: imaginary situations | If I had a million rupees...
> For situations that are not real now, use past simple after if, and would in the other part. It is not about the past, only imagination. With be, careful speakers use were for everyone. It is also a polite way to negotiate.
= Pattern | If + past, would + plain verb
= Advice | If I were you, I'd wait.
= Less sure | could, might instead of would
= Polite negotiation | If you reduced the price, we'd order today.
+ If I had more time, I'd learn the guitar.
+ If I were you, I'd talk to her.
+ What would you do if you won the lottery?
+ If I knew the answer, I'd tell you.
+ Would you mind if I opened the window?
+ If you gave us a discount, we could sign today.
x If I would have money, I would travel. | If I had money, I would travel. | No would after if.
x If I was knowing, I would tell you. | If I knew, I would tell you. | know takes no -ing.
? If I ___ rich, I'd help everyone. | were | am | would be | Imaginary.
? If she asked me, I ___ yes. | would say | will say | said | would + plain verb.
? What ___ you do in my position? | would | will | did | Imaginary.
? If we ___ a car, we could go. | had | have | would have | Past after if.
? I'd be happier if you ___ closer. | lived | live | would live | Past after if.
! What would you change if you were the prime minister?

# if3 | 5 | If: the past that never happened | If I had known...
> To imagine a different past, use had with the third form after if, and would have with the third form in the other part. When a past event has a result now, mix them.
= Pattern | If + had + third form, would have + third form
= Mixed | If I had studied law, I would be a lawyer now.
= Regret and relief | If you hadn't helped me, I would have failed.
+ If I had known, I would have told you.
+ If we had left earlier, we wouldn't have missed the flight.
+ If you hadn't helped me, I would have failed.
+ If I had taken that job, I'd be in Dubai now.
+ I would have called if I'd had your number.
x If I would have known, I would have come. | If I had known, I would have come. | No would after if.
x If he had came, I would have been happy. | If he had come, I would have been happy. | Third form: come.
? If you had asked, I ___ yes. | would have said | would say | had said | Past result.
? If I ___ seen it, I would have bought it. | had | have | would have | had + third form.
? If she had slept early, she ___ tired now. | wouldn't be | wouldn't have been | isn't | Result now: mixed.
? We could have won if we ___ harder. | had tried | tried | would try | Imaginary past.
? What would you have ___? | done | do | did | would have + third form.
! Talk about one decision that changed your life. What would have happened otherwise?

# wish | 5 | I wish, if only | Regrets and dreams
> I wish takes one step back in time. For now, use the past. For the past, use had. For something annoying you want to change, use would. if only is stronger. it's time also takes the past.
= About now | I wish I had more time.
= About the past | I wish I had studied harder.
= Annoying | I wish he would stop shouting.
= Stronger | If only I knew!
= Time to act | It's time we left.
+ I wish I could stay longer.
+ I wish I hadn't said that.
+ I wish you were here.
+ If only I had listened to you.
+ I wish they would reply faster.
+ It's high time we made a decision.
x I wish I can speak well. | I wish I could speak well. | One step back: could.
x I wish I didn't said that. | I wish I hadn't said that. | Past regret: hadn't + third form.
? I wish I ___ taller. | were | am | will be | About now.
? I wish I ___ that phone last year. | hadn't bought | didn't buy | don't buy | Past regret.
? I wish it ___ stop raining. | would | will | is | Something annoying.
? It's time you ___ to bed. | went | go | will go | it's time + past.
? If only we ___ more money. | had | have | will have | About now.
! Say three wishes about now and three about your past.

# passive | 5 | Passive | is made, was sent, will be announced
> Use the passive when the action matters more than the person, or when you don't want to blame anyone. It is common in news, offices and reports. Pattern: be with the third form.
= Present | It is made in Kullu.
= Past | The email was sent yesterday.
= Perfect | The bill has been paid.
= Future and helpers | It will be announced. It can be fixed.
= In progress | Your order is being prepared.
+ This shawl is made by hand.
+ The meeting has been cancelled.
+ You will be informed by email.
+ My bag was stolen on the train.
+ The road is being repaired.
+ Mistakes were made, and we have fixed them.
x The work has completed. | The work has been completed. | has been + third form.
x My phone was stole. | My phone was stolen. | Third form.
x It will held on Monday. | It will be held on Monday. | will be + third form.
? The report must ___ by Friday. | be submitted | submit | be submit | must be + third form.
? The car is ___ washed now. | being | been | be | In progress.
? English is ___ all over the world. | spoken | spoke | speaking | Third form.
? The winners ___ announced yesterday. | were | are | have | Past, plural.
? The problem has ___ solved. | been | being | be | has been.
! Describe how something is made, for example tea, bread or a shawl.

# passive2 | 5 | It is said that... | Formal and careful reporting
> Professionals and newsreaders use these patterns to report without naming the source. They also sound careful, which helps when you are not completely sure.
= It is + third form + that | It is believed that prices will rise.
= Person + is said to | He is said to be very rich.
= supposed to | We're supposed to be there at nine.
= get passive (informal) | He got promoted. I got stuck.
+ It is said that practice makes perfect.
+ It is expected that sales will grow.
+ He is known to be very strict.
+ We're supposed to be there by nine.
+ She got promoted last month.
+ I got stuck in traffic.
x It is say that he is rich. | It is said that he is rich. | Third form: said.
x I am suppose to go. | I am supposed to go. | supposed to.
? It ___ believed that the plan will work. | is | has | does | It is believed.
? She is said ___ a genius. | to be | being | be | is said to.
? You're not ___ to park here. | supposed | suppose | supposing | be supposed to.
? He ___ fired last week. | got | get | was got | Informal passive.
? It is ___ that all staff attend. | recommended | recommend | recommending | Third form.
! Share three things that are said or believed about your area.

# reported | 5 | Reporting what people said | She said she was busy
> When you report later, move one step back: am to was, will to would, did to had done. say does not need a person, tell does. If it is still true, you may keep the present.
= Statement | "I'm busy." She said she was busy.
= tell + person | He told me he would come.
= Time words | tomorrow, the next day; yesterday, the day before
= Still true | She said she lives in Pune.
+ She said she was busy.
+ He told me he would call back.
+ They said they had already paid.
+ My manager mentioned that the date had changed.
+ He promised he wouldn't be late.
+ You said you could help me.
x He said me that he was ill. | He told me that he was ill. | tell + person.
x She told that she was late. | She said that she was late. | No person: said.
x He said he will come, but he didn't. | He said he would come, but he didn't. | One step back.
? She ___ me she loved it. | told | said | spoke | With a person: told.
? "I can swim." He said he ___ swim. | could | can | was | can to could.
? "I saw it." She said she ___ it. | had seen | has seen | sees | One step back.
? He ___ that he was sorry. | said | told | asked | No person.
? They said they ___ think about it. | would | will be | are | will to would.
! Report your last phone call: who said what.

# reported2 | 5 | Reporting questions and requests | He asked me to wait
> Report questions with normal sentence order and no do. Use if for yes/no questions. Report orders and requests with to or not to. Strong reporting verbs save words: suggest, admit, refuse, warn.
= Question word | He asked where I lived.
= Yes/no | She asked if I was married.
= Order or request | He told me to wait. She asked me not to tell anyone.
= Reporting verbs | He suggested going. She admitted making a mistake. They refused to pay.
+ She asked me where I worked.
+ He asked if I was free.
+ The doctor told me to rest.
+ My friend warned me not to trust him.
+ He suggested meeting on Friday.
+ She apologised for being late.
x She asked where do I live. | She asked where I lived. | Normal order.
x He said to me to sit. | He told me to sit. | tell + person + to.
x He suggested to go home. | He suggested going home. | suggest + -ing.
? He asked ___ I liked the food. | if | that | do | Yes/no question.
? They told us ___ wait. | to | for | that | tell + person + to.
? She asked me ___ late. | not to be | don't be | to not being | Negative request.
? He admitted ___ the glass. | breaking | to break | break | admit + -ing.
? They asked what time ___. | it was | was it | is it | Normal order.
! Report five instructions your parents or boss gave you.

# participle | 5 | Having finished, I left | Shorter, smoother sentences
> When both parts have the same doer, you can begin with an -ing form, having with the third form, or a third form. It is common in stories, reports and speeches. Make sure the doer is the same.
= Same time | Walking home, I met Ravi.
= Earlier | Having finished the work, she left.
= Passive | Built in 1900, the house is still strong.
= Reason | Being shy, he said nothing.
= With a preposition | After reading it, I changed my mind.
+ Walking home, I met an old friend.
+ Having worked in sales, I understand customers.
+ Being new here, I don't know many people.
+ Not knowing what to say, I smiled.
+ After reading the report, we changed our plan.
+ Given enough time, anyone can learn.
x Walking home, the rain started. | While I was walking home, the rain started. | The rain was not walking.
x Having finish it, I slept. | Having finished it, I slept. | having + third form.
? ___ tired, she went to bed. | Being | Been | Be | Reason.
? ___ lived in Delhi, I know the city well. | Having | Have | Had | Earlier action.
? ___ in 1950, the bridge is still in use. | Built | Building | Build | Passive meaning.
? Not ___ the way, we asked a policeman. | knowing | known | know | Reason, negative.
? Before ___, check your bag. | leaving | leave | left | before + -ing.
! Tell a short story. Start three sentences with an -ing word.

# inversion | 5 | Never have I... | Strong openings for speeches
> To be dramatic, start with a negative or limiting word, and then use question order. Speakers use it to wake up a room. Use it rarely, so it stays powerful.
= Never | Never have I seen such courage.
= Not only | Not only did we win, but we also broke a record.
= Hardly, no sooner | Hardly had I sat down when the phone rang.
= Only | Only then did I understand.
= Under no circumstances | Under no circumstances should you share it.
+ Never have I felt so proud.
+ Not only did she help me, but she also believed in me.
+ Only then did I understand.
+ Rarely do we get a chance like this.
+ No sooner had we left than it started raining.
+ Little did I know that my life was about to change.
x Never I have seen this. | Never have I seen this. | Question order.
x Not only he came, but he also helped. | Not only did he come, but he also helped. | Question order: did he.
? Only later ___ I realise my mistake. | did | do | have | Question order, past.
? Rarely ___ he complain. | does | is | he does | he: does.
? No sooner had I arrived ___ they left. | than | when | then | no sooner ... than.
? Under no circumstances ___ you open it. | should | you should | do should | Question order.
? Never ___ we worked so hard. | have | did | we have | have + worked.
! Praise someone using Never have I and Not only.

# cleft | 5 | What I need is... | Putting the focus where you want it
> These patterns shine a light on the important part. They give you a second to think too, which is why good speakers love them. do, does and did can also add force.
= What ... is | What I need is a clear answer.
= It was ... who/that | It was Priya who solved it.
= The thing is | The thing is, we have no budget.
= The reason ... is | The reason I called is to thank you.
= do for force | I do understand. She did call.
+ What I need is a little more time.
+ It was my mother who taught me this.
+ The thing is, I don't agree.
+ What matters most is trust.
+ I really do appreciate your help.
+ All I want is a chance.
x What I need it is time. | What I need is time. | No extra it.
x It was he which called. | It was he who called. | A person: who.
? ___ surprised me was the price. | What | That | It | The thing that.
? It was in Shimla ___ we met. | that | which | what | It was ... that.
? I ___ like your idea, honestly. | do | am | does | Adding force.
? All I need ___ your support. | is | are | be | All I need is.
? The reason I'm here ___ to listen. | is | are | because | The reason ... is.
! Tell your team what matters most, using What and It is.

# subjunctive | 5 | I suggest that he be... | Formal advice and demands
> After suggest, recommend, insist, demand and it is important that, formal English uses the plain verb for everyone, with no -s. In everyday British English, people often use should instead.
= Pattern | recommend that + person + plain verb
= Everyday | I suggest that he should wait.
= It is important that | It is vital that she be informed.
= Fixed phrases | Be that as it may. If need be. So be it.
+ I suggest that he speak to the manager.
+ We recommend that you book early.
+ It is important that everyone be on time.
+ She insisted that I stay for dinner.
+ I'll come on Sunday if need be.
x I suggest you to wait. | I suggest that you wait. | suggest that + plain verb.
x I recommend that she goes. | I recommend that she go. | Formal: plain verb.
? The doctor recommended that he ___ smoking. | stop | stops | to stop | Plain verb.
? It is essential that she ___ present. | be | is being | to be | Plain verb be.
? He insisted that we ___ for lunch. | stay | to stay | staying | Plain verb.
? I ___ that you check it again. | suggest | tell | want | suggest that.
? If ___ be, call me at night. | need | needs | needed | Fixed phrase.
! Give formal advice to a company with It is important that.

# linking | 5 | Linking words for speaking | first of all, as a result, that said
> Linking words are signs on the road. They tell people where your talk is going, so listeners relax. Learn one or two from each group and use them every day.
= Start and order | First of all, Secondly, Finally
= Add | On top of that, What's more, In addition
= Contrast | That said, On the other hand, Having said that
= Result | As a result, That's why, Therefore
= Example | For instance, Let me give you an example
= Close | To sum up, In short, All in all
+ First of all, thank you for coming.
+ On top of that, it saves money.
+ That said, there are some risks.
+ We missed the deadline. As a result, we lost the client.
+ For instance, last year we saved two weeks.
+ To sum up, we need more people and more time.
x In the conclusion, thank you. | In conclusion, thank you. | No the.
x Firstly of all, welcome. | First of all, welcome. | Firstly, or first of all.
? It's cheap. ___, it's easy to use. | What's more | However | As a result | Adding a good point.
? The plan is good. ___, it needs work. | That said | Therefore | For instance | Contrast.
? Sales fell. ___, we closed a shop. | As a result | For instance | On top | Result.
? Many fruits grow here. ___, apples and pears. | For instance | In short | That said | Example.
? ___ sum up, we agree on the plan. | To | In | For | To sum up.
! Give a one-minute opinion with First of all, On top of that, That said and To sum up.

# softening | 5 | Softening your words | I'm afraid..., It might be better to...
> Direct is not always clear, it can sound rude. Professionals soften bad news, disagreement and requests. Use I'm afraid, a bit, not quite, and past forms like I wanted to ask. The message stays, the sting goes.
= Bad news | I'm afraid we can't do that.
= Softer than wrong | That's not quite right.
= Past for politeness | I wanted to ask you something.
= Suggest, don't order | It might be better to wait.
= Make it smaller | There's a slight problem.
+ I'm afraid I can't make it tomorrow.
+ I'm not sure I agree with that.
+ It might be better to wait until Monday.
+ There seems to be a small mistake here.
+ I was hoping you could help me.
+ Would it be possible to move the meeting?
x You are wrong. | I'm not sure that's right. | Soften disagreement.
x I want a discount. | I was hoping for a discount. | Soften a request.
? I'm ___ we're fully booked. | afraid | sorry for | scared | Polite bad news.
? There ___ to be a problem. | seems | looks | is seem | Softer than there is.
? That's not ___ what I meant. | quite | much | very | not quite.
? ___ it be possible to pay later? | Would | Does | Is | Polite request.
? I ___ wondering if you had a minute. | was | am be | did | was wondering.
! Say no politely to five requests.

# agreement | 5 | Tricky agreement | Everyone is, the team are, neither is
> Some words look plural but take a singular verb. everyone, each, nobody and every are singular. A number of is plural, the number of is singular. Money, time and distance count as one thing.
= Singular | Everyone is here. Each of them has a key.
= Amounts | Ten thousand rupees is a lot. Two hours is enough.
= a number of / the number of | A number of people are waiting. The number of users is growing.
= either, neither | Neither of us is ready.
= together with | The boss, along with her team, is coming.
+ Everyone is ready.
+ Each of us has a role to play.
+ Two hours is enough.
+ A number of people have complained.
+ The number of users is growing.
+ Nobody knows what will happen.
x Everyone are here. | Everyone is here. | everyone is singular.
x Each students has a book. | Each student has a book. | each + one.
x Neither of them are right. | Neither of them is right. | Formal: singular.
? Every employee ___ a laptop. | has | have | having | every: singular.
? Five kilometres ___ too far to walk. | is | are | be | One distance.
? The number of calls ___ gone up. | has | have | are | the number of: singular.
? Nobody ___ perfect. | is | are | be | nobody: singular.
? A number of files ___ missing. | are | is | was | a number of: plural.
! Describe your class or team using everyone, each, nobody and a number of.
`);
K.grammar = K.grammarText.join("\n").trim().split(/\n(?=# )/).map(block => {
  const l = { rules: [], ex: [], wrong: [], quiz: [], tasks: [] };
  for (const line of block.split("\n")) {
    const mark = line[0], p = line.slice(2).split("|").map(s => s.trim());
    if (mark === "#") { l.id = p[0]; l.level = +p[1]; l.en = p[2]; l.about = p[3]; }
    else if (mark === ">") l.intro = p[0];
    else if (mark === "=") l.rules.push([p[0], p[1]]);
    else if (mark === "+") l.ex.push(p[0]);
    else if (mark === "x") l.wrong.push([p[0], p[1], p[2]]);
    else if (mark === "?") l.quiz.push([p[0], p[1], p.slice(2, -1), p[p.length - 1]]);
    else if (mark === "!") l.tasks.push(p[0]);
  }
  return l;
});
delete K.grammarText;
