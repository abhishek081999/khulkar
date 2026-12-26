// Conversations, talking topics, and the confidence section.
window.K = window.K || {};
// lines: "A: English | Hindi". The learner speaks role B (or A after swapping).
K.talks = [
{ id:"intro", group:"daily", en:"Meeting someone new", a:"Sara", lines:`
A: Hi, I'm Sara. What's your name? | नमस्ते, मैं सारा हूँ। आपका नाम क्या है?
B: Hi Sara, I'm Aman. Nice to meet you. | नमस्ते सारा, मैं अमन हूँ। मिलकर अच्छा लगा।
A: Nice to meet you too. Where are you from? | मुझे भी। आप कहाँ से हैं?
B: I'm from a small village in Himachal. | मैं हिमाचल के एक छोटे गाँव से हूँ।
A: Wow, it must be beautiful there. | वाह, वहाँ तो बहुत सुंदर होगा।
B: Yes, it is. There are mountains all around. | हाँ, है। चारों तरफ़ पहाड़ हैं।
A: What do you do? | आप क्या करते हैं?
B: I'm learning English these days. | मैं आजकल अंग्रेज़ी सीख रहा हूँ।
A: You speak well! | आप अच्छा बोलते हैं!
B: Thank you. I practise every day. | धन्यवाद। मैं रोज़ अभ्यास करता हूँ।` },
{ id:"tourist", group:"travel", en:"A tourist asks the way", a:"Tourist", lines:`
A: Excuse me, do you speak English? | माफ़ कीजिए, क्या आप अंग्रेज़ी बोलते हैं?
B: Yes, a little. How can I help you? | हाँ, थोड़ी। मैं कैसे मदद करूँ?
A: How do I get to the bus stand? | मैं बस अड्डे कैसे जाऊँ?
B: Go straight and turn left at the temple. | सीधे जाइए और मंदिर से बाएँ मुड़िए।
A: Is it far from here? | क्या यहाँ से दूर है?
B: No, it's a ten-minute walk. | नहीं, दस मिनट का पैदल रास्ता है।
A: Is there a good place to eat nearby? | क्या पास में खाने की अच्छी जगह है?
B: Yes, there is a small cafe near the bridge. | हाँ, पुल के पास एक छोटा कैफ़े है।
A: Thank you so much! | बहुत धन्यवाद!
B: You're welcome. Enjoy your trip! | आपका स्वागत है। सफ़र का मज़ा लीजिए!` },
{ id:"cafe", group:"daily", en:"Ordering at a cafe", a:"Waiter", lines:`
A: Good evening. Are you ready to order? | शुभ संध्या। क्या आप ऑर्डर देंगे?
B: Yes, I'd like a coffee and a sandwich. | हाँ, मुझे एक कॉफ़ी और एक सैंडविच चाहिए।
A: Would you like the coffee hot or cold? | कॉफ़ी गरम या ठंडी?
B: Hot, please, with less sugar. | गरम, कम चीनी के साथ।
A: Anything else? | और कुछ?
B: No, that's all. Thank you. | नहीं, बस इतना ही। धन्यवाद।
A: Here you are. Enjoy your meal. | ये लीजिए। खाने का मज़ा लीजिए।
B: Excuse me, can I have the bill, please? | सुनिए, क्या बिल मिल सकता है?
A: Sure. How would you like to pay? | ज़रूर। आप कैसे देंगे?
B: I'll pay by UPI. | मैं यूपीआई से दूँगा।` },
{ id:"shoptalk", group:"daily", en:"Buying a jacket", a:"Shopkeeper", lines:`
A: Hello, what are you looking for? | नमस्ते, आप क्या देख रहे हैं?
B: I'm looking for a warm jacket. | मैं एक गरम जैकेट ढूँढ रहा हूँ।
A: What size do you wear? | आपका साइज़ क्या है?
B: Medium, I think. Can I try this on? | मीडियम, शायद। क्या मैं इसे पहनकर देखूँ?
A: Of course. How does it feel? | बिल्कुल। कैसी लग रही है?
B: It's a little tight. Do you have a bigger one? | थोड़ी तंग है। क्या बड़ी है?
A: Yes, here is a large. | हाँ, यह लार्ज है।
B: This is perfect. How much is it? | यह बिल्कुल ठीक है। कितने की है?
A: It's two thousand rupees. | दो हज़ार रुपये।
B: That's too much. Can you give me a discount? | यह बहुत ज़्यादा है। कुछ छूट देंगे?` },
{ id:"phonecall", group:"pro", en:"Calling about a job", a:"Manager", lines:`
A: Hello, Mountain View Hotel. How can I help you? | हैलो, माउंटेन व्यू होटल। मैं कैसे मदद करूँ?
B: Hello, I'm calling about the job. | हैलो, मैं नौकरी के बारे में फ़ोन कर रहा हूँ।
A: Sure. Have you worked in a hotel before? | ज़रूर। क्या आपने पहले होटल में काम किया है?
B: Yes, I have worked for one year in Kasol. | हाँ, मैंने कसोल में एक साल काम किया है।
A: Can you speak English with guests? | क्या आप मेहमानों से अंग्रेज़ी में बात कर सकते हैं?
B: Yes, I can. I'm improving every day. | हाँ, कर सकता हूँ। मैं रोज़ सुधार रहा हूँ।
A: Can you come for an interview tomorrow? | क्या आप कल इंटरव्यू के लिए आ सकते हैं?
B: Yes, what time should I come? | हाँ, मुझे कितने बजे आना चाहिए?
A: Eleven o'clock. Bring your documents. | ग्यारह बजे। अपने काग़ज़ लाइए।
B: Okay, I'll be there. Thank you. | ठीक है, मैं आ जाऊँगा। धन्यवाद।` },
{ id:"interviewtalk", group:"pro", en:"The interview", a:"Interviewer", lines:`
A: Please have a seat. Tell me about yourself. | बैठिए। अपने बारे में बताइए।
B: Thank you. I'm Aman, and I'm from Mandi. | धन्यवाद। मैं अमन हूँ और मंडी से हूँ।
A: What have you studied? | आपने क्या पढ़ाई की है?
B: I have a degree in commerce. | मेरे पास कॉमर्स की डिग्री है।
A: What are your strengths? | आपकी ताक़त क्या है?
B: I'm honest, and I learn quickly. | मैं ईमानदार हूँ और जल्दी सीखता हूँ।
A: Why do you want this job? | आपको यह नौकरी क्यों चाहिए?
B: I enjoy talking to people, and I want to grow here. | मुझे लोगों से बात करना पसंद है और मैं यहाँ आगे बढ़ना चाहता हूँ।
A: Do you have any questions for us? | क्या आपका कोई सवाल है?
B: Yes. When can I start if I am selected? | जी। चुने जाने पर मैं कब शुरू कर सकता हूँ?` },
{ id:"doctortalk", group:"daily", en:"At the doctor's", a:"Doctor", lines:`
A: Hello, what's the problem? | नमस्ते, क्या परेशानी है?
B: I have a fever and a sore throat. | मुझे बुख़ार है और गले में दर्द है।
A: Since when? | कब से?
B: Since yesterday morning. | कल सुबह से।
A: Do you have a cough? | क्या खाँसी है?
B: Yes, but only at night. | हाँ, पर सिर्फ़ रात को।
A: Take this medicine twice a day. | यह दवाई दिन में दो बार लीजिए।
B: Before or after food? | खाने से पहले या बाद में?
A: After food. And drink warm water. | खाने के बाद। और गरम पानी पीजिए।
B: Thank you, doctor. | धन्यवाद, डॉक्टर।` },
{ id:"bustalk", group:"travel", en:"Talking on the bus", a:"Passenger", lines:`
A: Is this seat taken? | क्या यहाँ कोई बैठा है?
B: No, please sit down. | नहीं, बैठिए।
A: Are you going to Manali too? | क्या आप भी मनाली जा रहे हैं?
B: No, I'm getting off at Kullu. | नहीं, मैं कुल्लू में उतरूँगा।
A: Do you live there? | क्या आप वहाँ रहते हैं?
B: Yes, my family has an apple orchard there. | हाँ, वहाँ मेरे परिवार का सेब का बाग़ है।
A: That sounds lovely. When is the best time to visit? | यह तो बढ़िया है। घूमने का सही समय कब है?
B: Come in September. You can eat fresh apples. | सितंबर में आइए। ताज़े सेब खा सकते हैं।
A: I would love to! | मुझे बहुत अच्छा लगेगा!
B: You are always welcome. | आपका हमेशा स्वागत है।` },
{ id:"friendtalk", group:"friends", en:"Making a plan with a friend", a:"Neha", lines:`
A: Hey, are you free this Sunday? | अरे, इस रविवार ख़ाली हो?
B: Yes, I think so. Why? | हाँ, शायद। क्यों?
A: Let's go for a trek. | चलो ट्रेक पर चलते हैं।
B: That's a great idea! Where should we go? | बढ़िया विचार है! कहाँ चलें?
A: How about Triund? | त्रिउंड कैसा रहेगा?
B: Perfect. What time should we start? | एकदम सही। कितने बजे निकलें?
A: Early, around six. | जल्दी, क़रीब छह बजे।
B: Okay. I'll bring some food and water. | ठीक है। मैं खाना और पानी ले आऊँगा।
A: Don't forget your jacket. | अपनी जैकेट मत भूलना।
B: I won't. See you on Sunday! | नहीं भूलूँगा। रविवार को मिलते हैं!` },
{ id:"mistaketalk", group:"daily", en:"When you don't understand", a:"Customer care", lines:`
A: Your request has been registered and will be resolved shortly. | आपका अनुरोध दर्ज हो गया है और जल्द हल होगा।
B: Sorry, I didn't understand. Could you say it again slowly? | माफ़ कीजिए, समझ नहीं आया। धीरे से फिर बोलेंगे?
A: Of course. We will solve your problem soon. | ज़रूर। हम आपकी समस्या जल्द हल करेंगे।
B: How many days will it take? | कितने दिन लगेंगे?
A: Two to three working days. | दो से तीन कामकाजी दिन।
B: So, by Friday. Is that right? | यानी शुक्रवार तक। सही है?
A: Yes, that's right. | हाँ, सही है।
B: Can you send me a message about it? | क्या आप मुझे इसका मैसेज भेज सकते हैं?
A: Sure. Is there anything else? | ज़रूर। और कुछ?
B: No, that's all. Thank you for your help. | नहीं, बस। मदद के लिए धन्यवाद।` },
{ id:"standup", group:"office", en:"Morning team update", a:"Manager", lines:`
A: Good morning! Aman, would you like to start?
B: Sure. Yesterday I finished the customer report.
A: Great. What are you working on today?
B: Today I'm going to prepare the slides for Friday.
A: Is anything slowing you down?
B: Yes, I'm still waiting for the sales numbers from Pune.
A: I'll speak to them. When do you need the numbers?
B: By noon, if possible. Otherwise we'll fall behind.
A: Understood. Anything else?
B: No, that's all from my side. Thanks.` },
{ id:"bossraise", group:"pro", en:"Asking for a raise", a:"Boss", lines:`
A: Come in. You wanted to see me?
B: Yes, thank you for your time. I'd like to discuss my salary.
A: All right. Go ahead.
B: Over the last year, I've taken on two new clients and trained the new staff.
A: That's true. You've done well.
B: Thank you. Based on that, I was hoping we could review my pay.
A: What did you have in mind?
B: I feel that fifteen per cent would be fair.
A: That's a little high. The budget is tight this year.
B: I understand. Could we agree on ten now and review it in six months?
A: That sounds reasonable. Let me talk to HR.
B: I really appreciate it. Thank you.` },
{ id:"meetingtalk", group:"meeting", en:"Disagreeing in a meeting", a:"Colleague", lines:`
A: I think we should launch next week.
B: I see your point, but I have one concern.
A: What is it?
B: The app hasn't been fully tested yet.
A: But our competitor is launching this month.
B: That's true. However, a bad launch could hurt us more.
A: So what do you suggest?
B: What if we launch in one city first?
A: That could work. How long would that take?
B: About ten days. Then we can launch everywhere.
A: Fair enough. Let's go with that.
B: Great. I'll share a plan by this evening.` },
{ id:"clientcall", group:"pro", en:"Calling an unhappy client", a:"Client", lines:`
A: Hello, I've been waiting for my order for two weeks!
B: I'm really sorry about that. I understand how frustrating it must be.
A: Nobody has given me a clear answer.
B: Let me look into it right away. Could I have your order number?
A: Yes, it's four five nine two.
B: Thank you. I can see that the parcel was delayed because of heavy rain.
A: So when will it arrive?
B: It will be delivered by Thursday, and I'll refund the delivery charge.
A: All right. That's better.
B: I'll call you myself on Thursday to make sure you've received it.
A: Thank you. I appreciate that.
B: Thank you for your patience.` },
{ id:"negotiation", group:"pro", en:"Negotiating a price", a:"Supplier", lines:`
A: Our price is five hundred rupees per piece.
B: Thank you. We like the quality, but that's above our budget.
A: What price were you expecting?
B: We were hoping for something closer to four hundred.
A: That's difficult for us.
B: What if we ordered a thousand pieces instead of five hundred?
A: In that case, I could do four hundred and fifty.
B: If you include delivery, we have a deal.
A: Delivery is expensive these days.
B: Let's meet in the middle. We'll pay half of the delivery.
A: All right, that works for us.
B: Excellent. I'll put it in writing today.` },
{ id:"networking", group:"pro", en:"Networking at an event", a:"Maya", lines:`
A: Hi, is this seat free?
B: Yes, please join me. I'm Aman, by the way.
A: Nice to meet you, Aman. I'm Maya. What do you do?
B: I run a small travel company in Himachal. What about you?
A: I'm a designer. I mostly work with hotels.
B: That's interesting! We work with a lot of hotels too.
A: Really? Maybe we could help each other.
B: I'd love to talk more about that. Are you on LinkedIn?
A: Yes, let me add you.
B: Great. How about a call next week?
A: Tuesday works for me.
B: Perfect. It was a pleasure meeting you, Maya.` },
{ id:"qatalk", group:"stage", en:"Questions after your talk", a:"Audience", lines:`
A: Thank you for the talk. How did you get over your fear of speaking?
B: That's a great question. I started with very small steps.
A: Could you give us an example?
B: Of course. First, I spoke to the mirror. Then I spoke to one friend.
A: How long did it take?
B: About six months, but I felt a change after the first few weeks.
A: What if people laugh at my mistakes?
B: Some people might. But most of them wish they had your courage.
A: What's your advice for beginners?
B: Speak every day, even for five minutes. Don't wait to be perfect.
A: Thank you, that was very helpful.
B: Thank you for asking. We have time for one more question.` },
{ id:"catchup", group:"friends", en:"Catching up with an old friend", a:"Rohan", lines:`
A: Aman! Is that you? Long time no see!
B: Rohan! I can't believe it. How have you been?
A: I've been great. I moved back last month.
B: No way! What have you been up to?
A: I've started my own cafe. What about you?
B: That's amazing! I've been working in tourism.
A: Are you still playing cricket?
B: Not as much as I used to. I'm always busy these days.
A: We should catch up properly.
B: Definitely. Are you free this weekend?
A: Saturday evening works. Come to my cafe.
B: I'll be there. It's so good to see you!` },
{ id:"upset", group:"friends", en:"Comforting a friend", a:"Neha", lines:`
A: Hey. Sorry, I'm not good company today.
B: What's wrong? Do you want to talk about it?
A: I didn't get the job.
B: Oh no, I'm so sorry. I know how much you wanted it.
A: I feel like I'm not good enough.
B: That's not true. One interview doesn't decide your worth.
A: I was so nervous. I couldn't answer half the questions.
B: That happens to everyone. Would it help if we practised together?
A: Would you really do that?
B: Of course. That's what friends are for.
A: Thank you. I feel a bit better now.
B: Come on, let's go for a walk. The tea is on me.` },
{ id:"firstdate", group:"love", en:"A first date", a:"Your date", lines:`
A: Hi! Sorry, have you been waiting long?
B: Not at all. You look lovely.
A: Thank you. This is such a nice place.
B: I'm glad you like it. What would you like to drink?
A: A hot chocolate, please. So, tell me about yourself.
B: Well, I grew up in the mountains, and I love cooking.
A: Really? What's your best dish?
B: My rajma is famous in the family. What do you like to do for fun?
A: I love reading and long drives.
B: Maybe we could go for a drive next weekend.
A: I'd like that.
B: Me too. I'm really enjoying talking to you.` },
{ id:"makeup", group:"love", en:"Making up after a fight", a:"Your partner", lines:`
A: You didn't call me all day.
B: I know, and I'm sorry. I should have called.
A: I was worried about you.
B: You're right to be upset. Work was crazy, but that's no excuse.
A: It's not about one call. I feel like I'm not important to you.
B: I'm sorry I made you feel that way. You mean a lot to me.
A: Then why does it keep happening?
B: I get lost in my work. I'll do better. Can we talk every night at nine?
A: That would make me happy.
B: Then it's a promise.
A: Okay. I don't like fighting with you.
B: Me neither. Come here, I missed you.` },
{ id:"longcall", group:"love", en:"A long-distance call", a:"Your partner", lines:`
A: Finally! I've been waiting to hear your voice.
B: Me too. I've missed you all day.
A: How was your day?
B: It was long, but talking to you makes it better.
A: Did you eat properly?
B: Yes, I made pasta. It wasn't as good as yours, though.
A: I'll cook for you when you come home.
B: I can't wait. Only two more weeks.
A: What should we do first?
B: Let's go to that little cafe where we first met.
A: You remember!
B: How could I forget? It was the best day of my life.` },
{ id:"roommate", group:"daily", en:"Talking to a roommate", a:"Roommate", lines:`
A: Hey, did you use my charger again?
B: Yes, sorry. I should have asked you first.
A: It's fine. By the way, whose turn is it to clean?
B: I think it's yours. I did the kitchen last week.
A: You're right. I'll do it tonight.
B: Thanks. Also, the electricity bill has come.
A: How much is it this month?
B: Twelve hundred. That's six hundred each.
A: Okay, I'll transfer it to you now.
B: Great. Do you want to order pizza later?
A: I thought you'd never ask!
B: Perfect. I'll order at eight.` }
].map(t => ({ ...t, lines: t.lines.trim().split("\n").map(l => { const who = l[0], [en, hi] = l.slice(2).split("|").map(s => s.trim()); return { who, en, hi }; }) }));

