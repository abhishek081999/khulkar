// More sentences by situation, in English. "## id | group | title", then one sentence per line.
// Add " | note" after a sentence to explain when to use it.
window.K = window.K || {};
K.groups = [
  ["daily", "Daily life", "Home, shops, doctor, phone and feelings"],
  ["friends", "Friends", "Plans, jokes, support and honest talk"],
  ["love", "Love and relationships", "Boyfriend, girlfriend, husband, wife"],
  ["office", "Office", "Your boss, your team, email and leave"],
  ["meeting", "Meetings", "Start, speak up, disagree and close"],
  ["pro", "Corporate and professional", "Clients, negotiation, interviews and leadership"],
  ["stage", "Public speaking", "Open strong, hold attention, answer questions"],
  ["master", "Talk like a master", "Opinions, softeners and natural reactions"],
  ["travel", "Travel", "Bus, hotel, directions and visitors"]
];
K.phrases.push(...String.raw`
## morning | daily | Morning to night
I overslept this morning.
I need five more minutes.
Did you brush your teeth?
What should I wear today?
I'm running late.
Have you seen my keys?
Lock the door when you leave.
I'm on my way home.
What do you feel like eating?
Can you set the table?
Whose turn is it to wash the dishes?
I'm exhausted. I'm going to bed.
Don't forget to set the alarm.
Sleep well. See you in the morning.
## chores | daily | Housework and repairs
The tap is leaking.
We've run out of cooking oil.
Can you take out the rubbish?
The clothes are still wet.
I need to do the laundry.
Please sweep the floor.
The fridge has stopped working.
Can you call the electrician?
The room is a mess. Let's tidy up.
I'll do the cooking if you do the cleaning.
Turn the heat down, it's burning.
Put it back where you found it.
## family | daily | Family and children
Have you done your homework?
Stop fighting, both of you.
Be nice to your sister.
How was school today?
I'm so proud of you.
Go and wash your hands.
Don't talk with your mouth full.
Dinner's ready. Come to the table.
Mum, can I go out with my friends?
Be back before nine.
Dad isn't feeling well today.
We should visit Grandma this weekend.
## weather | daily | Weather and plans
It's freezing outside.
It looks like it's going to rain.
What a beautiful day!
It's boiling hot today.
The fog is so thick, I can't see a thing.
Take an umbrella, just in case.
I can't stand this humidity.
It snowed all night.
The weather is supposed to improve tomorrow.
Let's stay in today.
## plans | friends | Making plans
Are you up for a movie tonight? | up for = interested in
What are you up to this weekend? | up to = doing
Let's grab a coffee. | casual: have a coffee
Count me in! | I want to join
I'm down for that. | very casual: I agree
Sorry, I can't make it tonight. | make it = come
Can we do it another time?
What time works for you?
I'll be there in ten.
Let's meet halfway.
Shall I pick you up?
Who else is coming?
Something came up, can we reschedule?
Let's catch up soon.
## react | friends | Jokes and reactions
No way! | surprise
You're kidding!
That's hilarious.
I can't stop laughing.
Stop pulling my leg. | pulling my leg = joking with me
That's so awkward.
Good for you!
Lucky you!
What a pity.
I knew it!
Tell me everything.
You made my day.
I totally get it. | I understand completely
It's no big deal. | not a serious problem
## support | friends | Supporting a friend
What's wrong? You look upset.
Do you want to talk about it?
I'm here for you.
Take your time.
That must have been really hard.
It's not your fault.
Things will get better.
You've got this! | you can do it
Don't be so hard on yourself.
I know exactly how you feel.
Is there anything I can do?
Call me anytime, even at night.
You're stronger than you think.
## honest | friends | Honest talk and sorry
Can I be honest with you?
That hurt my feelings.
I didn't mean it like that.
I owe you an apology.
I shouldn't have said that.
Let's not fight about this.
You've been ignoring my calls.
I feel like you're not listening.
Let's put it behind us. | forget it and move on
Are we good? | is everything fine between us
I don't want to lose this friendship.
Thanks for telling me the truth.
Can you lend me some money until Friday?
You still owe me for dinner.
## party | friends | Parties and celebrations
Happy birthday! Have an amazing year.
Congratulations! You deserve it.
Thanks for having me.
Make yourself at home.
What can I get you to drink?
How do you two know each other?
This is my friend Karan. We went to school together.
I love this song!
Do you want to dance?
Let's take a group photo.
I should get going.
I had a great time tonight.
## crush | love | First steps
I've been wanting to talk to you.
Can I get your number?
Would you like to go out with me sometime?
Are you seeing anyone? | asking if they have a partner
I really like spending time with you.
I can't stop thinking about you.
I have feelings for you.
You have a beautiful smile.
I feel comfortable around you.
There's something I want to tell you.
I like you as more than a friend.
No pressure. Take your time to think about it.
I understand, and I respect your answer.
## date | love | On a date
You look amazing tonight.
I've been looking forward to this all week.
Tell me something about you that nobody knows.
What are you like when you're angry?
I love the way you laugh.
Are you comfortable, or should we go somewhere quieter?
This is on me. | I will pay
Let's split the bill. | each person pays half
I don't want this evening to end.
Can I hold your hand?
Text me when you get home.
I had a lovely time with you.
When can I see you again?
## sweet | love | Sweet everyday lines
Good morning, my love.
Did you sleep well?
Have you eaten?
I miss you already.
I was just thinking about you.
You mean the world to me.
I'm so lucky to have you.
You make me want to be a better person.
Thank you for always being there.
I love you just the way you are.
You're my favourite person.
Come here, I need a hug.
Drive safely, okay?
I'm proud of how hard you work.
## distance | love | Long distance
I wish you were here.
I can't wait to see you.
What did you do today? Tell me everything.
Let's video call tonight.
It's hard being so far from you.
Only ten more days until I see you.
Your voice makes me feel better.
Sorry I missed your call. I was in a meeting.
Are you still awake?
Even when we're apart, I feel close to you.
Let's plan our next trip.
I trust you.
## fight | love | Arguments and making up
We need to talk.
Can we talk about this calmly?
You're not listening to me.
I feel hurt when you ignore my messages.
That's not what I said.
I need some space right now.
Don't bring up the past.
I'm sorry. I was wrong.
I overreacted, and I'm sorry.
I don't want to fight with you.
How can I make it up to you? | make it up = fix my mistake
Let's work through this together.
I forgive you.
Promise me you'll be honest with me.
## future | love | Serious talk and boundaries
Where do you see us in five years?
I want you to meet my parents.
I'm serious about you.
I'm not ready for that yet.
I need you to respect my decision.
Let's take things slowly.
I'd like to spend my life with you.
Will you marry me?
We want different things in life.
I think we should take a break.
It's not working between us, and I'm sorry.
I'll always care about you, but I need to move on.
I wish you all the best.
## boss | office | Talking to your boss
Do you have a minute?
I'd like your advice on something.
I've completed the task you gave me.
I'm currently working on the sales report.
I'll have it ready by the end of the day.
I might need an extra day to finish this.
Could you clarify what you expect?
Which one should I prioritise?
I've run into a problem, and here's what I suggest.
I'd like to take on more responsibility.
Could I get your feedback on this?
Thank you for the opportunity.
I'd like to discuss my salary.
I understand. I'll make the changes.
## update | office | Giving updates
Yesterday I finished the design.
Today I'm going to test it.
I'm blocked because I'm waiting for approval. | blocked = cannot continue
We're on track. | going as planned
We're slightly behind schedule.
We're ahead of schedule.
It's almost done. I just need to check it.
I'll keep you posted. | I will send news
Here's a quick update.
There's been a small delay.
The client has approved it.
I'll look into it and get back to you.
Everything is under control.
Nothing new from my side.
## team | office | Working with colleagues
Could you give me a hand with this? | give me a hand = help me
Are you busy right now?
Sorry to bother you.
Let me know if you need any help.
Can you walk me through it? | explain step by step
I'll take care of the slides.
Could you cover for me tomorrow? | do my work while I'm away
Shall we grab lunch?
How's your workload this week?
I'm swamped right now. | very busy
Good job on the presentation.
Let's divide the work.
I think there's been a misunderstanding.
Thanks for your help. I really appreciate it.
## leave | office | Leave, lateness and time off
I'm not feeling well, so I'll be working from home today.
I'd like to request two days of leave.
I'll be out of office from Monday to Wednesday.
Priya will handle my work while I'm away.
I'm stuck in traffic. I'll be there in twenty minutes.
Sorry I'm late. It won't happen again.
I have a doctor's appointment at four.
May I leave an hour early today?
I have a family emergency.
I'm back at work from tomorrow.
## email | office | Email and chat
I hope you're doing well. | friendly opening
I'm writing to ask about the invoice.
Please find the report attached.
Thank you for your quick reply.
Just a gentle reminder about the form.
Could you please confirm the date?
I'm following up on my last email. | asking again politely
Apologies for the late reply.
Please let me know if you have any questions.
I've copied Rahul on this email.
As discussed, here are the details.
I look forward to hearing from you. | formal closing
Kindly ignore my previous email.
Best regards | closing before your name
## feedback | office | Giving and taking feedback
You did a great job with the client.
I really liked the way you explained it.
One thing you could improve is your timing.
Next time, try to keep it shorter.
Can I give you some feedback?
I appreciate your honesty.
That's a fair point.
Thank you for telling me. I'll work on it.
Could you give me an example?
What could I have done better?
Let's focus on the solution, not the blame.
I see where you're coming from. | I understand your view
## videocall | office | Video calls
Can everyone hear me?
You're on mute.
Can you see my screen?
Let me share my screen.
I think we've lost Rohan.
Your audio is breaking up.
Sorry, I got disconnected.
Could you turn on your camera?
There's an echo. Could you mute yourself?
Let's wait two more minutes for the others.
Could you type it in the chat?
I have to drop off for another call. | drop off = leave
## startmeet | meeting | Starting a meeting
Good morning, everyone. Thanks for joining.
Shall we get started?
Let's wait a minute for the others.
The purpose of today's meeting is to plan the launch.
We have three points on the agenda.
Let's go around and introduce ourselves.
Let's keep this short.
Who would like to take notes?
Let's begin with a quick update from each team.
Over to you, Neha. | giving someone the turn
We have thirty minutes, so let's dive in.
Before we begin, any questions about the agenda?
## opinion | meeting | Giving your opinion
In my opinion, we should wait.
From my point of view, the timing is wrong.
I'd like to add something here.
If you ask me, it's worth trying.
Based on the numbers, option two is better.
I strongly believe this will work.
My main concern is the cost.
Have we considered the risks?
What if we tried a smaller version first?
I'd suggest starting with one city.
The way I see it, we have two choices.
I'm in favour of the second option.
I haven't thought about it enough to have an opinion.
## agree | meeting | Agreeing and disagreeing
I completely agree.
That makes sense.
You've got a point.
I was thinking the same thing.
I agree up to a point. | partly
I see your point, but I'm not sure it will work.
I'm afraid I have to disagree.
I see it differently.
With all due respect, I don't think that's the best option. | formal disagreement
That's a good idea in theory, but it's hard in practice.
Can we look at it from another angle?
Let's agree to disagree.
I'm not convinced yet.
Fair enough. | I accept that
## interrupt | meeting | Speaking up and handling interruptions
Sorry to interrupt, but I have a quick question.
May I come in here? | asking for a turn
Could I just add something?
Can I finish my point, please?
Let me finish, and then I'll come to you.
Going back to what Amit said...
Can we stay on topic, please?
That's important, but let's discuss it later.
Let's take this offline. | discuss it after the meeting
We're running out of time.
Neha, what do you think?
I'd like to hear from everyone.
## clarify | meeting | Checking and clarifying
Could you say that again, please?
I'm not sure I follow. | I don't fully understand
Could you be more specific?
What exactly do you mean by "soon"?
Let me make sure I understand.
So what you're saying is that we need more time.
Correct me if I'm wrong, but the budget is fixed.
Could you give us an example?
Let me put it another way.
Does that answer your question?
I don't have that information right now, but I'll find out.
Just to be clear, the deadline is Friday.
## closemeet | meeting | Decisions and closing
Let's vote on it.
Are we all agreed?
So the decision is to go ahead.
Let's go over the action items. | tasks after the meeting
Who will be responsible for this?
When can you have it done by?
Let me summarise the main points.
I'll send the notes after the meeting.
Let's set a date for the next meeting.
Is there anything else?
I think we've covered everything.
Thank you all for your time.
## jargon | pro | Corporate phrases and what they mean
Let's touch base next week. | speak briefly
I'll circle back on this. | return to it later
Let's align on the goals. | make sure we agree
What's the bottom line? | the most important fact or the final number
We need to think outside the box. | find new ideas
Let's not reinvent the wheel. | don't redo what already exists
It's a win-win situation. | good for both sides
Let's get the ball rolling. | start
We need everyone on board. | everyone agreeing
I don't have the bandwidth right now. | time or energy
Let's take it to the next level. | improve it a lot
That's low-hanging fruit. | an easy win
Keep me in the loop. | keep me informed
Let's go the extra mile. | do more than expected
Can you give me a ballpark figure? | a rough number
We're all on the same page. | we agree
## client | pro | Clients and customers
How can I help you today?
Thank you for choosing us.
Let me check that for you.
I completely understand your frustration.
I apologise for the inconvenience.
Here's what we can do for you.
We'll have this fixed within 24 hours.
Would that work for you?
Could you tell me more about your needs?
Our product will save you time and money.
What's your budget for this project?
Let me send you a proposal.
Is there anything else I can help you with?
We value your business.
Thank you for your patience.
## negotiate | pro | Negotiating
We're interested, but the price is a little high.
Is there any room for negotiation?
What's the best you can do?
If we order more, can you lower the price?
That's more than we expected to pay.
Let's meet in the middle. | each side gives a little
I'll need to discuss this with my team.
We could agree to that if you deliver by June.
That doesn't work for us, I'm afraid.
What if we split the cost?
I think we have a deal.
Let's put it in writing.
Take it or leave it. | final offer, quite strong
## salary | pro | Salary and career
Based on my results, I'd like to discuss a raise.
I've taken on more responsibility this year.
I increased sales by twenty per cent.
What are the growth opportunities here?
I'm looking for a role with more challenge.
My expected salary is between six and eight lakhs.
Is the salary negotiable?
I'm grateful for the offer. May I have two days to decide?
I've decided to accept the offer.
I've decided to move on to a new role.
My notice period is thirty days.
Thank you for everything I've learned here.
## answers | pro | Strong interview answers
I have three years of experience in customer service.
In my last job, I managed a team of five.
My biggest strength is staying calm under pressure.
I sometimes take on too much, so I'm learning to delegate. | a good answer about weakness
I'm looking for a place where I can grow.
I admire the way your company treats its customers.
Let me give you an example.
The situation was difficult, but I found a solution.
As a result, the client stayed with us.
I learned an important lesson from that.
In five years, I see myself leading a team.
I'm confident that I can add value here.
What does success look like in this role? | a great question to ask
I haven't done that before, but I learn fast.
## network | pro | Networking
Hi, I don't think we've met. I'm Aman.
What brings you here today?
How long have you been in this field?
That sounds fascinating. Tell me more.
I work in marketing for a travel company.
I help small businesses grow online.
Do you have a card?
Are you on LinkedIn?
I'd love to stay in touch.
Let me introduce you to my colleague.
It was a pleasure meeting you.
Let's have a coffee sometime next week.
I'll drop you an email.
## leader | pro | Leading people
Here's our goal for this quarter.
I trust you to handle this.
What do you need from me?
Let's learn from this and move forward.
I take full responsibility.
Great work, everyone. I'm proud of this team.
I need your honest opinion.
Let's break this down into smaller steps.
Who's willing to take the lead on this?
This isn't up to our standard. Let's fix it together.
I'm here to support you.
Don't be afraid to make mistakes.
We need to make a decision today.
## numbers | pro | Data, trends and reports
Sales went up by ten per cent.
Costs fell sharply in March.
The numbers have stayed the same.
As you can see from this chart, demand is growing.
There was a slight drop in May.
We reached our target two weeks early.
About one in three customers comes back.
Compared to last year, we're doing better.
The main reason for this is our new price.
We expect profits to double by 2028.
Roughly half of our users are students.
The figures speak for themselves. | they are clear without explanation
## opening | stage | Opening a speech
Good evening, everyone. It's an honour to be here.
Let me start with a question.
How many of you have ever been afraid to speak?
Imagine waking up one day without your phone.
Three years ago, something happened that changed my life.
I want to share one simple idea with you today.
By the end of this talk, you'll know how to start.
Let me tell you a story.
Here's a fact that may surprise you.
Close your eyes for a moment.
I'm Aman, and I used to be terrified of this stage.
Thank you for that kind introduction.
## guide | stage | Guiding your audience
I'll cover three main points today.
Let's begin with the problem.
That brings me to my second point.
Let me give you an example.
Now, here's the interesting part.
Let's move on to the solution.
As I said earlier, small steps matter.
Let me repeat that, because it's important.
Why does this matter?
So what does this mean for you?
If you remember only one thing today, remember this.
Take a look at this picture.
## hold | stage | Holding attention
Raise your hand if you agree.
Turn to the person next to you and say hello.
Think about that for a second.
Have you ever felt that way?
What would you do in that situation?
I know what you're thinking.
Here's what nobody tells you.
It wasn't easy. It wasn't quick. But it was worth it. | three short beats
Some people wait for confidence. Others build it.
We can wait, or we can begin.
You don't have to be perfect. You have to be present.
And that is when everything changed.
## recover | stage | When something goes wrong
Let me take a moment.
Let me rephrase that.
Sorry, I've lost my train of thought. | forgot what I was saying
Where was I?
Let me go back one step.
It looks like technology isn't on my side today.
While we fix that, let me tell you something.
Can everyone at the back hear me?
I'm a little nervous, because this matters to me.
Let me check my notes.
That slide was better in my head. | a light joke
## qa | stage | Questions from the audience
I'd be happy to take a few questions.
That's a great question. Thank you for asking.
If I understood correctly, you're asking about cost.
Let me answer that in two parts.
I don't know the answer, but I'll find out for you.
That's outside today's topic, but let's talk afterwards.
Does that answer your question?
We have time for one more question.
I'm glad you brought that up.
I respectfully see it differently.
## closing | stage | Closing with power
Let me leave you with one thought.
To sum up, start small and start today.
So the next time you feel afraid, speak anyway.
Remember, every expert was once a beginner.
The question is not whether you can. It's whether you will.
I'd like to end where I began.
Now it's your turn.
Together, we can make this happen.
Thank you for listening.
You've been a wonderful audience.
## opinions | master | Natural opinions
To be honest, I'm not a big fan of it.
As far as I know, it's still open.
If I'm not mistaken, he lives in Pune.
It depends on what you mean by success.
I could be wrong, but I think it's Tuesday.
I'm of two minds about it. | I can't decide
That's a matter of taste.
There are two sides to every story.
I've never really thought about it that way.
I'd say it's worth the money.
Personally, I'd go with the blue one.
Don't get me wrong, I like him. | don't misunderstand
At the end of the day, it's your decision. | the main thing is
## fillers | master | Thinking time without "umm"
Let me think about that for a second.
That's a good question.
How should I put this?
What I'm trying to say is...
You know what I mean?
The thing is, it's complicated.
Off the top of my head, I'd say fifty. | without checking
Well, it depends.
As I was saying...
Actually, now that I think about it...
Let me put it this way.
To cut a long story short, we got lost.
## reactions | master | Being a good listener
Really? How did that happen?
That makes sense.
I can imagine.
Go on, I'm listening.
How did that make you feel?
That sounds exciting!
You must be thrilled.
And then what did you do?
I had no idea.
Fair enough.
That's easier said than done.
I'm glad it worked out.
## sayno | master | Saying no politely
I'd love to, but I can't.
I'm afraid that won't be possible.
Thanks for asking, but I'll pass. | casual no
I'm not comfortable with that.
Let me get back to you on that.
I have too much on my plate right now. | I'm very busy
Maybe some other time.
I'd rather not, if you don't mind.
That's kind of you, but I'm fine.
I can't do Monday, but Tuesday works.
## natural | master | Say it like a native speaker
I'm good, thanks. | instead of: I am fine, thank you
What do you do for a living? | instead of: What is your job?
I'm not sure. | softer than: I don't know
Could you do me a favour? | instead of: Please do one work for me
I'm starving. | instead of: I am very hungry
It slipped my mind. | instead of: I forgot
I changed my mind. | I decided differently
It's up to you. | you decide
I'm just kidding. | I'm joking
Never mind. | forget it, not important
I can't afford it. | I don't have the money
It's not my cup of tea. | I don't like it much
Better late than never.
So far, so good. | everything is fine until now
## complain | travel | Problems on a trip
My luggage hasn't arrived.
My flight has been cancelled.
There's a mistake in the bill.
The room isn't clean. Could you change it?
I'd like to speak to the manager.
I booked this online last week.
Can I get a refund?
I've lost my passport.
Is there a police station nearby?
I need help. It's an emergency.
Could you call a taxi for me?
## airport | travel | At the airport
Where is the check-in counter?
Can I have a window seat, please?
How many bags can I take?
This is my hand luggage.
Which gate does the flight leave from?
Is the flight on time?
I'm here on business.
I'll be staying for two weeks.
I have nothing to declare. | said at customs
Where do I collect my bags?
How do I get to the city centre?
`.trim().split(/\n(?=## )/).map(b => {
  const [h, ...ls] = b.split("\n"), [id, group, en] = h.slice(3).split("|").map(s => s.trim());
  return { id, group, en, list: ls.filter(Boolean).map(l => { const [en, note] = l.split("|").map(s => s.trim()); return { en, note }; }) };
}));
