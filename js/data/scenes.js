// Hard conversations. Your choices change what the other person says and how it ends.
// @ id | title | the other person | skill   i the situation   g your goal
// > what they say   a your choice | trust and goal (+ up, = same, - down) | their reaction | why
// e the ending: good / middle / bad, one line each
window.K = window.K || {};
K.sceneText = `
@ credit | A colleague takes credit for your work | Rohit | conflict
i You spent a week on a new plan. In the meeting, Rohit showed it to the boss as his own idea. Now you meet him alone in the kitchen.
g Make him correct it, and keep a working relationship.
> Hey! The meeting went really well, didn't it?
a It did. Can we talk about one thing? I was surprised when you showed the plan without my name. | ++ | Oh. I didn't think you would mind. | You said what happened and how it felt, without an attack.
a You stole my work, and you know it! I sat here for a week, and you just took it like a thief. | -- | Excuse me? Watch what you're saying! | The word "stole" starts a fight about him, and the plan is forgotten.
a Yes, it went well. | =- | Yes! The boss loved my plan. | Your silence tells him that everything is fine.
> We're a team, right? Does it matter whose idea it was?
a We are a team, and that's why I'd like us to name each other's work. | ++ | Hmm. When you say it like that, I see your point. | You used his own word, "team", to explain what you need.
a It matters to me, because this work is part of my review. | ++ | I didn't know that. Your review is this month? | A true and personal reason is hard to argue with.
a You always do this. Everyone in this office says so, and nobody wants to work with you. | -- | Everyone? Who is everyone? | "Always" and "everyone" move the talk away from today.
> So what do you want me to do now?
a Could you write to the boss today, and say that we made the plan together? | ++ | I can do that. It's only fair. | A clear, small request with a time is easy to accept.
a I don't know. It's not so important, really. Just try to be a bit more careful next time, okay? | +- | Sure, sure. Next time. | It sounds kind, but nothing will change today.
a I want you to apologise in front of the whole team. | -= | That's too much. I won't do that. | He would lose face, so he has to defend himself.
> All right. And what about the next project?
a Let's agree now who presents which part. I'd like to present the numbers. | ++ | Good idea. I'll take the introduction. | You prevent the same problem from happening again.
a I'm not working with you again. | -- | Fine. That's your choice. | You may be angry, but you will probably have to work together.
a Let's see when it comes. | == | Okay. See you around. | It keeps the peace, but the old problem can return.
e Rohit writes to the boss before lunch. The next week, he says in the meeting, "This part wasn't my idea," and points to you.
e Rohit is friendly again, but he never writes to the boss. You decide to send your own short note with your files.
e You don't speak for two weeks. The boss only knows that there is trouble between you.

@ overload | Your boss gives you more work | Ms Mehta, your manager | no
i It is Wednesday. You already have three tasks for Friday. Ms Mehta stops at your desk with a new file.
g Protect your time, and stay a person she can count on.
> Can you finish this client report by Friday? It's urgent.
a I'd like to help. I already have three tasks for Friday. Can we look at them together? | ++ | Oh, I didn't know it was three. Show me. | You are willing, and you make your work visible.
a Sure, no problem at all! I'll find the time somehow. I can always work a little at the weekend. | +- | Great! I knew I could count on you. | It feels nice now, but on Friday something will be late.
a That's impossible. I'm not a machine. | -- | I'm only asking. We are all busy here. | She hears anger and not the facts.
> But this one is really important. The client is waiting.
a I understand. If I do this first, which of the other three can wait? | ++ | Hmm. The training slides can wait until Tuesday. | The question makes her choose, and that is her job.
a Then give it to Karan. He sits there all day with his phone and never does anything. | -- | Let's not talk about Karan like that. | You solve your problem by hurting someone else.
a Okay, I'll stay late, I suppose. | =- | Well, if you say so. | She can't see how much it costs you.
> And how long do you need for the report?
a About five hours. You'd have it on Friday at noon. | ++ | Friday noon is perfect. | An exact time makes you easy to trust.
a I'll try to do it soon. | -- | Soon? I need a real time. | "Try" and "soon" give her nothing to plan with.
a Maybe a day, maybe two. It depends on a few things that I don't know yet. | == | Can you find out and tell me today? | It is honest, but it gives her one more job.
> Good. Is there anything that you need from me?
a Yes. Could you ask the client for the missing numbers today? | ++ | I'll call them right now. | Asking for help early is a strength.
a No, I'll manage. | =- | Okay. Let me know if that changes. | The numbers are still missing, and now it is only your problem.
a Yes. Please stop giving me extra work. | -- | I see. Well, let's talk about that another time. | The need is real, but the tone closes the door.
e The report is ready on Friday at noon. Ms Mehta now asks, "What's on your list this week?" before she gives you anything new.
e You finish the report at ten in the evening. It is fine, but you are tired, and next week looks the same.
e Two tasks are late, and the client is still waiting. Ms Mehta starts to check your work every morning.

@ delay | Telling a client that you are late | Mr D'Souza, a client | badnews
i You promised a website for Monday. Today is Thursday, and you know that it will take one more week. You call the client.
g Tell the truth, and keep the client.
> Good morning! I was just thinking about you. Is everything ready for Monday?
a I have some bad news, and I wanted to tell you myself. We need one more week. | ++ | Oh no. That's a problem for us. | One clear sentence, early and in person.
a Almost! There are just one or two very small things left, so please don't worry about Monday. | =- | Good, good. So Monday is safe? | A soft lie today becomes a big problem on Monday.
a You sent us the photos late, so it's not ready. | -- | So it's my fault now? | Even if it is partly true, blame at the start makes him angry.
> We have already told our customers about Monday. This looks bad for us.
a I understand. You made a promise because of our promise. I'm sorry. | ++ | Thank you for saying that. So what do we do now? | You show him that you see the real damage.
a These things happen with websites. Every project I know was late, so it's quite normal. | -- | Not with my other suppliers. | You make his problem small.
a I'm sorry, I'm so sorry, it's terrible, I feel awful. | == | Yes, well. I need a solution. | One sorry is enough. After that, he needs a plan.
> What can you give me by Monday?
a The home page and the order form will work on Monday. The rest follows on the next Monday. | ++ | So customers could already order? That would help a lot. | A part on time is often enough for the client.
a I'll talk to the team, and we'll see what we can do. We always try our best for our clients. | =- | That doesn't tell me anything. | It sounds polite, but it is empty.
a Nothing, I'm afraid. | -= | Nothing at all? | It is honest, but you didn't look for another way.
> And how do I know that it won't be late again?
a I'll send you a short update every evening, and you can see the page grow. | ++ | All right. I like that. | He can check your promise for himself.
a I promise, one hundred per cent. | == | You promised last time, too. | A new promise is weak just after a broken one.
a You don't. That's the risk with this kind of work. | -- | Then maybe I should look for someone else. | Honest, but it gives him no reason to stay.
e The first orders arrive on Monday evening. Mr D'Souza says, "You were late, but you were straight with me," and gives you a second project.
e He waits one more week. The website is good, but he asks for a lower price.
e He finds another company. He tells two friends about it, too.

@ sloppy | Telling a teammate about mistakes | Pooja, your teammate | givefb
i Pooja's last three reports had wrong numbers, and you corrected them at night. She is kind and works hard. You ask her for five minutes.
g Get correct reports, and keep her motivated.
> Sure, I have five minutes. Is something wrong?
a I'd like to talk about the last three reports. Is now a good time? | ++ | Yes, okay. What about them? | You name the topic and give her a moment to get ready.
a Everyone is unhappy with your work, and I think you should know what people are saying. | -- | Everyone? Nobody told me anything! | It is too big, and she can't do anything with it.
a No, no, everything is great! Well, almost. | == | Almost? What do you mean? | She becomes nervous, because your words and your face don't match.
> Did I do something wrong?
a In each report, two or three totals were wrong. I fixed them before they went out. | ++ | Oh no. I didn't know that. I'm so sorry. | It is a fact that she can check.
a You are a bit careless with numbers. | -- | I'm not careless! I work really hard. | You described her and not the reports.
a Just a few tiny things. Don't worry about it. | +- | Oh, good. I was worried for a second! | She feels fine, and the mistakes will come again.
> I check everything, but I always do it late in the evening.
a So you're tired when you check. What could make that easier? | ++ | Maybe I could check them the next morning, with fresh eyes. | She finds the solution, so she will use it.
a Then don't do it in the evening. Do it at nine in the morning, like I do. | == | It's not that simple. My day is full. | It may be right, but she didn't choose it.
a That's not an excuse. | -- | I wasn't making an excuse. | She was honest with you, and she was punished for it.
> Do you think I'm bad at this job?
a Not at all. Your explanations are the clearest in the team. The numbers just need one more check. | ++ | Thank you. That means a lot to me. | Exact praise and one clear change.
a Well, you need to improve a lot. | -- | I see. | She will remember only this sentence.
a No, no! Forget what I said. You're wonderful, everything is fine, and I shouldn't have mentioned it. | +- | Okay. So is there a problem or not? | You take back the useful part.
e The next report is perfect. Pooja asks you to look at her first page, because she wants to get even better.
e The next report is better, but one total is wrong again. You need another short talk.
e Pooja becomes silent in meetings and asks for a different team.

@ critic | Your manager criticises your work | Mr Batra, your manager | takefb
i You worked for two weeks on a presentation. Mr Batra calls you to his desk and doesn't look happy.
g Find out what is wrong, and show that you can handle it.
> I looked at your presentation. To be honest, I'm disappointed.
a Thank you for telling me directly. Which part didn't work for you? | ++ | The beginning. I didn't know what you wanted from me. | You stay calm, and you ask for something you can use.
a But I worked on it for two weeks! I even stayed late on Friday to finish it. | -= | I'm sure you did. That's not the point. | Your effort is real, but he is talking about the result.
a I'm sorry. I'm terrible at this. | == | I didn't say that. Let's talk about the slides. | Now he has to comfort you, and the slides have to wait.
> There are thirty slides, and I can't find the main message.
a So the message should come first, and there are too many slides. Is that right? | ++ | Exactly. That's what I mean. | You repeat it, and he knows that you understood.
a The other teams also use thirty slides, and nobody has ever said anything to them about it. | -- | I'm not talking about the other teams. | A comparison sounds like a defence.
a Okay. | =- | Do you understand what I mean? | He can't see if you agree, or if you are hurt.
> The client comes on Thursday. What will you do?
a I'll cut it to ten slides and put our offer on the first one. | ++ | That sounds much better. | A clear plan changes disappointment into trust.
a What do you want me to do? | == | I'd like to hear your idea first. | It is polite, but it gives the work back to him.
a Maybe someone else should do it. | -- | I gave it to you for a reason. | You give up just when he wants to see you stand up.
> Can I trust that it will be ready?
a Yes. May I show you the new first slide tomorrow at eleven? | ++ | Tomorrow at eleven. Good. | An early check protects both of you.
a I hope so. | -- | I need more than hope. | On an important day, "hope" is too weak.
a Of course. Don't worry about it at all. Everything will be perfect. | += | All right. We'll see. | It sounds confident, but he still has nothing to hold on to.
e On Thursday, the client says yes after six slides. Mr Batra tells the team, "This is how you use feedback."
e The presentation is good enough. Mr Batra checks every slide himself this time.
e Mr Batra finishes the slides alone on Wednesday night. Your next project is a small one.

@ angry | An angry customer at the counter | A customer | hardpeople
i You work in a phone shop. A man puts a phone on the counter very hard. Other customers are looking.
g Calm him down, and solve the problem within the rules.
> This phone is garbage! I bought it four days ago, and it's already dead!
a Four days ago? I'm sorry. That shouldn't happen. Let me look at it right now. | ++ | You'd better! I need my phone for work. | You take him seriously, and you start to act.
a Sir, please calm down. | -- | Don't tell me to calm down! | Almost nobody becomes calm when they hear this.
a Did you drop it? Most of the phones that come back to us fell down or were in the water. | -- | So now I'm a liar? | You may have to ask this, but not as the first thing.
> I missed three calls from my clients because of you people!
a That's a serious problem. First, let's get you a phone that works today. | ++ | Today? You can do that? | You understand the real damage: his work.
a I didn't sell it to you. My colleague did, and he isn't working here today, I'm afraid. | -- | I don't care who sold it! | For him, you are the shop.
a I'm sorry about that. | += | Sorry doesn't bring my clients back. | It is kind, but he is waiting for an action.
> I want all my money back. Now!
a I can exchange it right now, or send it for a refund, which takes three days. Which is better for you? | ++ | Three days? Hmm. An exchange, then. | Two real choices give him some control.
a That's against our rules. | -- | Your rules are not my problem! | A rule without an option feels like a wall.
a I'll have to ask my manager. | == | Then ask him. I'm not leaving. | It may be needed, but tell him what you will ask for.
> And if the new one also breaks?
a Here's my name and number. Call me directly, and I'll take care of it. | ++ | All right. Thank you. Sorry that I shouted. | He now has a person and not only a shop.
a It won't. | == | That's what they said last time. | You can't really promise this.
a Then you can come again. | =- | I hope I never have to. | It is true, but it sounds as if you expect it.
e He leaves with a working phone and shakes your hand. A month later, he brings his brother to buy one.
e He takes the new phone without a word. The problem is solved, but he won't recommend the shop.
e He leaves, still shouting, and writes a one-star review that evening. It has your name in it.

@ silent | A teammate is not himself | Imran, your teammate | empathy
i Imran is usually funny and always on time. For two weeks, he has been late and silent. You sit next to him at lunch.
g Show him that you care, and find out if he needs help. Don't push.
> Hey.
a Hey, Imran. You've been quieter than usual. How are you doing? | ++ | I'm okay. Just tired. | You say what you noticed, and you leave the door open.
a What's wrong with you these days? You're late every morning, and you never laugh. | -- | Nothing. Why? | It sounds like a complaint.
a Hey! Did you see the match last night? | == | No. I didn't watch it. | It is friendly, but he can't guess that you are worried.
> It's nothing, really. Just some things at home.
a That sounds heavy. You don't have to tell me, but I'm happy to listen. | ++ | Thanks. My father is in hospital. | There is no pressure, so he can choose to talk.
a What things? Tell me everything. | -= | I'd rather not talk about it here. | It is too fast. People open up slowly.
a Everybody has problems at home. You just have to keep them out of the office, you know. | -- | Yeah. I suppose so. | You make his problem small, and he closes up.
> I go there every night, and then I can't sleep. I know that my work is bad right now.
a I'm so sorry. You're carrying a lot at the moment. | ++ | Yes. It's hard to talk about it. | First the feeling, and then the solutions.
a My uncle was in hospital too. It was terrible for us. | -= | Oh. I'm sorry to hear that. | Now he has to comfort you.
a You should sleep more and eat well. | =- | Yes, I know. | Advice comes too early here.
> I haven't told our manager. I don't want to look weak.
a Asking for help isn't weak. If you like, I can come with you, or take your Thursday report. | ++ | Would you really do that? The report would help a lot. | Two exact offers, and he decides.
a I'll tell her for you today. | -= | No, please don't! | It is his story to tell.
a Let me know if you need anything. | += | Sure. Thanks. | It is kind, but tired people rarely ask. An exact offer is better.
e Imran talks to the manager the next day and gets a lighter month. When his father is home again, he brings sweets for you.
e Imran thanks you for asking. He still tries to carry it alone, but he sits with you at lunch every day now.
e Imran eats alone from now on. Two weeks later, he takes leave, and nobody knows why.

@ money | A friend asks for money again | Vikas, your friend | no
i Vikas borrowed three thousand rupees in spring and didn't pay it back. Now he calls you again.
g Say no to a new loan, and keep the friendship.
> Hey, my friend! Listen, I need a small favour. Can you lend me five thousand?
a I can't lend you money, Vikas. But tell me what's going on. | ++ | Oh. It's the rent. I'm short again this month. | A clear no, and real interest in him.
a Umm, well, this month is a bit difficult, maybe, I don't know... | =- | So maybe next week, then? | He hears a maybe, so he will ask again.
a Again? You're always asking for money! | -- | Wow. Okay. I thought we were friends. | It may be true, but it hurts him and doesn't help you.
> Come on. You know me. I'll pay it back next month, I promise.
a I know that you mean it. But the three thousand from spring is still open, so my answer is no. | ++ | You're right. I forgot about that. | You use a fact and stay friendly.
a My salary is late, and my car broke, and my mother isn't well, so it's really a very bad month for me. | -- | Your mother? What happened to her? | Many excuses invite many questions, and some aren't even true.
a Okay, but only two thousand. | +- | You're the best! | It ends the pressure today, and you will hear from him again.
> So you won't help me at all?
a I'd like to help in another way. Shall we look at your monthly costs together on Sunday? | ++ | Honestly, that might be useful. | You say no to the money and yes to the friend.
a No. | -+ | Okay. Clear. | Your limit is safe, but it sounds cold.
a I'm sorry, I'm really sorry, please don't be angry with me. I feel so bad about this. | == | I'm not angry. Just surprised. | You did nothing wrong, so you don't need so many sorries.
> And the three thousand? I can't pay it all now.
a Can you pay five hundred a month, starting on the first? | ++ | Five hundred is okay. I'll do it. | A small plan is better than a big promise.
a Forget it. Keep it. I don't want to talk about it any more. | +- | Really? Thank you! | You may choose this freely, but only if you won't be angry later.
a I need all of it by tomorrow. | -- | You know that I can't do that. | He can't do it, so you both lose.
e On Sunday, you find two costs that he can cut. The first five hundred comes on the first of the month.
e He says that it's fine, but he doesn't call for a month. The old money is still open.
e You stop talking to each other. The money is gone, and so is the friend.

@ parents | Telling your parents about your own path | Papa | persuade
i Your father wants you to prepare for a government job. You want to study design in Pune. After dinner, you sit down together.
g Be heard, and get a yes for a first step.
> So, have you filled in the form for the exam?
a Not yet, Papa. Before that, may I tell you about something important to me? | ++ | All right. What is it? | You are respectful, and you ask for his attention.
a I'm not going to do that stupid exam. Only people without any ideas do that. | -- | Stupid? I did that exam! | You insulted something that he is proud of.
a I'll do it tomorrow. | =- | You said that last week. | You win one day and lose some trust.
> Design? What kind of job is that? How will you live?
a You're worried about a safe income. I thought about that too. May I show you some numbers? | ++ | Numbers? Show me. | You name his worry, so he doesn't have to fight for it.
a You don't understand the modern world. | -- | I understand it better than you think. | He feels old and stupid, and he stops listening.
a Many people do it these days. Everybody needs design: phones, shops, films, everything you see. | == | Many people also have no work. | It is too general to calm a worried father.
> Hmm. The start salary is not bad. But Pune is far, and it's expensive.
a The fees are eighty thousand. I've found a scholarship, and I'd work on weekends. | ++ | You have really thought about this. | A plan shows that you are serious, and this is what he wants to see.
a You paid for my brother's wedding! That cost much more, and nobody asked him for a plan! | -- | Don't bring your brother into this. | It is a new fight, and your topic is lost.
a We'll manage somehow. | =- | "Somehow" is not a plan. | He is asking for safety, and you give him hope.
> And what if you fail?
a Let's agree on one year. If I'm not among the best twenty, I'll take the exam. | ++ | One year. That's fair. | A test with a clear end makes it easy to say yes.
a I won't fail. | == | Nobody plans to fail. | It is brave, but it doesn't answer him.
a Then it will be my problem and not yours. | -- | Your problems are always mine too. | He asked because he loves you.
e He looks at your numbers again the next morning. Then he says, "I'll come with you to see the college."
e He doesn't say yes, but he doesn't ask about the form either. "We'll talk again on Sunday," he says.
e He leaves the table. For a week, your mother has to carry messages between you.

@ salary | Talking about your salary | Ms Fernandes, from the company | negotiate
i A company wants you. You know that others with your experience earn between thirty and thirty-eight thousand a month. You want at least thirty-two.
g Get a better offer, and begin the job with a good feeling.
> We'd love to have you in the team! We can offer twenty-eight thousand a month.
a Thank you, I'm really happy about that. May I ask how you came to this number? | ++ | Of course. It's our usual start for this position. | You are warm, and you learn something before you ask for more.
a Only twenty-eight? My friend does the same work in another company, and he gets much more. | -= | It's a fair offer for a beginner. | You show disappointment before you give a reason.
a Great! When can I start? | +- | Wonderful! I'll send you the papers. | You accepted before you negotiated. It is hard to go back now.
> What did you have in mind?
a Around thirty-six. I have two years of experience, and I already know your software. | ++ | Thirty-six is high for us, but the software is a plus. | You give a number above your goal, and reasons that matter to them.
a My rent is going up, and I also want to buy a scooter next year, so I really need more than that. | =- | I understand, but we can't pay by rent. | Your costs are not their reason to pay.
a I don't know. What can you give me? | =- | Well, as I said, twenty-eight. | You give the lead away.
> I could go up to thirty-one. That's my limit for the salary.
a Thank you for moving. If it stays at thirty-one, could we look at it again after six months? | ++ | A review after six months? Yes, I can write that down. | When the number stops, you ask for something else.
a Thirty-six, or I'm not coming. | -- | Then I'm afraid we can't continue. | Only say this if you are really ready to leave.
a Okay, if there's really nothing else. | += | That's really all for now. | It is fine, but there was more to ask for: a review, training or holidays.
> Do we have a deal, then?
a Yes, with the review after six months. Could you send me that in writing? I'm looking forward to it. | ++ | You'll have it this afternoon. Welcome! | You repeat the deal, ask for it in writing and end warmly.
a I'll think about it. Bye. | -= | Oh. All right. Until when? | You may take time, but say thank you and give a date.
a Yes, sure, whatever you say. | =- | Good. Then welcome. | You forget to get your points in writing.
e You start with thirty-one and a written review. Six months later, you show your results and get thirty-five.
e You start with a little more than the first offer. You feel that there was more on the table.
e The job goes to somebody else, or you begin it with a bad feeling about the money.

@ interrupted | Someone keeps interrupting you | Sameer, in a meeting | meeting
i You are explaining why the event should move indoors. Eight people are at the table. Sameer has already interrupted you twice.
g Finish your point, and get a decision.
> Yes, yes, but the real question is the food! I think we should...
a Sameer, I'd like to finish this point. It'll take one minute, and then the food. | ++ | Oh, sorry. Go ahead. | You use his name, ask for a short time and give him a turn.
a Can you please stop interrupting everybody? You do this in every meeting, and it's really rude. | -= | I'm only trying to help! | People will now talk about manners and not about the event.
a (You stop, and look at your papers.) | =- | So, for the food, I know a great place. | You lose your turn, and the group loses your point.
> Okay, but why inside? It's going to be sunny!
a I hope so. But last year, rain cost us forty thousand rupees on this date. | ++ | Forty thousand? I'd forgotten about that. | One number is stronger than ten opinions.
a You don't know that. Nobody can know today what the weather will be next month. | -= | And you don't know that it will rain. | It is his word against yours.
a I just think it's safer. | == | Hmm, I'm not sure. | It is true, but without a reason, nobody has to agree.
> The hall is boring, though. People love the garden.
a You're right, the garden is lovely. What if we eat in the hall and open the doors to the garden? | ++ | Oh, that's nice. Then we have both. | You take the good part of his idea and build on it.
a This isn't about fun. | -- | It's a party! Of course it's about fun! | You reject what he cares about.
a Okay, then let's do the garden. | +- | Great, the garden it is! | You are nice, but you gave up a good reason.
> So, what are we doing now?
a Let's vote. Who is for the hall with open doors? And who will book it today? | ++ | I'm for it. I can call them after this. | A decision, a name and a date.
a There are good points on both sides, so let's all think about it and meet again next Thursday. | =- | Another meeting? Really? | You had almost everybody with you.
a I've said what I think. | -- | Okay. So nobody decides? | You did the hard part, and you stop just before the end.
e Seven hands go up. Sameer books the hall and says, "Good that you didn't give up." It rains on the day.
e The group likes your idea, but nobody books anything. You write a message in the evening to finish the job.
e They choose the garden. On the day, forty wet guests stand under one small roof.

@ leader | Your first week as a team leader | Mr Negi, the oldest in your team | lead
i You are twenty-six and the new leader. Mr Negi has worked here for twenty years. He wanted your job, and everybody knows it.
g Win his respect, and make him a partner.
> So, you're the new boss. Congratulations.
a Thank you, Mr Negi. You know this place better than anyone, and I'd like to learn from you. | ++ | Well. Twenty years is a long time. | It is true, and it gives him a place of honour.
a Yes. I expect everyone to respect that. | -- | Respect isn't in the contract. | Respect that you ask for goes away.
a Oh, I'm not really a boss. I don't know why they chose me, and I'm sure you'd be much better. | +- | Hmm. I don't know either. | If you make yourself small, the team doesn't know whom to follow.
> I'll be honest. I thought that I would get this position.
a I understand. That must be disappointing after so many years. | ++ | It is. Thank you for saying it. Nobody else did. | You name the thing that everybody is hiding.
a The company had its reasons, but I'm not allowed to talk about them with you. | -- | I'm sure it did. | It sounds as if you know something bad about him.
a Let's not talk about the past. | =- | As you wish. | The feeling stays in the room, but now it is silent.
> And I heard that you want to change the whole system.
a I want to make deliveries faster. What would you change first, if you could? | ++ | The night list. I've been saying that for years. | You give the goal, and he gives the way.
a Yes. The old system is terrible. I don't know how anybody could work with it for so long. | -- | I built the old system. | You didn't ask, and now you have insulted his work.
a No, no. Nothing will change. | +- | That's not what I heard. | It isn't true, and he will find out soon.
> The young ones don't listen to me, you know.
a I'd like you to lead the night list project. You choose two people and teach them. | ++ | Me? All right. I'll start on Monday. | You give him real responsibility, and his knowledge stays in the team.
a I'll tell them to listen to you. | += | That won't help much. | It is kind, but you can't order people to respect somebody.
a Maybe you should explain things better. | -- | Maybe you should wait a few years. | This is feedback at the worst possible moment.
e The new night list saves two hours a day. When someone complains about you, Mr Negi says, "Wait a little. This one listens."
e Mr Negi does his job and says little. You will need more time and a few more honest talks.
e Mr Negi agrees with you in meetings and does the opposite outside. The team waits to see who wins.

@ dinner | Dinner at your manager's home | Mrs Iyer, your manager | manners
i Your manager has invited the team to dinner at seven. You are the first guest at the door, with a box of sweets in your hand.
g Be a guest that she would like to invite again.
> Welcome! Come in, come in. Did you find the house easily?
a Good evening, Mrs Iyer. Yes, thank you. These are for you. Shall I take off my shoes? | ++ | How kind! Yes, please, just there. | A greeting, a small gift and a good question, all in ten seconds.
a Yes, but this part of the city is really far away, and the parking here is terrible. | -- | Oh. Well, now you're here. | The first thing she hears is a complaint about her home.
a Yes. Is the food ready? | -= | It'll take a little while. | You may be hungry, but you came to see her and not only to eat.
> Dinner needs ten more minutes. Please, make yourself comfortable.
a Thank you. Can I help you with something in the kitchen? | ++ | You could carry these glasses. Thank you! | An exact offer at the right moment. Many hosts say no, but they like to be asked.
a What a big flat! How much do you pay for this? | -- | We're happy here. | Money questions make a host uncomfortable.
a (You sit down on the sofa and read your messages until the others arrive.) | =- | I'll just be in the kitchen. | She now feels that her guest is bored.
> Please take some more fish! I made it specially for tonight.
a It looks wonderful. I don't eat fish, but I'd love some more of the vegetables. | ++ | Of course! Here, take plenty. | You praise the food, say your limit and choose something else.
a Ugh, no, I can't stand the smell of fish. | -- | Oh. I'm sorry about that. | She cooked for hours. "No, thank you" is enough.
a (You take it, leave it on the plate and hope that nobody sees it.) | == | Is something wrong with it? | It is meant kindly, but now she thinks that it tastes bad.
> It's already half past ten! Time goes so fast.
a It does. We should let you rest. Thank you for a lovely evening, Mrs Iyer. | ++ | Thank you for coming. It was a pleasure to have you. | You heard the soft sign, and you leave with thanks.
a Half past ten is early! Let's play one more round of cards, and then maybe some tea. | -- | Well, perhaps a short one. | A host who talks about the time is often tired and too polite to say it.
a Okay, bye. | == | Oh. Good night, then. | You leave at the right time, but without a word of thanks.
e The next day, you send a short thank-you message. In the kitchen at work, Mrs Iyer asks for your mother's sweet recipe.
e It was a normal evening. Mrs Iyer is friendly on Monday, but she doesn't talk about the dinner.
e The next dinner is on a Saturday in May. You hear about it from the others.
`;