// Model speeches to read aloud, line by line.
K.speeches = [
{ id:"self", en:"Introduce yourself with confidence", when:"Interviews, a new class, a new team", lines:`Hello everyone, and thank you for having me.
My name is Aman, and I come from a small town in the mountains.
I studied commerce, and for the last three years I've worked in customer service.
What I enjoy most is solving problems for people.
In my last job, I helped our team cut complaints by half.
Outside work, I love trekking and cooking for my friends.
I'm here because I want to learn, grow and do work that matters.
I look forward to getting to know all of you. Thank you.` },
{ id:"present", en:"Open a business presentation", when:"Office presentations and client meetings", lines:`Good morning, everyone, and thank you for joining us today.
My name is Aman, and I'm part of the sales team.
Today I'd like to talk about how we can keep more of our customers.
I'll cover three things: the problem, our idea and the next steps.
Let's start with the problem.
Last year, one in four customers left us within three months.
When we asked them why, most of them said the same thing: nobody called back.
So here is our idea. Every new customer gets a call in the first week.
We tested this for one month, and the results were clear.
Twice as many customers stayed with us.
What I need from you today is your support to do this across the country.
Thank you. I'd be happy to take your questions.` },
{ id:"fear", en:"A motivational talk about fear", when:"College, events, speaking clubs", lines:`Let me ask you something. When was the last time fear stopped you?
For me, it was three years ago.
A stranger asked me a simple question in English, and I froze.
I knew the answer. I knew the words. But I said nothing.
That night, I made a decision.
I would rather speak badly than stay silent.
So the next day, I spoke. I made ten mistakes in two minutes.
And do you know what happened? Nothing. Nobody laughed. Nobody even noticed.
That was the day I learned the truth about fear.
Fear gets bigger when you wait, and smaller when you walk.
You don't need perfect words. You need the courage to begin.
So whatever you're afraid of, take one small step today. Thank you.` },
{ id:"farewell", en:"Say goodbye to a colleague", when:"Farewell parties at work", lines:`Good evening, everyone.
Today is a happy day and a sad day at the same time.
We're happy because Priya is starting an exciting new chapter.
And we're sad because we have to come to work without her on Monday.
Priya, when I joined this company, you were the first person to help me.
You taught me that good work and kindness can go together.
We'll miss your ideas, your honesty and, of course, your terrible jokes.
On behalf of the whole team, thank you for everything.
We wish you success, health and happiness. Please stay in touch.` },
{ id:"wedding", en:"A toast at a wedding", when:"Weddings, engagements, anniversaries", lines:`Hello everyone. For those who don't know me, I'm Aman, the groom's oldest friend.
I've known Rohan for fifteen years, and I've never seen him this happy.
I still remember the day he told me about Anjali.
He couldn't stop smiling, and he forgot to pay for his tea.
That's when I knew this was serious.
Anjali, thank you for making my friend a better man, and a better cook.
Rohan, you are a lucky man, so never forget it.
May your home always be full of laughter.
Please join me in wishing them a lifetime of love. To Rohan and Anjali!` },
{ id:"thanks", en:"Accept an award or say thank you", when:"Awards, promotions, celebrations", lines:`Thank you so much. This really means a lot to me.
Honestly, I didn't expect this, so please forgive me if I'm a little nervous.
I'd like to thank my team, because nobody succeeds alone.
I'd also like to thank my parents, who believed in me before I did.
There were days when I wanted to give up.
But every time, someone in this room told me to keep going.
So this award is not only mine. It's ours.
Thank you, and let's do something even bigger next year.` },
{ id:"persuade", en:"Persuade people to change", when:"Debates, community meetings, proposals", lines:`Every summer, thousands of visitors come to our mountains.
They leave with beautiful photos. And they leave behind tonnes of plastic.
We can blame the visitors. Or we can do something about it.
I believe we can fix this, and I'd like to tell you how.
First, let's put water stations in the market, so nobody needs to buy a bottle.
Second, let's reward shops that say no to plastic bags.
And third, let's teach our children, because they will teach us.
Some people say it's too late. I don't agree.
If not now, when? If not us, who?
Join me this Sunday at eight. Bring your gloves, and bring a friend. Thank you.` }
].map(x => ({ ...x, list: x.lines.split("\n").map(en => ({ en })) }));

