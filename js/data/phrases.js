// Everyday sentences with Hindi meanings. "Hindi | English", one per line.
// (Hindi is shown only when the learner turns it on in Settings.)
window.K = window.K || {};
K.phrases = [
{ id:"greet", en:"Meeting people", list:`
नमस्ते, आप कैसे हैं? | Hello, how are you?
मैं ठीक हूँ, धन्यवाद। आप? | I'm good, thank you. And you?
मेरा नाम ... है। | My name is ...
आपसे मिलकर अच्छा लगा। | Nice to meet you.
आप कहाँ से हैं? | Where are you from?
मैं हिमाचल प्रदेश से हूँ। | I'm from Himachal Pradesh.
आप क्या काम करते हैं? | What do you do?
बहुत दिनों बाद मिले! | Long time no see!
क्या चल रहा है? | What's going on?
परिवार कैसा है? | How is your family?
फिर मिलेंगे। | See you later.
अपना ख़याल रखना। | Take care.` },
{ id:"daily", en:"At home", list:`
उठ जाओ, देर हो रही है। | Wake up, it's getting late.
नाश्ता तैयार है। | Breakfast is ready.
आज खाने में क्या है? | What's for dinner today?
मुझे भूख लगी है। | I'm hungry.
मुझे नींद आ रही है। | I'm sleepy.
लाइट बंद कर दो। | Turn off the light.
दरवाज़े पर कोई है। | There's someone at the door.
बिजली चली गई। | The power is out.
पानी नहीं आ रहा है। | There's no water in the tap.
मैं बाज़ार जा रहा हूँ, कुछ चाहिए? | I'm going to the market. Do you need anything?
मेरा चार्जर कहाँ है? | Where is my charger?
मैं नहाने जा रहा हूँ। | I'm going to take a bath.` },
{ id:"shop", en:"Shopping", list:`
यह कितने का है? | How much is this?
मैं बस देख रहा हूँ। | I'm just looking.
क्या इसमें दूसरा रंग है? | Do you have this in another colour?
क्या मैं इसे पहनकर देख सकता हूँ? | Can I try this on?
यह बहुत महँगा है। | This is too expensive.
थोड़ा कम कर सकते हैं? | Can you lower the price a little?
मुझे छोटा साइज़ चाहिए। | I need a smaller size.
मैं इसे लूँगा। | I'll take it.
क्या मैं यूपीआई से दे सकता हूँ? | Can I pay by UPI?
क्या मुझे बिल मिल सकता है? | Can I have the bill, please?
यह ख़राब है, बदल दीजिए। | This is damaged. Please replace it.
आधा किलो सेब दीजिए। | Half a kilo of apples, please.` },
{ id:"travel", en:"Bus, train and travel", list:`
मनाली की बस कहाँ से मिलेगी? | Where can I get the bus to Manali?
बस कितने बजे है? | What time is the bus?
एक टिकट दिल्ली का दीजिए। | One ticket to Delhi, please.
क्या यह सीट ख़ाली है? | Is this seat free?
कितना समय लगेगा? | How long will it take?
क्या यह बस शिमला रुकती है? | Does this bus stop at Shimla?
जब जगह आए तो बता देना। | Please tell me when we reach.
मुझे यहाँ उतार दीजिए। | Please drop me here.
मेरी बस छूट गई। | I missed my bus.
ट्रेन दो घंटे देर से है। | The train is two hours late.
क्या सड़क खुली है? | Is the road open?
मुझे चक्कर आ रहा है, गाड़ी रोकिए। | I feel sick. Please stop the car.` },
{ id:"direction", en:"Asking the way", list:`
माफ़ कीजिए, बस अड्डा कहाँ है? | Excuse me, where is the bus stand?
क्या यह पास में है? | Is it nearby?
क्या मैं पैदल जा सकता हूँ? | Can I walk there?
सीधे जाइए। | Go straight.
बाएँ मुड़िए। | Turn left.
अगले मोड़ से दाएँ लीजिए। | Take the next right.
यह बैंक के सामने है। | It's opposite the bank.
यह मंदिर के बग़ल में है। | It's next to the temple.
पाँच मिनट का रास्ता है। | It's a five-minute walk.
मैं रास्ता भटक गया हूँ। | I'm lost.
क्या आप नक़्शे पर दिखा सकते हैं? | Can you show me on the map?
मेरे साथ आइए, मैं दिखाता हूँ। | Come with me, I'll show you.` },
{ id:"tourist", en:"Helping tourists", list:`
हिमाचल में आपका स्वागत है! | Welcome to Himachal!
क्या आपको मदद चाहिए? | Do you need any help?
आप कितने दिन रुकेंगे? | How many days will you stay?
आपको सिड्डू ज़रूर खाना चाहिए। | You must try siddu.
रात को बहुत ठंड हो जाती है। | It gets very cold at night.
गरम कपड़े साथ रखिए। | Carry warm clothes.
यहाँ से नज़ारा बहुत सुंदर है। | The view from here is beautiful.
सेब का मौसम अगस्त से अक्टूबर तक होता है। | Apple season is from August to October.
यह रास्ता बर्फ़ की वजह से बंद है। | This road is closed because of snow.
ट्रेक में चार घंटे लगते हैं। | The trek takes four hours.
कृपया कूड़ा यहाँ मत फेंकिए। | Please don't litter here.
क्या मैं आपकी फ़ोटो खींच दूँ? | Shall I take a photo for you?` },
{ id:"hotel", en:"Hotel and homestay", list:`
मेरे नाम से बुकिंग है। | I have a booking in my name.
क्या आज रात के लिए कमरा है? | Do you have a room for tonight?
एक रात का कितना है? | How much is it per night?
क्या नाश्ता शामिल है? | Is breakfast included?
क्या गरम पानी आता है? | Is there hot water?
वाई-फ़ाई का पासवर्ड क्या है? | What is the Wi-Fi password?
कृपया एक और कंबल दीजिए। | Can I have an extra blanket, please?
चेक-आउट कितने बजे है? | What time is check-out?
हीटर काम नहीं कर रहा। | The heater is not working.
आपका कमरा पहली मंज़िल पर है। | Your room is on the first floor.
किसी चीज़ की ज़रूरत हो तो बताइए। | Let me know if you need anything.
उम्मीद है आपको यहाँ अच्छा लगा। | I hope you enjoyed your stay.` },
{ id:"food", en:"Eating out", list:`
दो लोगों के लिए टेबल मिलेगी? | A table for two, please.
क्या मैं मेन्यू देख सकता हूँ? | Can I see the menu?
आप क्या खाने की सलाह देंगे? | What do you recommend?
मैं एक थाली लूँगा। | I'll have a thali.
कम मिर्च रखिएगा। | Less spicy, please.
क्या यह शाकाहारी है? | Is this vegetarian?
हमारा ऑर्डर अभी नहीं आया। | Our order hasn't come yet.
खाना बहुत स्वादिष्ट था। | The food was delicious.
बिल ले आइए। | Can we have the bill, please?
बाक़ी पैसे रख लीजिए। | Keep the change.
इसे पैक कर दीजिए। | Please pack this.
मेरा पेट भर गया। | I'm full.` },
{ id:"phone", en:"On the phone", list:`
हैलो, मैं ... बोल रहा हूँ। | Hello, this is ... speaking.
क्या मैं प्रिया से बात कर सकता हूँ? | Can I speak to Priya?
कौन बोल रहा है? | Who's calling, please?
एक मिनट रुकिए। | Please hold on for a minute.
आपकी आवाज़ नहीं आ रही। | I can't hear you.
आवाज़ कट रही है। | Your voice is breaking up.
मैं आपको बाद में फ़ोन करता हूँ। | I'll call you back later.
आपने ग़लत नंबर लगाया है। | You have the wrong number.
क्या यह बात करने का सही समय है? | Is this a good time to talk?
मुझे लोकेशन भेज दीजिए। | Please send me the location.
मैंने आपका मैसेज देखा। | I saw your message.
फ़ोन करने के लिए धन्यवाद। | Thank you for calling.` },
{ id:"work", en:"Everyday office talk", list:`
सुप्रभात, सब लोग। | Good morning, everyone.
मैं यह शाम तक कर दूँगा। | I'll finish this by evening.
क्या आप मुझे यह समझा सकते हैं? | Could you explain this to me?
मुझे थोड़ा और समय चाहिए। | I need a little more time.
मुझे कल छुट्टी चाहिए। | I need a day off tomorrow.
मेरा एक सुझाव है। | I have a suggestion.
मैं आपसे सहमत हूँ। | I agree with you.
मेरी राय थोड़ी अलग है। | I see it a little differently.
मीटिंग कितने बजे है? | What time is the meeting?
मैंने आपको ईमेल भेज दिया है। | I have sent you an email.
यह मेरी ग़लती थी, मैं ठीक कर दूँगा। | That was my mistake. I'll fix it.
बहुत अच्छा काम किया! | Great job!` },
{ id:"interview", en:"Job interview", list:`
मुझे बुलाने के लिए धन्यवाद। | Thank you for inviting me.
मैं शिमला से हूँ और मैंने बी.ए. किया है। | I'm from Shimla and I have a BA degree.
मेरे पास दो साल का अनुभव है। | I have two years of experience.
मैं जल्दी सीखता हूँ। | I'm a quick learner.
मेरी ताक़त है कि मैं धैर्य रखता हूँ। | My strength is that I am patient.
मैं अपनी अंग्रेज़ी पर काम कर रहा हूँ। | I'm working on my English.
मैं आपकी कंपनी के साथ आगे बढ़ना चाहता हूँ। | I want to grow with your company.
क्या मैं एक पल सोच सकता हूँ? | May I take a moment to think?
क्या आप सवाल दोहरा सकते हैं? | Could you repeat the question, please?
मैं तुरंत काम शुरू कर सकता हूँ। | I can start immediately.
इस काम में मेरा दिन कैसा होगा? | What would a normal day look like in this job?
मुझे जवाब कब तक मिलेगा? | When will I hear from you?` },
{ id:"doctor", en:"Doctor and medicine", list:`
मेरी तबीयत ठीक नहीं है। | I'm not feeling well.
मुझे तीन दिन से बुख़ार है। | I have had a fever for three days.
यहाँ दर्द हो रहा है। | It hurts here.
मेरे पेट में दर्द है। | I have a stomach ache.
मुझे खाँसी और ज़ुकाम है। | I have a cough and a cold.
मुझे इस दवाई से एलर्जी है। | I'm allergic to this medicine.
दिन में कितनी बार लेनी है? | How many times a day should I take it?
खाने से पहले या बाद में? | Before or after food?
क्या यह गंभीर है? | Is it serious?
एम्बुलेंस बुलाइए! | Call an ambulance!
जल्दी ठीक हो जाइए। | Get well soon.
अब मैं बेहतर हूँ। | I'm feeling better now.` },
{ id:"bank", en:"Bank and offices", list:`
मुझे खाता खोलना है। | I want to open an account.
मुझे कौन-से काग़ज़ चाहिए? | What documents do I need?
यह फ़ॉर्म कैसे भरना है? | How do I fill in this form?
मुझे यहाँ कहाँ साइन करना है? | Where do I sign?
मेरा एटीएम कार्ड खो गया है। | I have lost my ATM card.
मेरा पैसा कट गया पर मिला नहीं। | The money was deducted, but I didn't receive it.
इसमें कितने दिन लगेंगे? | How many days will it take?
क्या मुझे रसीद मिल सकती है? | Can I get a receipt?
मुझे किससे मिलना चाहिए? | Who should I speak to?
मैं कल फिर आऊँगा। | I'll come back tomorrow.` },
{ id:"feelings", en:"Feelings", list:`
मुझे बहुत ख़ुशी हुई। | I'm so happy.
मुझे तुम पर गर्व है। | I'm proud of you.
मुझे चिंता हो रही है। | I'm worried.
मैं थोड़ा घबराया हुआ हूँ। | I'm a little nervous.
मुझे लगता है कि यह सही है। | I think this is right.
मुझे ऐसा नहीं लगता। | I don't think so.
तुम सही कह रहे हो। | You're right.
मुझे माफ़ कर दो। | I'm sorry.
कोई बात नहीं। | It's okay.
यह सुनकर दुख हुआ। | I'm sorry to hear that.
मुझे तुम्हारी याद आती है। | I miss you.
मुझे फ़र्क़ नहीं पड़ता। | I don't mind.` },
{ id:"smalltalk", en:"Small talk with friends", list:`
सप्ताहांत कैसा रहा? | How was your weekend?
आज मौसम बहुत अच्छा है। | The weather is lovely today.
तुम्हें खाली समय में क्या करना पसंद है? | What do you like to do in your free time?
क्या तुमने मैच देखा? | Did you watch the match?
सच में? फिर क्या हुआ? | Really? What happened next?
यह तो कमाल है! | That's amazing!
मज़ाक कर रहे हो क्या? | Are you kidding?
चलो कहीं घूमने चलते हैं। | Let's go somewhere.
मुझे देर हो जाएगी। | I'll be a little late.
मैं रास्ते में हूँ। | I'm on my way.
मुझे अब जाना होगा। | I have to go now.
तुमसे बात करके अच्छा लगा। | It was nice talking to you.` }
].map(c => ({ ...c, group: { travel: "travel", direction: "travel", hotel: "travel", tourist: "travel", work: "office", interview: "pro", feelings: "daily", smalltalk: "friends" }[c.id] || "daily",
  list: c.list.trim().split("\n").map(l => { const [hi, en] = l.split("|").map(s => s.trim()); return { en, hi }; }) }));