// Simple shapes for organising what you say
K.frames = [
["PREP: give an opinion", "Point, Reason, Example, Point", ["I think...", "The reason is...", "For example...", "That's why I think..."]],
["Past, present, future: tell your story", "Good for introductions", ["I used to...", "Now I...", "In the future, I want to..."]],
["Problem, solution, benefit: sell an idea", "Good for meetings", ["The problem is...", "What we can do is...", "As a result, we'll..."]],
["STAR: answer interview questions", "Situation, Task, Action, Result", ["In my last job...", "I had to...", "So I...", "As a result..."]],
["Three points: any speech", "Say what you'll say, say it, repeat it", ["I'll talk about three things.", "First... Second... Finally...", "So, to sum up..."]]
];
K.stageTips = [
["Prepare the first and last lines by heart", "The start is when you are most nervous. If you know your first two lines perfectly, the rest will follow."],
["Slow down", "Nervous people speak fast. Speak slower than feels natural. To your listeners, it will sound just right."],
["Use silence instead of umm", "Close your mouth and count to two. A pause looks confident, and it lets people think."],
["Look at one person at a time", "Finish one sentence with one person, then move to another. It feels like a conversation."],
["Keep your hands free", "Hold them loosely in front of you and let them move when you make a point. Avoid pockets and crossed arms."],
["Tell one story", "People forget numbers and remember stories. One short, true story is enough."],
["Talk about the audience, not yourself", "Say you more often than I. Tell them what they will gain."],
["Practise aloud, standing up", "Reading silently is not practice. Say the whole talk aloud at least five times."]
];

// Topics for timed talks: [level, topic, sentence starters]
K.topics = `1 | My morning | I wake up at... | First, I... | Then I... | After that...
1 | My town or village | I live in... | It's famous for... | There's a... | I like it because...
1 | My family | There are ... people in my family. | My father is... | My mother loves... | I'm closest to...
1 | Food I love | My favourite food is... | It's made with... | The best place to eat it is... | It reminds me of...
1 | What I did yesterday | Yesterday I woke up... | I went to... | I met... | In the evening I...
1 | My best friend | We met... | What I like about him/her is... | We usually... | Once, we...
2 | My childhood | When I was a child, I... | I used to... | My best memory is... | I still miss...
2 | A trip I'll never forget | Last year I went to... | On the way... | The best moment was... | If I went again, I would...
2 | Something I'm good at | I'm good at... | I learned it by... | People often tell me... | I'd like to teach...
2 | My job or studies | I work as... / I'm studying... | A typical day is... | The best part is... | The hardest part is...
2 | A person I admire | I admire... | What impresses me is... | Once... | I want to be like that because...
2 | Social media: good or bad? | On the one hand... | On the other hand... | In my experience... | All in all...
2 | A time I was scared | It happened when... | I was... when suddenly... | I felt... | In the end...
2 | My perfect weekend | I'd wake up... | I'd spend time with... | I wouldn't... | In the evening I'd...
3 | Why I'm the right person for this job | I have experience in... | One example is... | I'm known for... | I'd bring...
3 | A problem at work and how to fix it | The problem is... | It happens because... | What I suggest is... | As a result...
3 | Working from home or from the office? | I believe... | The main reason is... | For instance... | That said...
3 | A mistake that taught me something | I once... | I should have... | What I learned was... | Since then, I...
3 | How to make a good first impression | First of all... | It's also important to... | People often forget... | Above all...
3 | Money or happiness? | Some people say... | From my point of view... | Let me give you an example... | So, to sum up...
3 | Explain your product or service to a client | We help... | The problem most people have is... | What makes us different is... | Would you like to...
3 | What makes a good leader? | A good leader is someone who... | They never... | I once worked with... | That's why...
3 | If I could change one thing in my country | If I could change one thing, I would... | At the moment... | If we did this... | Imagine...
3 | A two-minute speech: never give up | Let me start with a story... | At that moment... | What this taught me is... | So the next time you...`.split("\n").map(l => { const [lv, en, ...starts] = l.split("|").map(s => s.trim()); return { level: +lv, en, starts }; });

// Confidence: the thought, the answer, a sentence to say
K.fears = [
["People will laugh at me.", "Most people are busy trying to understand you. They are not counting your mistakes. Think of a foreigner speaking broken Hindi to you. You smile and you help.", "I'm still learning, and that's okay."],
["I must finish all the grammar first.", "Nobody learns to swim from a book. Children speak first and learn rules later. Use what you know today, and fix one thing at a time.", "I can say a lot with small sentences."],
["I'll get stuck in the middle.", "Everyone gets stuck, even in their own language. Learn two rescue lines from this page and you will always have something to say.", "Give me a second, please."],
["My accent is bad.", "Everyone has an accent. People all over the world work and lead with an Indian accent. Clear and slow is the goal, not British or American.", "I speak clearly and slowly."],
["I think in Hindi first.", "That is normal at the start. Learn whole sentences instead of single words, and describe what you are doing in English all day. The middle step slowly disappears.", "I'm making tea. The water is hot."],
["Others speak much better than me.", "They have simply spoken more hours than you. Compare yourself with last month, not with them.", "I'm better than I was yesterday."],
["I understand everything but I can't speak.", "Understanding and speaking are two different skills. You have trained the first one for years. Now train the second: open your mouth every day, even for ten minutes.", "I'm ready to speak now."]
];
K.rescue = ["Give me a second, please.","Sorry, could you say that again?","Could you speak a little more slowly?","What does that mean?","How do you say this in English?","What I mean is...","Let me say it another way.","I can't remember the word, but it's something you use to...","That's a good question. Let me think.","So, if I understand correctly...","Am I making sense?","Sorry, I lost my train of thought. Where was I?"];
K.ladder = ["Read five sentences aloud when you are alone.","Introduce yourself in front of a mirror.","Record your voice for one minute and listen once.","Describe every step in English while you make tea.","Keep your phone in English for a full day.","Write a text message to a friend in English.","Send a 30-second voice note in English.","Speak only English at home for ten minutes.","Say one sentence in English in a shop.","Make a mistake on purpose and keep talking.","Call customer care and choose English.","Ask one question in a meeting or class.","Talk to a friend in English for fifteen minutes.","Talk to a stranger or a tourist for two minutes.","Give your opinion in a meeting and say why.","Tell a short story to a group of friends.","Speak for two minutes in front of a small group.","Give a five-minute talk standing up."];
